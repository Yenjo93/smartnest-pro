"""Robot schedules, the door log and phone camera alerts, with lightweight Home Assistant substitutes."""
import copy
import importlib.util
from pathlib import Path
import sys
import types
import unittest
from datetime import datetime
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
package = types.ModuleType('smartnest_watch')
package.__path__ = [str(ROOT / 'custom_components/smartnest_pro')]
sys.modules.setdefault('smartnest_watch', package)
const = types.ModuleType('smartnest_watch.const'); const.DOMAIN = 'smartnest_pro'
sys.modules.setdefault('smartnest_watch.const', const)


def load(name):
    spec = importlib.util.spec_from_file_location(f'smartnest_watch.{name}', ROOT / f'custom_components/smartnest_pro/{name}.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


watch = load('home_watch')
platform = load('platform')
DOMAIN = 'smartnest_pro'


class State:
    def __init__(self, entity_id, state, **attributes):
        self.entity_id, self.state, self.attributes = entity_id, state, attributes


class Store:
    records = {}
    def __init__(self, hass, version, key): self.key = key
    async def async_load(self): return copy.deepcopy(self.records.get(self.key))
    async def async_save(self, data): self.records[self.key] = copy.deepcopy(data)


def event(entity, before, after):
    return types.SimpleNamespace(data={'entity_id': entity, 'old_state': State(entity, before) if before else None, 'new_state': State(entity, after)})


class HomeWatchTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        Store.records = {}
        self.calls, self.audits, self.door = [], [], []
        storage = types.ModuleType('homeassistant.helpers.storage'); storage.Store = Store
        self.patcher = patch.dict(sys.modules, {'homeassistant.helpers.storage': storage}); self.patcher.start(); self.addCleanup(self.patcher.stop)
        self.states = {
            'vacuum.robot': State('vacuum.robot', 'docked'),
            'person.omar': State('person.omar', 'home'),
            'person.eman': State('person.eman', 'not_home'),
            'person.wall': State('person.wall', 'home'),
            'camera.doorbell': State('camera.doorbell', 'idle', friendly_name='Doorbell'),
            'binary_sensor.doorbell_person_occupancy': State('binary_sensor.doorbell_person_occupancy', 'off'),
        }
        self.config = {
            'settings': {'family': ['person.omar', 'person.eman']},
            'robots': {'vacuum.robot': {'segments': {'kitchen': 16, 'hall': 17}, 'schedules': [
                {'id': 'night', 'trigger': 'time', 'time': '21:30', 'days': [0, 2], 'rooms': ['kitchen'], 'repeat': 2},
                {'id': 'gone', 'trigger': 'away'},
            ]}},
            'door': {'doorbell': 'binary_sensor.bell', 'opens': ['script.unlock_door'], 'notify': {'targets': ['notify.mobile_app_omar'], 'cameras': ['camera.doorbell']}},
        }

        async def call(domain, service, data, **kwargs): self.calls.append((domain, service, data))
        class Users:
            async def async_get_user(_self, identifier): return types.SimpleNamespace(name='Omar') if identifier == 'omar' else None
        self.hass = types.SimpleNamespace(
            states=types.SimpleNamespace(get=self.states.get, async_all=lambda domain: [s for k, s in self.states.items() if k.startswith(domain + '.')]),
            services=types.SimpleNamespace(async_call=call),
            data={DOMAIN: {'config': self.config}},
            auth=Users(),
        )
        outer = self
        class FakePlatform:
            async def audit(self, *args, **kwargs): outer.audits.append(args)
            async def log_door(self, kind, user, entity): outer.door.append((kind, user, entity))
        self.watch = watch.HomeWatch(self.hass, FakePlatform())

    async def test_timed_schedule_runs_chosen_rooms_on_its_days_only(self):
        monday = datetime(2026, 12, 7, 21, 30)
        self.assertEqual([row['id'] for _, row in watch.due(self.config, monday)], ['night'])
        self.assertEqual(watch.due(self.config, datetime(2026, 12, 8, 21, 30)), [])  # Tuesday
        self.assertEqual(watch.due(self.config, datetime(2026, 12, 7, 21, 31)), [])
        await self.watch.run_robot('vacuum.robot', watch.due(self.config, monday)[0][1])
        self.assertEqual(self.calls, [('vacuum', 'send_command', {'entity_id': 'vacuum.robot', 'command': 'app_segment_clean', 'params': [{'segments': [16], 'repeat': 2}]})])

    async def test_no_rooms_means_whole_house_and_busy_robots_are_left_alone(self):
        self.assertEqual(watch.robot_call(self.config, 'vacuum.robot', {}), ('vacuum', 'start', {'entity_id': 'vacuum.robot'}))
        for busy in ('cleaning', 'returning', 'unavailable'):
            self.states['vacuum.robot'].state = busy
            self.assertFalse(await self.watch.run_robot('vacuum.robot', {}))
        self.assertEqual(self.calls, [])

    async def test_away_runs_once_a_day_when_the_picked_family_leaves(self):
        # person.wall is a tablet that is always "home": it isn't in the picked family, so it doesn't count.
        self.states['person.omar'].state = 'not_home'
        await self.watch._state(event('person.omar', 'home', 'not_home'))
        self.assertEqual(self.calls, [('vacuum', 'start', {'entity_id': 'vacuum.robot'})])
        self.states['person.omar'].state = 'home'
        await self.watch._state(event('person.omar', 'not_home', 'home'))
        self.states['person.omar'].state = 'not_home'
        await self.watch._state(event('person.omar', 'home', 'not_home'))
        self.assertEqual(len(self.calls), 1)

    async def test_away_waits_while_someone_is_still_home(self):
        self.states['person.eman'].state = 'home'
        self.states['person.omar'].state = 'not_home'
        await self.watch._state(event('person.omar', 'home', 'not_home'))
        self.assertEqual(self.calls, [])

    async def test_doorbell_ring_is_logged(self):
        await self.watch._state(event('binary_sensor.bell', 'off', 'on'))
        await self.watch._state(event('binary_sensor.bell', 'on', 'off'))
        self.assertEqual(self.door, [('ring', None, 'binary_sensor.bell')])

    async def test_person_alert_goes_to_the_phone_with_a_door_link_and_waits_between_alerts(self):
        await self.watch._state(event('binary_sensor.doorbell_person_occupancy', 'off', 'on'))
        await self.watch._state(event('binary_sensor.doorbell_person_occupancy', 'on', 'off'))
        await self.watch._state(event('binary_sensor.doorbell_person_occupancy', 'off', 'on'))
        self.assertEqual(len(self.calls), 1)
        domain, service, data = self.calls[0]
        self.assertEqual((domain, service), ('notify', 'mobile_app_omar'))
        self.assertEqual(data['data']['image'], '/api/camera_proxy/camera.doorbell')
        self.assertEqual(data['data']['actions'][0]['uri'], '/smartnest-pro?door=1')
        # Nothing in the notification unlocks anything by itself.
        self.assertNotIn('unlock', repr(data).lower())

    async def test_start_listens_and_the_minute_tick_runs_due_schedules(self):
        ticks, listened = [], []
        const_mod = types.ModuleType('homeassistant.const'); const_mod.EVENT_STATE_CHANGED = 'state_changed'
        event_mod = types.ModuleType('homeassistant.helpers.event')
        event_mod.async_track_time_change = lambda hass, cb, second=None: ticks.append(cb) or (lambda: ticks.remove(cb))
        util = types.ModuleType('homeassistant.util'); util.dt = types.SimpleNamespace(as_local=lambda when: when)
        self.hass.bus = types.SimpleNamespace(async_listen=lambda name, cb: listened.append((name, cb)) or (lambda: listened.clear()))
        with patch.dict(sys.modules, {'homeassistant.const': const_mod, 'homeassistant.helpers.event': event_mod, 'homeassistant.util': util}):
            self.watch.start()
            self.watch.start()  # twice is harmless
            self.assertEqual((len(ticks), len(listened)), (1, 1))
            await ticks[0](datetime(2026, 12, 7, 21, 30))
            self.assertEqual(self.calls[0][1], 'send_command')
            self.watch.stop()
            self.assertEqual((ticks, listened), ([], []))

    async def test_alerts_off_without_phones_or_cameras(self):
        self.config['door']['notify'] = {'targets': [], 'cameras': ['camera.doorbell']}
        await self.watch._state(event('binary_sensor.doorbell_person_occupancy', 'off', 'on'))
        self.assertEqual(self.calls, [])


class DoorLogTests(unittest.IsolatedAsyncioTestCase):
    async def test_log_keeps_fifty_and_names_people(self):
        Store.records = {}
        storage = types.ModuleType('homeassistant.helpers.storage'); storage.Store = Store
        with patch.dict(sys.modules, {'homeassistant.helpers.storage': storage}):
            async def get_user(identifier): return types.SimpleNamespace(name='Omar') if identifier == 'omar' else None
            hass = types.SimpleNamespace(data={}, auth=types.SimpleNamespace(async_get_user=get_user))
            runtime = platform.Platform(hass)
            for _ in range(55):
                await runtime.log_door('open', 'omar', 'script.unlock_door')
            await runtime.log_door('ring', None, 'binary_sensor.bell')
            self.assertEqual(len(runtime.door_log), 50)
            rows = await runtime.door_history(3)
            self.assertEqual(rows[0], {'at': rows[0]['at'], 'kind': 'ring', 'entity': 'binary_sensor.bell', 'name': None})
            self.assertEqual(rows[1]['name'], 'Omar')
            restored = platform.Platform(hass); await restored.async_load()
            self.assertEqual(len(restored.door_log), 50)


if __name__ == '__main__':
    unittest.main()

"""SmartNest policy/storage tests with lightweight Home Assistant substitutes."""
import copy
import importlib.util
import json
import os
from pathlib import Path
import shutil
import sys
import tempfile
import types
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
package = types.ModuleType('smartnest_backend')
package.__path__ = [str(ROOT / 'custom_components/smartnest_pro')]
sys.modules.setdefault('smartnest_backend', package)
spec = importlib.util.spec_from_file_location('smartnest_backend.platform', ROOT / 'custom_components/smartnest_pro/platform.py')
platform = importlib.util.module_from_spec(spec)
spec.loader.exec_module(platform)
# remotes.py imports entity_allowed from the platform module loaded above, not from a second copy.
sys.modules.setdefault('smartnest_backend.platform', platform)
spec = importlib.util.spec_from_file_location('smartnest_backend.remotes', ROOT / 'custom_components/smartnest_pro/remotes.py')
remotes = importlib.util.module_from_spec(spec)
spec.loader.exec_module(remotes)
DOMAIN = 'smartnest_pro'


class Store:
    records = {}
    def __init__(self, hass, version, key): self.key = key
    async def async_load(self): return copy.deepcopy(self.records.get(self.key))
    async def async_save(self, data): self.records[self.key] = copy.deepcopy(data)


class User:
    def __init__(self, identifier='owner', admin=True, permissions=True):
        self.id, self.is_admin, self.is_active = identifier, admin, True
        self.permissions = types.SimpleNamespace(check_entity=lambda entity, operation: permissions)


class BackendTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        Store.records = {}
        self.calls, self.armed = [], []
        self.owner = User()
        self.guest = User('guest', False)
        self.registry = {'light.kitchen': types.SimpleNamespace(area_id='kitchen', device_id=None), 'light.bedroom': types.SimpleNamespace(area_id='bedroom', device_id=None)}
        helpers = types.ModuleType('homeassistant.helpers')
        helpers.entity_registry = types.SimpleNamespace(async_get=lambda hass: types.SimpleNamespace(async_get=self.registry.get))
        helpers.device_registry = types.SimpleNamespace(async_get=lambda hass: types.SimpleNamespace(async_get=lambda identifier: None))
        storage = types.ModuleType('homeassistant.helpers.storage'); storage.Store = Store
        core = types.ModuleType('homeassistant.core'); core.Context = lambda **kwargs: types.SimpleNamespace(**kwargs)
        event = types.ModuleType('homeassistant.helpers.event')
        def arm(hass, callback, when):
            record = {'callback': callback, 'when': when, 'cancelled': False}; self.armed.append(record)
            return lambda: record.update(cancelled=True)
        event.async_track_point_in_utc_time = arm
        def later(hass, delay, callback):
            record = {'callback': callback, 'delay': delay, 'cancelled': False}; self.armed.append(record)
            return lambda: record.update(cancelled=True)
        event.async_call_later = later
        modules = {'homeassistant.helpers': helpers, 'homeassistant.helpers.storage': storage, 'homeassistant.core': core, 'homeassistant.helpers.event': event}
        self.patcher = patch.dict(sys.modules, modules); self.patcher.start(); self.addCleanup(self.patcher.stop)
        async def call(domain, service, data, **kwargs): self.calls.append((domain, service, data, kwargs))
        async def get_user(identifier): return self.owner if identifier == self.owner.id else self.guest
        self.config = {'hero': {'pins': []}, 'settings': {}, 'access': {'users': {'guest': {'areas': ['kitchen'], 'entities': ['scene.sleep']}}}}
        self.hass = types.SimpleNamespace(
            states=types.SimpleNamespace(get=lambda eid: object() if eid in {'light.kitchen', 'light.bedroom', 'scene.sleep', 'script.away'} else None),
            data={DOMAIN: {'config': self.config, 'store': Store(None, 1, 'dashboard'), 'license': types.SimpleNamespace(valid=True)}},
            services=types.SimpleNamespace(async_call=call), auth=types.SimpleNamespace(async_get_user=get_user),
        )
        self.runtime = platform.Platform(self.hass)

    async def test_action_scope_and_native_permissions(self):
        await self.runtime.action(self.guest, 'light', 'turn_on', {'entity_id': 'light.kitchen'})
        self.assertEqual(self.calls[0][3]['context'].user_id, 'guest')
        with self.assertRaises(platform.ActionDenied):
            await self.runtime.action(self.guest, 'light', 'turn_on', {'entity_id': 'light.bedroom'})
        denied = User('denied', False, False)
        with self.assertRaises(platform.ActionDenied):
            await self.runtime.action(denied, 'light', 'turn_on', {'entity_id': 'light.kitchen'})
        self.assertEqual(len(self.calls), 1)

    async def test_opening_the_door_is_logged_with_who(self):
        self.config['door'] = {'opens': ['script.away']}
        await self.runtime.action(self.owner, 'script', 'turn_on', {'entity_id': 'script.away'})
        await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen'})
        self.assertEqual([(row['kind'], row['user'], row['entity']) for row in self.runtime.door_log], [('open', 'owner', 'script.away')])

    async def test_timer_survives_restart_and_fails_off_when_overdue(self):
        await self.runtime.set_timer(self.owner, 'light.kitchen', 30)
        self.assertAlmostEqual(self.armed[-1]['delay'], 1800, delta=2)
        # Restart: the timer comes back from disk with the time it has left.
        restored = platform.Platform(self.hass); await restored.async_load()
        self.assertIn('light.kitchen', restored.timers)
        self.assertLessEqual(self.armed[-1]['delay'], 1800)
        # Ran out while HA was down: it fires straight away and switches the device off.
        Store.records['smartnest_pro.platform']['timers']['light.kitchen']['ends'] = 1
        overdue = platform.Platform(self.hass); await overdue.async_load()
        self.assertEqual(self.armed[-1]['delay'], 0)
        await self.armed[-1]['callback'](None)
        self.assertEqual(self.calls[-1][0:3], ('homeassistant', 'turn_off', {'entity_id': 'light.kitchen'}))
        self.assertEqual(overdue.timers, {})

    async def test_cancelled_timer_never_fires(self):
        await self.runtime.set_timer(self.owner, 'light.kitchen', 30)
        await self.runtime.cancel_timer('light.kitchen')
        self.assertTrue(self.armed[-1]['cancelled'])
        self.assertEqual(self.runtime.timers_left(), {})

    def test_robot_runs_remember_rooms_or_whole_house(self):
        self.runtime.note_robot_run('vacuum', 'send_command', {'entity_id': 'vacuum.r', 'command': 'app_segment_clean', 'params': [{'segments': [16, 17], 'repeat': 1}]})
        self.assertEqual(self.runtime.robot_runs['vacuum.r']['segments'], [16, 17])
        self.runtime.note_robot_run('vacuum', 'start', {'entity_id': 'vacuum.r'})
        self.assertIsNone(self.runtime.robot_runs['vacuum.r']['segments'])
        self.runtime.note_robot_run('vacuum', 'send_command', {'entity_id': 'vacuum.r', 'command': 'get_status'})
        self.runtime.note_robot_run('light', 'turn_on', {'entity_id': 'light.x'})
        self.assertEqual(list(self.runtime.robot_runs), ['vacuum.r'])

    async def test_unsafe_actions_and_broad_targets_are_refused(self):
        for domain, service, data in [('homeassistant', 'stop', {'entity_id': 'light.kitchen'}), ('light', 'turn_on', {'area_id': 'kitchen'}), ('light', 'turn_on', {'entity_id': 'all'}), ('light', 'turn_on', {'entity_id': ['light.kitchen'], 'device_id': 'other'}), ('scene', 'turn_on', {'entity_id': 'light.kitchen'})]:
            with self.subTest(domain=domain, service=service, data=data), self.assertRaises(platform.ActionDenied):
                await self.runtime.action(self.owner, domain, service, data)
        self.assertEqual(self.calls, [])

    async def test_expired_guest_and_license_fail_closed(self):
        self.config['access']['users']['guest']['guest_until'] = 1
        with self.assertRaises(platform.ActionDenied):
            await self.runtime.action(self.guest, 'light', 'turn_off', {'entity_id': 'light.kitchen'})
        self.hass.data[DOMAIN]['license'].valid = False
        with self.assertRaises(platform.ActionDenied):
            await self.runtime.action(self.owner, 'light', 'turn_off', {'entity_id': 'light.kitchen'})

    async def test_history_keeps_ten_immutable_versions(self):
        for index in range(15):
            await self.runtime.async_save_config({'hero': {}, 'settings': {'index': index}})
        self.assertEqual(len(self.runtime.history), 10)
        self.assertEqual(self.runtime.history[0]['config']['settings']['index'], 4)
        self.assertEqual(self.runtime.history[-1]['config']['settings']['index'], 13)
        self.hass.data[DOMAIN]['config']['settings']['index'] = 999
        self.assertEqual(self.runtime.history[-1]['config']['settings']['index'], 13)
        loaded = platform.Platform(self.hass); await loaded.async_load()
        self.assertEqual(len(loaded.history), 10)

    async def test_audit_is_bounded_and_never_records_service_arguments(self):
        await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen', 'secret': 'private'})
        for index in range(205): await self.runtime.audit('owner', 'light', 'turn_off', ['light.kitchen'], True)
        self.assertEqual(len(self.runtime.events), 200)
        self.assertNotIn('private', repr(Store.records))
        self.assertEqual(set(self.runtime.events[0]), {'at', 'user', 'domain', 'service', 'entities', 'success'})

    async def test_schedule_persists_runs_once_and_cancels(self):
        at = (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()
        row = await self.runtime.add_schedule(self.owner, 'scene.sleep', at)
        self.assertEqual(len(self.armed), 1)
        self.runtime.unload(); self.assertTrue(self.armed[0]['cancelled'])
        restored = platform.Platform(self.hass); await restored.async_load()
        self.assertEqual(restored.schedules[0]['id'], row['id'])
        await self.armed[-1]['callback'](datetime.now(timezone.utc))
        self.assertEqual(restored.schedules, [])
        self.assertEqual(self.calls[0][0:2], ('scene', 'turn_on'))
        await restored.remove_schedule(row['id'])
        self.assertEqual(len(self.calls), 1)

    async def test_missed_schedules_are_not_replayed(self):
        Store.records['smartnest_pro.platform'] = {'schedules': [{'id': 'past', 'timestamp': 1}]}
        await self.runtime.async_load()
        self.assertEqual(self.runtime.schedules, [])
        self.assertEqual(self.armed, [])

    async def test_schedule_rejects_unsafe_targets_or_naive_dates(self):
        at = (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()
        for entity, date in [('light.kitchen', at), ('scene.sleep', '2027-01-01T12:00:00'), ('scene.sleep', 'invalid')]:
            with self.subTest(entity=entity, date=date), self.assertRaises(ValueError): await self.runtime.add_schedule(self.owner, entity, date)

    async def test_restricted_config_scrubs_private_devices_and_geometry(self):
        self.config.update({'names': {'light.kitchen': 'Kitchen', 'light.bedroom': 'Bedroom'}, 'rooms': {'kitchen': {}, 'bedroom': {}}, 'plan': {'floors': [{'rooms': [{'area': 'kitchen'}, {'area': 'bedroom'}], 'furniture': [{'entity': 'light.kitchen'}, {'entity': 'light.bedroom'}, {'type': 'sofa'}], 'walls': [1], 'doors': [2], 'underlay': {'url': 'private'}}]}, 'hero': {'image': 'private', 'pins': [{'entity': 'light.bedroom'}]}})
        result = platform.config_for_user(self.hass, self.config, self.guest)
        self.assertNotIn('access', result)
        self.assertNotIn('light.bedroom', result['names'])
        self.assertEqual(list(result['rooms']), ['kitchen'])
        self.assertNotIn('image', result['hero'])
        self.assertEqual(result['plan']['floors'][0]['rooms'], [{'area': 'kitchen'}])
        self.assertEqual(len(result['plan']['floors'][0]['furniture']), 1)
        self.assertEqual(result['plan']['floors'][0]['walls'], [])
        self.assertIn('bedroom', self.config['rooms'])

    async def test_policy_validation_rejects_malformed_config(self):
        for access in [[], {'users': []}, {'users': {'u': []}}, {'users': {'u': {'entities': 'all'}}}, {'users': {'u': {'guest_until': float('nan')}}}]:
            self.assertFalse(platform.validate_access({'access': access}))
        self.assertTrue(platform.validate_access(self.config))

    async def test_preferences_are_isolated_persisted_and_merged(self):
        await self.runtime.save_preferences(self.owner, {"favorites": ["light.bedroom"], "start_page": "energy"})
        await self.runtime.save_preferences(self.guest, {"favorites": ["light.kitchen"], "simple_mode": True})
        await self.runtime.save_preferences(self.guest, {"font_scale": 1.2})
        loaded = platform.Platform(self.hass); await loaded.async_load()
        self.assertEqual(loaded.get_preferences(self.owner)["favorites"], ["light.bedroom"])
        self.assertEqual(loaded.get_preferences(self.guest), {"favorites": ["light.kitchen"], "simple_mode": True, "font_scale": 1.2})
        copy_of_preferences = loaded.get_preferences(self.guest)
        copy_of_preferences["favorites"].append("light.bedroom")
        self.assertEqual(loaded.get_preferences(self.guest)["favorites"], ["light.kitchen"])

    async def test_preferences_reject_invalid_fields_and_scope_changes(self):
        for changes in [{"user_id": "owner"}, {"favorites": ["light.bedroom"]}, {"favorites": ["light.kitchen", "light.kitchen"]}, {"page_order": ["home", "home"]}, {"page_order": ["unknown"]}, {"font_scale": True}, {"font_scale": float('nan')}, {"font_scale": 2}, {"high_contrast": "yes"}, {"start_page": "unknown"}]:
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                await self.runtime.save_preferences(self.guest, changes)
        self.assertEqual(self.runtime.get_preferences(self.guest), {})
        await self.runtime.save_preferences(self.guest, {"favorites": ["light.kitchen"]})
        self.config['access']['users']['guest']['areas'] = []
        self.assertEqual(self.runtime.get_preferences(self.guest)["favorites"], [])

    async def test_expired_guest_cannot_read_or_write_preferences(self):
        self.config['access']['users']['guest']['guest_until'] = 1
        with self.assertRaises(platform.ActionDenied): self.runtime.get_preferences(self.guest)
        with self.assertRaises(platform.ActionDenied): await self.runtime.save_preferences(self.guest, {"font_scale": 1.2})

    async def test_state_activity_filters_and_never_retains_attributes(self):
        self.runtime._state_active = True
        def event(entity, before, after, user=None):
            state = lambda value: types.SimpleNamespace(state=value, attributes={"code": "private-alarm-code", "latitude": 31.123, "token": "private-token"})
            return types.SimpleNamespace(data={"entity_id": entity, "old_state": state(before), "new_state": state(after)}, context=types.SimpleNamespace(user_id=user))
        await self.runtime._state_changed(event('light.kitchen', 'off', 'on', 'owner'))
        await self.runtime._state_changed(event('alarm_control_panel.house', 'disarmed', 'armed_away'))
        for entity, before, after in [('light.kitchen', 'on', 'on'), ('person.owner', 'home', 'away'), ('sensor.location', 'a', 'b'), ('device_tracker.phone', 'a', 'b'), ('light.kitchen', None, 'on')]:
            await self.runtime._state_changed(event(entity, before, after))
        self.assertEqual(len(self.runtime.events), 2)
        self.assertEqual(self.runtime.events[0]['service'], 'state_changed')
        self.assertEqual(self.runtime.events[0]['user'], 'owner')
        self.assertEqual(self.runtime.events[1]['user'], 'homeassistant')
        self.assertEqual(self.runtime.events[0]['from_state'], 'off')
        self.assertEqual(self.runtime.events[0]['to_state'], 'on')
        self.assertNotIn('private-alarm-code', repr(Store.records))
        self.assertNotIn('private-token', repr(Store.records))
        self.assertNotIn('latitude', repr(Store.records))
        await self.runtime._state_changed(event('light.kitchen', 'a' * 100, 'b' * 100))
        self.assertEqual(len(self.runtime.events[-1]['from_state']), 80)

    async def test_state_listener_is_registered_once_and_cancelled_on_unload(self):
        calls = []
        def listen(event_type, callback):
            record = {"type": event_type, "callback": callback, "cancelled": False}
            calls.append(record)
            return lambda: record.update(cancelled=True)
        self.hass.bus = types.SimpleNamespace(async_listen=listen)
        constants = types.ModuleType('homeassistant.const'); constants.EVENT_STATE_CHANGED = 'state_changed'
        with patch.dict(sys.modules, {'homeassistant.const': constants}):
            self.runtime.listen_states(); self.runtime.listen_states()
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0]['type'], 'state_changed')
        self.runtime.unload()
        self.assertTrue(calls[0]['cancelled'])
        event = types.SimpleNamespace(data={"entity_id": "light.kitchen", "old_state": types.SimpleNamespace(state='off'), "new_state": types.SimpleNamespace(state='on')}, context=None)
        await calls[0]['callback'](event)
        self.assertEqual(self.runtime.events, [])
        # A callback queued behind storage also checks the active flag inside audit.
        await self.runtime.audit('owner', 'light', 'state_changed', ['light.kitchen'], True, from_state='off', to_state='on', state_event=True)
        self.assertEqual(self.runtime.events, [])

    async def test_action_confirms_reported_state_and_persists_confirmation(self):
        states = {'light.kitchen': types.SimpleNamespace(state='off', attributes={})}
        self.hass.states.get = states.get
        async def call(domain, service, data, **kwargs):
            self.calls.append((domain, service, data, kwargs))
            states['light.kitchen'] = types.SimpleNamespace(state='on', attributes={})
        self.hass.services.async_call = call
        result = await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen'})
        self.assertEqual(result, {'success': True, 'confirmation': 'confirmed', 'confirmed_entities': ['light.kitchen'], 'unconfirmed_entities': []})
        self.assertEqual(self.runtime.events[-1]['confirmation'], 'confirmed')
        self.assertEqual(self.runtime.events[-1]['user'], 'owner')

    async def test_service_ack_without_expected_state_is_unconfirmed_and_bounded(self):
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='off', attributes={})
        with patch.object(sys.modules['smartnest_backend.action_feedback'], 'CONFIRM_TIMEOUT', .02):
            result = await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen'})
        self.assertEqual(result['confirmation'], 'unconfirmed')
        self.assertEqual(result['unconfirmed_entities'], ['light.kitchen'])
        self.assertEqual(len(self.calls), 1)
        self.assertFalse(self.runtime.events[-1]['success'])
        self.assertEqual(self.runtime.events[-1]['confirmation'], 'unconfirmed')

    async def test_scene_is_accepted_without_claiming_physical_confirmation(self):
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='off', attributes={})
        result = await self.runtime.action(self.owner, 'scene', 'turn_on', {'entity_id': 'scene.sleep'})
        self.assertEqual(result['confirmation'], 'accepted')
        self.assertEqual(result['confirmed_entities'], [])
        self.assertTrue(self.runtime.events[-1]['success'])

    async def test_attribute_commands_do_not_confirm_from_power_state_alone(self):
        state = types.SimpleNamespace(state='on', attributes={'brightness': 10})
        self.hass.states.get = lambda identifier: state
        with patch.object(sys.modules['smartnest_backend.action_feedback'], 'CONFIRM_TIMEOUT', .02):
            result = await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen', 'brightness': 200})
        self.assertEqual(result['confirmation'], 'unconfirmed')
        state.attributes['brightness'] = 200
        result = await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen', 'brightness': 200})
        self.assertEqual(result['confirmation'], 'confirmed')
        # Unsupported colour/effect state representations must not be guessed.
        result = await self.runtime.action(self.owner, 'light', 'turn_on', {'entity_id': 'light.kitchen', 'rgb_color': [1, 2, 3]})
        self.assertEqual(result['confirmation'], 'accepted')

    async def test_child_policy_blocks_sensitive_explicit_targets_and_keeps_light_control(self):
        policy = self.config['access']['users']['guest']
        policy.update(child_mode=True, entities=['scene.sleep', 'script.away', 'lock.front', 'alarm_control_panel.home', 'button.reset', 'remote.tv'])
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='off', attributes={})
        for domain, service, identifier in [('scene', 'turn_on', 'scene.sleep'), ('script', 'turn_on', 'script.away'), ('lock', 'unlock', 'lock.front'), ('alarm_control_panel', 'alarm_disarm', 'alarm_control_panel.home'), ('button', 'press', 'button.reset'), ('remote', 'send_command', 'remote.tv')]:
            with self.subTest(identifier=identifier), self.assertRaises(platform.ActionDenied):
                await self.runtime.action(self.guest, domain, service, {'entity_id': identifier})
        result = await self.runtime.action(self.guest, 'light', 'turn_off', {'entity_id': 'light.kitchen'})
        self.assertEqual(result['confirmation'], 'confirmed')
        self.assertTrue(platform.entity_allowed(self.hass, self.config, self.guest, 'lock.front'))
        policy['child_mode'] = 'yes'
        self.assertFalse(platform.validate_access(self.config))

    async def test_invalid_imports_never_replace_a_valid_layout(self):
        before = copy.deepcopy(self.config)
        cases = [
            {'version': 2, 'hero': {}, 'settings': {}},
            {'version': True, 'hero': {}, 'settings': {}},
            {'hero': {}, 'settings': {}, 'plan': {'floors': 'broken'}},
            {'hero': {}, 'settings': {}, 'home': {'devices': 'light.kitchen'}},
            {'hero': {}, 'settings': {}, 'plan': {'floors': [{'id': 'f', 'rooms': [{'id': 'r', 'x': 0, 'y': 0, 'w': -1, 'h': 4}]}]}},
            {'hero': {}, 'settings': {}, 'plan': {'floors': [{'id': 'f', 'walls': [{'id': 'w', 'x1': 0, 'y1': 0, 'x2': float('nan'), 'y2': 1}]}]}},
            {'hero': {}, 'settings': {}, 'plan': {'devices': {'light.kitchen': {'floor': 'f', 'x': 'bad', 'y': 0}}}},
            {'hero': {}, 'settings': {}, 'access': {'users': {'child': {'child_mode': 1}}}},
            {'hero': {}, 'settings': {}, 'pages': {'custom': {'sections': 'broken'}}},
            {'hero': {}, 'settings': {}, 'pages': {'custom': {'sections': [{'id': 's', 'kind': 'iframe', 'entities': []}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'custom': {'sections': [{'id': 's', 'kind': 'tiles', 'entities': [1]}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'custom': {'title': 5, 'sections': []}}},
            {'hero': {}, 'settings': {}, 'pages': {'custom': {'sections': [{'id': 's', 'title': 5, 'kind': 'tiles', 'entities': []}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': 'broken'}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': ['remote.ir']}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'light.kitchen', 'device': 'tv'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': ''}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': '', 'entity': 'remote.ir', 'device': 'tv'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv'}, {'id': 'r', 'entity': 'remote.ir', 'device': 'fan'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'name': 'x' * 81, 'entity': 'remote.ir', 'device': 'tv'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv', 'kind': 'toaster'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv', 'labels': {'power': 5}}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv', 'labels': ['power']}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv', 'hidden': 'power'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.ir', 'device': 'tv', 'hidden': [7]}]}}},
            # Preset remotes (an Apple TV): a known preset instead of a learned device, and a card id for the volume.
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'samsung'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': ['apple_tv']}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': None}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'device': ''}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'light.tv', 'preset': 'apple_tv'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'volume': 'x' * 41}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'volume': ''}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'volume': 7}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'kind': 'toaster'}]}}},
            {'hero': {}, 'settings': {}, 'pages': {'remotes': {'remotes': [{'id': 'r', 'entity': 'remote.atv', 'preset': 'apple_tv', 'hidden': ['menu', 3]}]}}},
        ]
        for config in cases:
            with self.subTest(config=config), self.assertRaises(ValueError):
                await self.runtime.async_save_config(config, restore=True)
            self.assertEqual(self.hass.data[DOMAIN]['config'], before)
            self.assertEqual(self.runtime.history, [])

    async def test_custom_page_sections_are_saved(self):
        page = {'title': 'المساعدة', 'sections': [
            {'id': 'a', 'title': 'Today', 'kind': 'tiles', 'entities': ['light.kitchen', 'sensor.next_prayer']},
            {'id': 'b', 'kind': 'list', 'entities': ['todo.later']},
            {'id': 'c', 'title': '', 'kind': 'night_check', 'entities': []},
        ]}
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'pages': {'custom': page}})
        self.assertEqual(self.hass.data[DOMAIN]['config']['pages']['custom'], page)

    async def test_custom_page_actions_are_allowed(self):
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='off', attributes={'options': ['a', 'b']})
        cases = [
            ('homeassistant', 'toggle', {'entity_id': 'input_boolean.vacation'}),
            ('input_select', 'select_option', {'entity_id': 'input_select.mode', 'option': 'b'}),
            ('script', 'turn_on', {'entity_id': 'script.guest_wifi'}),
            ('button', 'press', {'entity_id': 'button.restart'}),
        ]
        with patch.object(sys.modules['smartnest_backend.action_feedback'], 'CONFIRM_TIMEOUT', .02):
            for domain, service, data in cases:
                with self.subTest(domain=domain, service=service):
                    result = await self.runtime.action(self.owner, domain, service, data)
                    self.assertTrue(result['success'])
        self.assertEqual([(c[0], c[1]) for c in self.calls], [(d, s) for d, s, _ in cases])

    async def test_remote_cards_are_saved(self):
        page = {'remotes': [
            {'id': 'z906', 'name': 'سماعات Logitech Z906', 'entity': 'remote.smart_ir_remote', 'device': 'speakers', 'kind': 'speaker',
             'labels': {'input_1': '6 قنوات', 'input_3': 'التلفزيون'}, 'hidden': ['tv_input', 'test']},
            {'id': 'tv', 'entity': 'remote.bedroom_rm4', 'device': 'tv'},
        ]}
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'pages': {'remotes': page}})
        self.assertEqual(self.hass.data[DOMAIN]['config']['pages']['remotes'], page)

    async def test_preset_remote_cards_are_saved_without_a_device(self):
        page = {'remotes': [
            {'id': 'z906', 'name': 'سماعات Logitech Z906', 'entity': 'remote.smart_ir_remote', 'device': 'speakers', 'kind': 'speaker'},
            {'id': 'atv', 'name': 'OmaR Apple TV', 'entity': 'remote.living_room_omar_apple_tv', 'preset': 'apple_tv', 'kind': 'tv',
             'volume': 'z906', 'hidden': ['skip_backward'], 'labels': {'home': 'التلفزيون'}},
            {'id': 'atv2', 'entity': 'remote.bedroom_apple_tv', 'preset': 'apple_tv'},
        ]}
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'pages': {'remotes': page}})
        self.assertEqual(self.hass.data[DOMAIN]['config']['pages']['remotes'], page)

    async def test_apple_tv_buttons_and_apps_go_through_the_action_path(self):
        self.registry['remote.living_room_apple_tv'] = types.SimpleNamespace(area_id='kitchen', device_id=None)
        self.registry['media_player.living_room_apple_tv'] = types.SimpleNamespace(area_id='kitchen', device_id=None)
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='on', attributes={})
        cases = [
            ('remote', 'send_command', {'entity_id': 'remote.living_room_apple_tv', 'command': 'select', 'delay_secs': 0}),
            ('remote', 'send_command', {'entity_id': 'remote.living_room_apple_tv', 'command': 'suspend'}),
            ('remote', 'turn_on', {'entity_id': 'remote.living_room_apple_tv'}),
            ('media_player', 'select_source', {'entity_id': 'media_player.living_room_apple_tv', 'source': 'App\u00a0Store'}),
        ]
        for domain, service, data in cases:
            with self.subTest(domain=domain, service=service, data=data):
                result = await self.runtime.action(self.owner, domain, service, data)
                self.assertTrue(result['success'])
        self.assertEqual([(c[0], c[1], c[2]) for c in self.calls], cases)

    async def test_remote_buttons_go_through_the_action_path_unchanged(self):
        self.registry['remote.smart_ir_remote'] = types.SimpleNamespace(area_id='bedroom', device_id=None)
        self.hass.states.get = lambda identifier: types.SimpleNamespace(state='on', attributes={})
        data = {'entity_id': 'remote.smart_ir_remote', 'device': 'speakers', 'command': 'volume_up'}
        result = await self.runtime.action(self.owner, 'remote', 'send_command', data)
        # The page confirms a press, and keeps a held volume going, only on success.
        self.assertTrue(result['success'])
        self.assertEqual(result['confirmation'], 'accepted')
        self.assertEqual(self.calls, [('remote', 'send_command', data, self.calls[0][3])])
        # The guest may only use the kitchen: a remote in the bedroom is refused.
        with self.assertRaises(platform.ActionDenied):
            await self.runtime.action(self.guest, 'remote', 'send_command', data)
        self.assertEqual(len(self.calls), 1)

    async def test_guest_layout_drops_remotes_outside_their_rooms(self):
        self.registry['remote.kitchen_ir'] = types.SimpleNamespace(area_id='kitchen', device_id=None)
        self.registry['remote.bedroom_ir'] = types.SimpleNamespace(area_id='bedroom', device_id=None)
        self.config['pages'] = {'remotes': {'remotes': [
            {'id': 'a', 'name': 'Kitchen radio', 'entity': 'remote.kitchen_ir', 'device': 'radio', 'labels': {'power': 'On'}, 'hidden': ['test']},
            {'id': 'b', 'name': 'Bedroom TV', 'entity': 'remote.bedroom_ir', 'device': 'tv'},
        ]}}
        result = platform.config_for_user(self.hass, self.config, self.guest)
        self.assertEqual(result['pages']['remotes']['remotes'], [self.config['pages']['remotes']['remotes'][0]])

    def remote_home(self, files):
        """A config folder with these .storage files, and three remotes: Tuya Local, Broadlink and one without codes."""
        folder = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, folder)
        if files is not None:
            os.makedirs(os.path.join(folder, '.storage'))
            for name, content in files.items():
                with open(os.path.join(folder, '.storage', name), 'w', encoding='utf-8') as handle:
                    handle.write(content if isinstance(content, str) else json.dumps(content))
        self.registry.update({
            'remote.smart_ir_remote': types.SimpleNamespace(area_id='kitchen', device_id=None, platform='tuya_local', unique_id='ebb76e39e331ea8f14bhha-remote'),
            'remote.bedroom_rm4': types.SimpleNamespace(area_id='bedroom', device_id=None, platform='broadlink', unique_id='34ea34b43b5a'),
            'remote.apple_tv': types.SimpleNamespace(area_id='kitchen', device_id=None, platform='apple_tv', unique_id='ATV-1'),
        })
        self.hass.states.async_entity_ids = lambda domain: ['remote.smart_ir_remote', 'remote.bedroom_rm4', 'remote.apple_tv'] if domain == 'remote' else []
        self.hass.config = types.SimpleNamespace(path=lambda *parts: os.path.join(folder, *parts))
        async def executor(function, *args): return function(*args)
        self.hass.async_add_executor_job = executor

    TUYA_CODES = {'version': 1, 'minor_version': 1, 'key': 'tuya_local_remote_ebb76e39e331ea8f14bhha_codes', 'data': {
        'speakers': {'power': 'SECRET-CODE-1', 'volume_up': ['SECRET-CODE-2', 'SECRET-CODE-3'], 'mute': 'SECRET-CODE-4'},
    }}
    BROADLINK_CODES = {'version': 1, 'minor_version': 1, 'key': 'broadlink_remote_34ea34b43b5a_codes', 'data': {
        'tv': {'power': 'JgBQAAABKZIUEhQ3FBIUEhQSFBIUEhQ3', 'channel_up': 'JgBQAAABKZIUNxQ3FBIUEhQ3FBIU'},
        'fan': {'speed': 'JgBGAAABKZIUEhQSFDcUNxQSFBIUEhQ3'},
    }}

    async def test_remote_discovery_maps_tuya_local_and_broadlink_and_returns_names_only(self):
        self.remote_home({
            'tuya_local_remote_ebb76e39e331ea8f14bhha_codes': self.TUYA_CODES,
            # The toggle flags beside the codes are never read as buttons.
            'tuya_local_remote_ebb76e39e331ea8f14bhha_flags': {'version': 1, 'key': 'x', 'data': {'flagged': {'never': 'shown'}}},
            'broadlink_remote_34ea34b43b5a_codes': self.BROADLINK_CODES,
            # A code file of a remote Home Assistant no longer has is ignored.
            'broadlink_remote_aabbccddeeff_codes': {'version': 1, 'key': 'y', 'data': {'gone': {'power': 'JgB'}}},
            'core.entity_registry': {'data': {}},
        })
        result = await remotes.async_list_remotes(self.hass, self.config, self.owner)
        self.assertEqual(result, [
            {'entity_id': 'remote.apple_tv', 'platform': 'apple_tv', 'devices': {}},
            {'entity_id': 'remote.bedroom_rm4', 'platform': 'broadlink', 'devices': {'tv': ['power', 'channel_up'], 'fan': ['speed']}},
            {'entity_id': 'remote.smart_ir_remote', 'platform': 'tuya_local', 'devices': {'speakers': ['power', 'volume_up', 'mute']}},
        ])
        self.assertNotIn('SECRET-CODE', repr(result))
        self.assertNotIn('JgB', repr(result))

    def test_remote_store_names_follow_each_integration(self):
        self.assertEqual(remotes.store_id('tuya_local', 'ebb76e39e331ea8f14bhha-remote'), 'ebb76e39e331ea8f14bhha')
        # A Tuya Local remote with its own name keeps it after "-remote_"; the codes file is still per device.
        self.assertEqual(remotes.store_id('tuya_local', 'ebb76e39e331ea8f14bhha-remote_ir_remote'), 'ebb76e39e331ea8f14bhha')
        self.assertIsNone(remotes.store_id('tuya_local', 'ebb76e39e331ea8f14bhha-switch'))
        self.assertEqual(remotes.store_id('broadlink', '34ea34b43b5a'), '34ea34b43b5a')
        self.assertIsNone(remotes.store_id('harmony', 'abc'))
        self.assertIsNone(remotes.store_id('broadlink', None))

    async def test_remote_discovery_skips_unreadable_or_odd_files(self):
        self.remote_home({
            'tuya_local_remote_ebb76e39e331ea8f14bhha_codes': '{"version": 1, "data": {"speakers": {"power": "AA"',
            'broadlink_remote_34ea34b43b5a_codes': {'version': 1, 'data': ['not', 'devices']},
        })
        result = await remotes.async_list_remotes(self.hass, self.config, self.owner)
        self.assertEqual([remote['devices'] for remote in result], [{}, {}, {}])
        # Odd entries inside a good file are left out; the rest still shows.
        self.remote_home({'broadlink_remote_34ea34b43b5a_codes': {'version': 1, 'data': {
            'tv': {'power': 'JgB', 'broken': 5, '': 'JgB'}, 'notes': 'text', 'x' * 101: {'power': 'JgB'},
        }}})
        result = await remotes.async_list_remotes(self.hass, self.config, self.owner)
        self.assertEqual(result[1]['devices'], {'tv': ['power']})
        # A file over the size cap is not read.
        with patch.object(remotes, 'MAX_FILE_BYTES', 10):
            result = await remotes.async_list_remotes(self.hass, self.config, self.owner)
        self.assertEqual(result[1]['devices'], {})
        # No storage folder at all.
        self.remote_home(None)
        result = await remotes.async_list_remotes(self.hass, self.config, self.owner)
        self.assertEqual([remote['devices'] for remote in result], [{}, {}, {}])

    async def test_remote_discovery_follows_permissions(self):
        self.remote_home({'tuya_local_remote_ebb76e39e331ea8f14bhha_codes': self.TUYA_CODES, 'broadlink_remote_34ea34b43b5a_codes': self.BROADLINK_CODES})
        # The guest has the kitchen only: the Broadlink in the bedroom stays out.
        result = await remotes.async_list_remotes(self.hass, self.config, self.guest)
        self.assertEqual([remote['entity_id'] for remote in result], ['remote.apple_tv', 'remote.smart_ir_remote'])
        self.assertNotIn('channel_up', repr(result))
        # Home Assistant itself refuses this account.
        self.assertEqual(await remotes.async_list_remotes(self.hass, self.config, User('denied', False, False)), [])
        # An expired guest sees nothing.
        self.config['access']['users']['guest']['guest_until'] = 1
        self.assertEqual(await remotes.async_list_remotes(self.hass, self.config, self.guest), [])

    async def test_restore_preserves_current_access_and_pin_and_snapshots_before_replace(self):
        self.config['settings']['kiosk_pin'] = 'current-pin'
        incoming = {'version': 1, 'hero': {}, 'settings': {'home_name': 'Restored', 'kiosk_pin': 'imported-pin'}, 'access': {'users': {}}, 'plan': {'floors': [], 'devices': {}, 'hidden': []}}
        await self.runtime.async_save_config(incoming, restore=True)
        saved = self.hass.data[DOMAIN]['config']
        self.assertEqual(saved['settings']['kiosk_pin'], 'current-pin')
        self.assertEqual(saved['access'], self.config['access'])
        self.assertEqual(self.runtime.history[-1]['reason'], 'before_restore')
        self.assertEqual(self.runtime.history[-1]['config']['settings']['kiosk_pin'], 'current-pin')
        self.assertEqual(incoming['settings']['kiosk_pin'], 'imported-pin')

    async def test_restore_cannot_install_access_or_pin_when_current_has_none(self):
        self.hass.data[DOMAIN]['config'] = {'hero': {}, 'settings': {}}
        await self.runtime.async_save_config({'hero': {}, 'settings': {'kiosk_pin': 'imported'}, 'access': {'users': {}}}, restore=True)
        self.assertNotIn('kiosk_pin', self.hass.data[DOMAIN]['config']['settings'])
        self.assertNotIn('access', self.hass.data[DOMAIN]['config'])

    async def test_version_upgrade_snapshot_is_persistent_and_once_per_version(self):
        await self.runtime.snapshot_version('0.17.0')
        self.assertEqual(self.runtime.history[-1]['reason'], 'before_update')
        self.assertEqual(self.runtime.history[-1]['version'], 'legacy')
        self.assertEqual(self.runtime.history[-1]['config'], self.config)
        restored = platform.Platform(self.hass)
        await restored.async_load()
        await restored.snapshot_version('0.17.0')
        self.assertEqual(len(restored.history), 1)
        await restored.snapshot_version('0.18.0')
        self.assertEqual(len(restored.history), 2)
        self.assertEqual(restored.history[-1]['version'], '0.17.0')

    async def test_new_feature_configuration_rejects_malformed_aliases_and_critical_lists(self):
        before = copy.deepcopy(self.config)
        invalid = [
            {'aliases': {'light.kitchen': 123}},
            {'aliases': {'light.kitchen': 'Kitchen'}},
            {'aliases': {'light.kitchen': ['a'] * 9}},
            {'aliases': {'light.kitchen': ['a' * 61]}},
            {'aliases': {'light.kitchen': ['']}},
            {'aliases': {'bad identifier': ['Kitchen']}},
            {'experience': {'critical_entities': 'light.kitchen'}},
            {'experience': {'critical_entities': [123]}},
            {'experience': {'critical_entities': ['bad identifier']}},
        ]
        for patch_config in invalid:
            candidate = {'hero': {}, 'settings': {}, **patch_config}
            with self.subTest(candidate=candidate), self.assertRaises(ValueError):
                await self.runtime.async_save_config(candidate)
            self.assertEqual(self.hass.data[DOMAIN]['config'], before)
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'aliases': {'light.kitchen': ['المطبخ', 'Kitchen light']}, 'experience': {'critical_entities': ['light.kitchen']}})

    async def test_tariff_configuration_rejects_invalid_or_overlapping_hour_periods(self):
        invalid = [
            'bad',
            [{'start': '00:30', 'end': '06:00', 'rate': 1}],
            [{'start': '24:00', 'end': '06:00', 'rate': 1}],
            [{'start': '00:00', 'end': '00:00', 'rate': 1}],
            [{'start': '00:00', 'end': '06:00', 'rate': -1}],
            [{'start': '00:00', 'end': '06:00', 'rate': True}],
            [{'start': '00:00', 'end': '06:00', 'rate': float('nan')}],
            [{'start': '22:00', 'end': '06:00', 'rate': 1}, {'start': '05:00', 'end': '09:00', 'rate': 2}],
        ]
        for schedule in invalid:
            with self.subTest(schedule=schedule), self.assertRaises(ValueError):
                await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'experience': {'tariff_schedule': schedule}})
        for schedule in [[{'start': '22:00', 'end': '06:00', 'rate': 0}, {'start': '06:00', 'end': '22:00', 'rate': 2}], [{'start': '00:00', 'end': '24:00', 'rate': 1}]]:
            await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'experience': {'tariff_schedule': schedule}})

    async def test_usage_maintenance_fields_require_finite_numeric_values(self):
        for fields in [{'usage_interval': 0}, {'usage_interval': -1}, {'usage_interval': True}, {'usage_interval': float('inf')}, {'usage_baseline': '0'}, {'usage_baseline': float('nan')}, {'usage_entity': 123}]:
            with self.subTest(fields=fields), self.assertRaises(ValueError):
                await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'experience': {'maintenance': [{'id': 'filter', **fields}]}})
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'experience': {'maintenance': [{'id': 'filter', 'usage_entity': 'sensor.filter_hours', 'usage_interval': 100, 'usage_baseline': 0}]}})

    async def test_floor_photo_validation(self):
        base_floor = {'id': 'f1', 'name': 'Home', 'rooms': [], 'doors': []}
        for bad_photo in ['bad', {'day': 123}, {'aspect': 0}, {'scaleV': -0.1}, {'u0': float('nan')}, {'enabled': 'yes'}]:
            with self.subTest(photo=bad_photo), self.assertRaises(ValueError):
                await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'plan': {'floors': [{**base_floor, 'photo': bad_photo}], 'devices': {}}})
        valid_photo = {'day': '/smartnest_pro_files/house/day.webp', 'night_off': '/smartnest_pro_files/house/off.webp', 'night_on': '/smartnest_pro_files/house/on.webp', 'aspect': 1.6, 'u0': 0.4726, 'v0': 0.53469, 'scaleV': 0.064586, 'enabled': True}
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'plan': {'floors': [{**base_floor, 'photo': valid_photo}], 'devices': {}}})

    async def test_floor_model_validation(self):
        base_floor = {'id': 'f1', 'name': 'Home', 'rooms': [], 'doors': []}
        good = {'glb': '/smartnest_pro_files/house/a.glb', 'colour': '/smartnest_pro_files/house/c.webp', 'base': '/smartnest_pro_files/house/b.png',
                'packs': ['/smartnest_pro_files/house/l0.png'], 'range': 8, 'exposure': 0.7,
                'channels': [{'entity': 'light.kitchen', 'color': [1, 0.8, 0.5]}], 'windows': [], 'uppers': [], 'enabled': True}
        bad = ['x', {**good, 'glb': 5}, {**good, 'packs': 'one'}, {**good, 'range': 0}, {**good, 'exposure': -1},
               {**good, 'channels': [{'entity': 'light.a', 'color': [1, 1]}]},
               {**good, 'channels': [{'entity': 'light.a', 'color': [1, 1, 1]}] * 5}, {**good, 'enabled': 'yes'}, {**good, 'day': {'packs': 'x'}}, {**good, 'day': {'packs': ['/a.png'], 'gain': 0}}]
        for model in bad:
            with self.subTest(model=model), self.assertRaises(ValueError):
                await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'plan': {'floors': [{**base_floor, 'model': model}], 'devices': {}}})
        await self.runtime.async_save_config({'hero': {}, 'settings': {}, 'plan': {'floors': [{**base_floor, 'model': {**good, 'day': {'packs': ['/smartnest_pro_files/house/d0.png'], 'gain': 1.2}}}], 'devices': {}}})

if __name__ == '__main__': unittest.main()

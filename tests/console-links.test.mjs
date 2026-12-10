import {test} from 'node:test';
import assert from 'node:assert/strict';
import {consoleLinks,consoleState,known,playTime} from '../src/plan/console-links.ts';

const st=(state,attributes={})=>({state,attributes});
const psn={
 'sensor.gamer_trophy_level':st('26'),'sensor.gamer_next_level':st('75'),'sensor.gamer_now_playing':st('unknown'),'image.gamer_now_playing':st('x',{entity_picture:'/api/image_proxy/image.gamer_now_playing'}),
 'sensor.gamer_platinum_trophies':st('0'),'sensor.gamer_gold_trophies':st('2'),'sensor.gamer_silver_trophies':st('14'),'sensor.gamer_bronze_trophies':st('63'),
};

test('console links find the PS5-MQTT activity sensor and the PSN account by themselves',()=>{
 const hass={states:{'switch.ps5_130_power':st('on'),'sensor.ps5_130_activity':st('idle',{power:'AWAKE'}),...psn}};
 const l=consoleLinks(hass,{entity:'switch.ps5_130_power'});
 assert.equal(l.activity,'sensor.ps5_130_activity');
 assert.equal(l.level,'sensor.gamer_trophy_level');assert.equal(l.gold,'sensor.gamer_gold_trophies');assert.equal(l.art,'image.gamer_now_playing');
 assert.equal(l.play,undefined);assert.equal(l.today,undefined);
});

test('console links keep only entities that exist, and settings win over what is found',()=>{
 const hass={states:{'switch.box':st('off'),'script.game_night':st('off'),'sensor.today':st('1.5'),'sensor.lvl':st('9')}};
 const l=consoleLinks(hass,{entity:'switch.box',game:{play:'script.game_night',today:'sensor.today',week:'sensor.missing',level:'sensor.lvl'}});
 assert.deepEqual(l,{play:'script.game_night',today:'sensor.today',level:'sensor.lvl'});
 assert.deepEqual(consoleLinks({states:{}},{entity:'switch.box'}),{});
});

test('console state reads the activity power first, then the power entity',()=>{
 const hass={states:{'switch.p':st('off'),'sensor.a':st('none',{power:'STANDBY'}),'sensor.b':st('idle',{power:'AWAKE'})}};
 assert.equal(consoleState(hass,'switch.p','sensor.a'),'rest');
 assert.equal(consoleState(hass,'switch.p','sensor.b'),'awake');
 assert.equal(consoleState(hass,'switch.p',undefined),'off');
 assert.equal(consoleState({states:{'media_player.c':st('playing')}},'media_player.c',undefined),'awake');
});

test('known values and play time',()=>{
 assert.equal(known({states:{'s.a':st('unknown')}},'s.a'),false);assert.equal(known({states:{'s.a':st('3')}},'s.a'),true);assert.equal(known({states:{}},undefined),false);
 assert.deepEqual(playTime(0.5),{n:'30',unit:'min'});assert.deepEqual(playTime(7.25),{n:'7.3',unit:'h'});assert.deepEqual(playTime(NaN),{n:'0',unit:'min'});
});

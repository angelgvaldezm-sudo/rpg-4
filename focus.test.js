import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../focus.js';
test('countdown uses wall time after backgrounding',()=>{const x={started:1000,elapsed:0,paused:false,goal:60};assert.equal(F.timerState(x,25,1801000).text,'30:00');assert.equal(F.timerState(x,25,3601000).complete,true);assert.equal(F.timerState(x,25,3701000).progress,1)});
test('pause and resume preserve accumulated time',()=>{let t={started:1000,elapsed:0,paused:false,goal:25};t=F.togglePause(t,61000);assert.equal(F.elapsedSeconds(t,999999),60);t=F.togglePause(t,1000000);assert.equal(F.elapsedSeconds(t,1030000),90)});
test('existing in-progress timer upgrades without losing elapsed time',()=>{const a=F.normalizeTimer({started:1000,elapsed:12000,paused:true,habit:'h1',goal:45},()=> 'session');assert.equal(a.activity,'habit:h1');assert.equal(a.sessionId,'session');assert.equal(F.elapsedSeconds(a,90000),12);assert.equal(F.normalizeTimer(a,()=> 'other').sessionId,'session')});

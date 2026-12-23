import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../core.js';
const h={id:'test',type:'habit',name:'Practice',unit:'minutes',target:50,minimum:20,difficulty:'medium',frequency:'daily',capacityTargets:{rest:0,low:15,normal:40,high:75}};
test('capacity is date-specific and backwards compatible',()=>{
 const old={...h};delete old.capacityTargets;assert.equal(C.goalForCapacity(old,'rest'),0);assert.equal(C.goalForCapacity(old,'low'),20);assert.equal(C.goalForCapacity(old,'high'),50);
 const d=C.today(),y=C.shift(d,-1),p={energy:'high',energyByDate:{[y]:'low'}};
 assert.equal(C.energyForDate(p,d),'normal');assert.equal(C.habitGoal(h,p,y),15);assert.equal(C.goalForCapacity(h,'high'),75);
});
test('rest does not count towards score or consume a streak',()=>{
 const d=C.today(),y=C.shift(d,-1),prev=C.shift(d,-2);
 const items={profile:{energyByDate:{[y]:'rest',[d]:'rest'}},test:h};
 const event=C.adaptiveEvent(h,prev,40,'normal');items[event.id]=event;
 assert.equal(C.dailyScore(C.dailyHabits(items,d)).total,0);assert.equal(C.dailyScore(C.dailyHabits(items,d)).percent,null);assert.equal(C.streak(items,h).value,1);
 assert.throws(()=>C.adaptiveEvent(h,d,10,'rest'),/opcional/);
});
test('saved goals persist, partial completion and upgrades use same stable id',()=>{
 const d=C.today(),p={energyByDate:{[d]:'high'}};
 let partial=C.adaptiveEvent(h,d,8,'low');assert.equal(partial.goalAtLog,15);assert.equal(C.isHabitComplete(partial),false);
 const items={profile:p,test:h,[partial.id]:partial};assert.equal(C.dailyScore(C.dailyHabits(items,d)).percent,0);assert.equal(C.dailyHabits(items,d)[0].goal,15);
 const full=C.adaptiveEvent(h,d,15,'low',{},partial.goalAtLog);assert.equal(full.id,partial.id);items[full.id]=full;assert.equal(C.dailyScore(C.dailyHabits(items,d)).percent,100);assert.equal(C.stats(items).xp,25);assert.equal(C.dailyHabits(items,d)[0].goal,15);
});
test('XP history includes linked boss rewards exactly once and ends at current XP',()=>{
 const d=C.today(),y=C.shift(d,-1),one=C.adaptiveEvent(h,y,40,'normal'),two=C.adaptiveEvent(h,d,40,'normal'),boss=C.item('boss',{id:'boss1',links:[h.id],mode:'count',target:2,start:y,end:d,xp:250,coins:100});
 const items={test:h,[one.id]:one,[two.id]:two,boss1:boss};const points=C.xpTimeline(items,7,d);
 assert.equal(points.at(-2).xp,25);assert.equal(points.at(-1).xp,300);assert.equal(points.at(-1).xp,C.stats(items).xp);
});

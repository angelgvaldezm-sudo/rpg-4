import test from 'node:test';import assert from 'node:assert/strict';import {showAlert,requestAlerts,alertState} from '../alerts.js';
test('notification preference handles unsupported, granted, and denied states',async()=>{
 const old=Object.getOwnPropertyDescriptor(globalThis,'navigator'),notification=Object.getOwnPropertyDescriptor(globalThis,'Notification');
 let delivered;try{
  Object.defineProperty(globalThis,'Notification',{configurable:true,value:{permission:'default',requestPermission:async()=>{Notification.permission='granted';return 'granted'}}});
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{serviceWorker:{getRegistration:async()=>({active:true,showNotification:async(title,opts)=>{delivered={title,opts}}})}}});
  assert.equal(alertState(),'default');assert.equal(await showAlert('A','B'),false);assert.equal(await requestAlerts(),'granted');assert.equal(await showAlert('A','B','tag'),true);assert.equal(delivered.opts.tag,'tag');Notification.permission='denied';assert.equal(await requestAlerts(),'denied');assert.equal(await showAlert('A','B'),false);
 }finally{if(old)Object.defineProperty(globalThis,'navigator',old);else delete globalThis.navigator;if(notification)Object.defineProperty(globalThis,'Notification',notification);else delete globalThis.Notification}
});

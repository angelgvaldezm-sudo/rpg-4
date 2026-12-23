import test from 'node:test';import assert from 'node:assert/strict';import * as C from '../core.js';
// DOM mínimo: verifica que las pantallas se generan sin excepciones.
// No reemplaza las pruebas de interacción/estilos en un navegador.
test('render local screens with populated model',async()=>{
 const data=C.initialize('Prueba',['fitness','music']);
 for(const r of [C.item('skill',{name:'Piano',mastery:1,criterion:'Demostración',areaId:'area_music'}),C.item('project',{name:'Canción',status:'active',steps:[{name:'Armonía',done:false}],areaId:'area_music'}),C.item('workout',{name:'Rutina',weekly:3,exercises:['Press banca']}),C.item('quest',{name:'Prueba',description:'Actividad',status:'accepted',start:C.today(),end:C.today(),xp:100,coins:40}),C.item('enemy',{name:'Distracción',description:'Pausa'}),C.item('season',{name:'Temporada',status:'active',start:C.today(),end:C.shift(C.today(),30)}),C.item('finance',{name:'Ahorro',target:1000}),C.item('knowledge',{name:'Acordes',stage:'Estudiado'}),C.item('journal',{name:'Diario',date:C.today(),description:'Nota'})])data[r.id]=r;
 const storage={'LR2_ITEMS_guest':JSON.stringify(data)};globalThis.localStorage={getItem:k=>storage[k]||null,setItem:(k,v)=>{storage[k]=v}};
 const root={innerHTML:''},form={onsubmit:null,querySelector(){return null}},dialog={open:false,innerHTML:'',showModal(){this.open=true},close(){this.open=false},querySelector(){return form}},listeners={};
 globalThis.window={LIFE_RPG_CONFIG:{cloudEnabled:false},addEventListener(){}};
 globalThis.document={querySelector(s){if(s==='#app')return root;if(s==='#dialog')return dialog;if(s==='#importFile')return{addEventListener(){}};return null},body:{classList:{toggle(){}}},addEventListener(type,fn){listeners[type]=fn}};
 globalThis.location={protocol:'https:'};const interval=globalThis.setInterval,originalForm=globalThis.FormData;globalThis.setInterval=()=>0;
 const click=async(act,id='')=>listeners.click({target:{closest:()=>({dataset:{act,id},type:'button'})},preventDefault(){}});
 try{await import('../app.js');assert.match(root.innerHTML,/Nivel 1/);assert.match(root.innerHTML,/focusRing/);assert(root.innerHTML.indexOf('Nivel 1')<root.innerHTML.indexOf('focusRing'));assert.match(root.innerHTML,/Capacidad de hoy/);assert.match(root.innerHTML,/habit-square/);assert.match(root.innerHTML,/Enemigos de hoy/);assert.match(root.innerHTML,/60:00/);
 await click('energy','rest');assert.match(root.innerHTML,/Descanso sin penalización/);assert.match(root.innerHTML,/0 de 0 objetivos/);await click('energy','normal');assert.match(root.innerHTML,/0 de 1 objetivos/);await click('toggle-theme');assert.equal(JSON.parse(storage.LR2_ITEMS_guest).profile.theme,'light');await click('toggle-theme');assert.equal(JSON.parse(storage.LR2_ITEMS_guest).profile.theme,'dark');
 await click('tutorial');assert.match(dialog.innerHTML,/Concéntrate/);await click('tutorial-next');assert.match(dialog.innerHTML,/Gana experiencia/);await click('tutorial-next');assert.match(dialog.innerHTML,/Juega a tu manera/);await click('tutorial-next');assert.equal(dialog.open,false);
 await click('gym-focus');await click('focus-duration','25');assert.match(root.innerHTML,/25:00/);await click('focus-begin');assert.match(root.innerHTML,/Finalizar/);await click('timer-pause');assert.match(root.innerHTML,/Continuar/);await click('timer-pause');assert.match(root.innerHTML,/Pausar/);await click('timer-end');assert.match(dialog.innerHTML,/Guardar sesión/);
 globalThis.FormData=class{get(k){return k==='minutes'?'25':k==='note'?'Prueba':null}};
 await form.onsubmit({preventDefault(){}});assert.equal(dialog.open,false);const stored=JSON.parse(storage.LR2_ITEMS_guest),events=C.history(stored);assert.equal(events.length,1);assert.equal(events[0].focusMinutes,25);assert.equal(events[0].gymSession,true);assert.match(root.innerHTML,/100%/);
 await click('new','habit');assert.match(dialog.innerHTML,/Objetivo según tu capacidad/);await click('close');
 for(const [tab,expected] of [['boss','Jefe'],['skills','Piano'],['projects','Canción'],['gym','Press banca'],['groups','Conecta Firebase'],['history','Experiencia acumulada'],['profile','Mis habilidades'],['archive','Archivo']]){await click('nav',tab);assert(root.innerHTML.includes(expected),'Vista '+tab);}}

 finally{globalThis.setInterval=interval;globalThis.FormData=originalForm}
});

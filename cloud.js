import {id, item, groupEventId, today, validDate, safeText} from './core.js';
const ROOT='lr2_users', GROUP='lr2_groups', INVITES='lr2_invites';
export async function connectCloud(config,onAuth,onError){
 const base='https://www.gstatic.com/firebasejs/11.6.1/';
 const [A,U,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const app=A.initializeApp(config.firebaseConfig), auth=U.getAuth(app), db=F.getFirestore(app);
 let current=null;const user=()=>{if(!current)throw Error('Inicia sesión primero.');return current.uid};
 const userItem=(uid,key)=>F.doc(db,ROOT,uid,'items',key);
 const groupDoc=g=>F.doc(db,GROUP,g);
 const memberDoc=(g,uid)=>F.doc(db,GROUP,g,'members',uid);
 const groupItem=(g,col,key)=>F.doc(db,GROUP,g,col,key);
 const inviteDoc=code=>F.doc(db,INVITES,code);
 const asData=snap=>snap.exists()?{...snap.data(),id:snap.id}:null;
 const change=async(fn)=>{try{return await fn()}catch(e){throw Error(e.message||'No se pudo completar la operación.')}};
 const api={
  get current(){return current}, async login(email,password){return change(()=>U.signInWithEmailAndPassword(auth,email,password))},
  async signup(email,password){return change(()=>U.createUserWithEmailAndPassword(auth,email,password))},
  async google(){return change(()=>U.signInWithPopup(auth,new U.GoogleAuthProvider()))},
  async reset(email){return change(()=>U.sendPasswordResetEmail(auth,email))},
  async logout(){await U.signOut(auth)},
  async token(){return current?current.getIdToken():''},
  async isPlatformAdmin(){return current?!!(await current.getIdTokenResult()).claims.lifeRpgAdmin:false},
  watchItems(cb){const uid=user();return F.onSnapshot(F.collection(db,ROOT,uid,'items'),s=>cb(Object.fromEntries(s.docs.map(d=>[d.id,{...d.data(),id:d.id}]))),onError)},
  async saveItem(record){const uid=user();if(JSON.stringify(record).length>750000)throw Error('El registro supera el tamaño máximo.');return F.setDoc(userItem(uid,record.id),record)},
  async getGroup(g){return asData(await F.getDoc(groupDoc(g)))},
  watchGroup(g,cb){let state={group:null,members:[],activities:[],attendances:[],comments:[],reactions:[]},closed=false;const update=(k,v)=>{if(closed)return;state={...state,[k]:v};cb(state)};
   const unsubs=[F.onSnapshot(groupDoc(g),s=>update('group',asData(s)),onError)];
   for(const col of ['members','activities','attendances','comments','reactions'])unsubs.push(F.onSnapshot(F.collection(db,GROUP,g,col),s=>update(col,s.docs.map(d=>({...d.data(),id:d.id}))),onError));
   return()=>{closed=true;unsubs.forEach(fn=>fn())};
  },
  async createGroup(data,profile){
   const uid=user(),gid=id(),code=makeCode(),now=Date.now();
   const g={id:gid,name:safeText(data.name,100),description:safeText(data.description,500),emoji:safeText(data.emoji,12)||'⚔️',owner:uid,inviteCode:code,archived:false,deleted:false,ranking:true,gallery:true,proofRequired:false,cooperation:true,banned:{},boss:{id:id(),name:'Titán de la constancia',target:20,start:today(),end:'',activityIds:[]},created:now};
   const a={id:id(),name:'Ir al gimnasio',emoji:'🏋️',category:'Fitness',frequency:3,archived:false,created:now};
   await F.runTransaction(db,async tx=>{const inv=await tx.get(inviteDoc(code));if(inv.exists())throw Error('Código repetido. Vuelve a intentar.');tx.set(groupDoc(gid),g);tx.set(memberDoc(gid,uid),{uid,name:safeText(profile.name,80)||'Aventurero',emoji:safeText(profile.emoji,12)||'🎯',role:'owner',inviteCode:code,joined:now});tx.set(inviteDoc(code),{groupId:gid,active:true,created:now});tx.set(groupItem(gid,'activities',a.id),a);tx.set(userItem(uid,'group_'+gid),item('groupRef',{id:'group_'+gid,groupId:gid,name:g.name}));});return gid;
  },
  async joinGroup(code,profile){
   code=code.toUpperCase().trim();if(!/^[A-Z2-9]{8}$/.test(code))throw Error('Introduce un código de 8 caracteres.');
   const uid=user(),snap=await F.getDoc(inviteDoc(code));if(!snap.exists()||!snap.data().active)throw Error('Código inválido o revocado.');
   const gid=snap.data().groupId,now=Date.now();const member=await F.getDoc(memberDoc(gid,uid)).catch(()=>null);
   const batch=F.writeBatch(db);if(!member?.exists())batch.set(memberDoc(gid,uid),{uid,name:safeText(profile.name,80)||'Aventurero',emoji:safeText(profile.emoji,12)||'🎯',role:'member',inviteCode:code,joined:now});
   batch.set(userItem(uid,'group_'+gid),item('groupRef',{id:'group_'+gid,groupId:gid,name:'Grupo '+code}));await batch.commit();return gid;
  },
  async saveGroup(gid,patch){return F.updateDoc(groupDoc(gid),patch)},
  async rotateInvite(gid,old){
   const code=makeCode();await F.runTransaction(db,async tx=>{const newSnap=await tx.get(inviteDoc(code));if(newSnap.exists())throw Error('Vuelve a intentar.');tx.update(groupDoc(gid),{inviteCode:code});tx.set(inviteDoc(code),{groupId:gid,active:true,created:Date.now()});tx.update(inviteDoc(old),{active:false});});return code;
  },
  async saveActivity(gid,activity){return F.setDoc(groupItem(gid,'activities',activity.id),activity)},
  async removeActivity(gid,a){return F.updateDoc(groupItem(gid,'activities',a),{archived:true})},
  async memberRole(gid,uid,role){return F.updateDoc(memberDoc(gid,uid),{role})},
  async kick(gid,uid,name='Expulsado'){const batch=F.writeBatch(db);batch.update(groupDoc(gid),new F.FieldPath('banned',uid),safeText(name,80));batch.delete(memberDoc(gid,uid));return batch.commit()},
  async unban(gid,uid){return F.updateDoc(groupDoc(gid),new F.FieldPath('banned',uid),F.deleteField())},
  async leave(gid){const uid=user(),batch=F.writeBatch(db);batch.delete(memberDoc(gid,uid));batch.delete(userItem(uid,'group_'+gid));return batch.commit()},
  async transfer(gid,newUid){const uid=user();const batch=F.writeBatch(db);batch.update(groupDoc(gid),{owner:newUid});batch.update(memberDoc(gid,uid),{role:'admin'});batch.update(memberDoc(gid,newUid),{role:'owner'});return batch.commit()},
  async attendance(gid,activity,date,note,image,profile){
   const uid=user();if(!validDate(date)||date>today())throw Error('No puedes registrar una fecha futura.');const key=activity.id+'_'+uid+'_'+date,ref=groupItem(gid,'attendances',key);
   await F.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(snap.exists()&&!snap.data().voided)throw Error('La asistencia ya fue registrada.');if(snap.exists()){tx.update(ref,{voided:false,note:safeText(note,1000),image:image||''});return;}tx.set(ref,{id:key,uid,activityId:activity.id,activityName:safeText(activity.name,120),name:safeText(profile.name,80),date,note:safeText(note,1000),image:image||'',voided:false,created:Date.now()})});return groupEventId(gid,activity.id,date);
  },
  async undoAttendance(gid,a){return F.updateDoc(groupItem(gid,'attendances',a.id),{voided:true})},
  async editProof(gid,a,note,image){return F.updateDoc(groupItem(gid,'attendances',a.id),{note:safeText(note,1000),image:image||''})},
  async react(gid,attendanceId,emoji){const uid=user(),key=attendanceId+'_'+uid+'_'+emoji.codePointAt(0),ref=groupItem(gid,'reactions',key);await F.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(snap.exists())tx.delete(ref);else tx.set(ref,{uid,attendanceId,emoji,created:Date.now()})})},
  async comment(gid,attendanceId,text,profile){let key=id();return F.setDoc(groupItem(gid,'comments',key),{uid:user(),attendanceId,text:safeText(text,300),name:safeText(profile.name,80),created:Date.now()})},
  async deleteComment(gid,commentId){return F.deleteDoc(groupItem(gid,'comments',commentId))},
 };
 U.onAuthStateChanged(auth,u=>{current=u;onAuth(u,api)},onError);return api;
}
function makeCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(8);crypto.getRandomValues(b);return Array.from(b,x=>chars[x%chars.length]).join('')}

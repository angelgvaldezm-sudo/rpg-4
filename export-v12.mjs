// Exportación manual y dirigida: solo ejecuta contra una cuenta que estés autorizado a exportar.
// Uso: GOOGLE_APPLICATION_CREDENTIALS=/ruta/privada.json node export-v12.mjs correo@ejemplo.com /ruta/privada/respaldo-v12.json
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
const [, ,email,output,namespace='life-rpg-github-app']=process.argv;
if(!email||!output||!email.includes('@')){console.error('Uso: node export-v12.mjs correo archivo-privado.json [appId]');process.exit(1)}
initializeApp({credential:applicationDefault()});
const accountId='acc_'+createHash('sha256').update('liferpg_email_v1:'+email.trim().toLowerCase()).digest('hex').slice(0,24);
const db=getFirestore(),root=db.collection('artifacts').doc(namespace).collection('public').doc('data');
const snap=await root.collection('rpg_accounts').doc(accountId).get();
if(!snap.exists)throw Error('Cuenta v12 no encontrada. Confirma el appId y correo o usa la copia local.');
const data=JSON.parse(snap.data().appDataJson||'{}');
const proofSnap=await root.collection('rpg_proofs').where('ownerKey','==',accountId).get();
const gallery=proofSnap.docs.map(d=>{const p=d.data();return {title:p.title,note:p.note,imageUrl:p.imageUrl,timestamp:p.timestamp}});
await writeFile(output,JSON.stringify({legacyVersion:12,data,gallery},null,2),{flag:'wx',mode:0o600});
console.log('Respaldo privado escrito. No contiene passwordHash ni contraseñas. No lo publiques en GitHub.');

// Solo propietario del proyecto, desde un equipo de confianza con credenciales Admin.
// Uso: GOOGLE_APPLICATION_CREDENTIALS=/ruta/privada.json node set-admin.mjs UID true
// Nunca subas el archivo de credenciales ni lo pongas en config.js.
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
initializeApp({credential:applicationDefault()});
const [, ,uid,value]=process.argv;
if(!uid||!['true','false'].includes(value)){console.error('Uso: node set-admin.mjs UID true|false');process.exit(1)}
const auth=getAuth(),user=await auth.getUser(uid);const claims={...user.customClaims,lifeRpgAdmin:value==='true'};await auth.setCustomUserClaims(uid,claims);console.log('Rol actualizado. Cierra sesión e inicia nuevamente.');

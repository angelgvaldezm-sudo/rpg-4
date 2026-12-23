// Opcional. Despliega únicamente si quieres ofrecer Gemini a tus amigos.
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret, defineString } from 'firebase-functions/params';
initializeApp();
const apiKey=defineSecret('GEMINI_API_KEY');
const model=defineString('GEMINI_MODEL',{description:'Identificador exacto de un modelo disponible de Gemini (texto e imágenes).'});
const origin=defineString('LIFE_RPG_ORIGIN',{description:'Origen HTTPS del frontend, por ejemplo https://tuusuario.github.io (sin ruta final).'});
export const lifeRpgGemini=onRequest({secrets:[apiKey],timeoutSeconds:30,maxInstances:3,region:'us-central1'},async(req,res)=>{
 const allowed=origin.value();const requestOrigin=req.get('Origin');
 if(requestOrigin&&requestOrigin===allowed){res.set('Access-Control-Allow-Origin',allowed);res.set('Vary','Origin');}
 if(requestOrigin!==allowed){res.status(403).json({error:{message:'Origen no autorizado'}});return;}
 res.set('Access-Control-Allow-Headers','Authorization, Content-Type');res.set('Access-Control-Allow-Methods','POST, OPTIONS');
 if(req.method==='OPTIONS'){res.status(204).send('');return;}
 if(req.method!=='POST'){res.status(405).json({error:{message:'Método no permitido'}});return;}
 try{
  const jwt=req.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];if(!jwt){res.status(401).json({error:{message:'Sesión requerida'}});return;}
  let user;try{user=await getAuth().verifyIdToken(jwt,true)}catch{res.status(401).json({error:{message:'Sesión inválida'}});return;}
  const payload=req.body?.payload;
  const parts=payload?.contents?.[0]?.parts;
  if(!Array.isArray(parts)||parts.length<1||parts.length>2){res.status(400).json({error:{message:'Solicitud inválida'}});return}
  const text=parts[0]?.text;
  if(typeof text!=='string'||text.length>20000){res.status(400).json({error:{message:'Texto inválido'}});return;}
  const clean=[{text}];
  if(parts.length===2){
   const i=parts[1]?.inlineData;
   if(!i||!['image/jpeg','image/png','image/webp'].includes(i.mimeType)||typeof i.data!=='string'||i.data.length>500000||!/^[A-Za-z0-9+/=]+$/.test(i.data)){res.status(400).json({error:{message:'Imagen inválida'}});return;}
   clean.push({inlineData:{mimeType:i.mimeType,data:i.data}});
  }
  const db=getFirestore(),day=new Date().toISOString().slice(0,10),ref=db.doc('lr2_ai_limits/'+user.uid+'_'+day);
  const permitted=await db.runTransaction(async t=>{const s=await t.get(ref),n=s.data()?.count||0;if(n>=25)return false;t.set(ref,{uid:user.uid,day,count:n+1});return true;});
  if(!permitted){res.status(429).json({error:{message:'Límite diario alcanzado'}});return;}
  const name=model.value().trim();
  if(!/^[a-zA-Z0-9._-]{1,100}$/.test(name)){res.status(500).json({error:{message:'Modelo mal configurado'}});return;}
  const result=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(name)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':apiKey.value()},body:JSON.stringify({contents:[{role:'user',parts:clean}],generationConfig:{responseMimeType:'application/json',maxOutputTokens:1500}}),signal:AbortSignal.timeout(20000)});
  if(!result.ok){res.status(502).json({error:{message:'El proveedor de IA no respondió correctamente'}});return;}
  const body=await result.json();res.json(body);
 }catch(e){console.error('AI_PROXY_FAILURE',e?.name);res.status(500).json({error:{message:'No se pudo completar la solicitud'}});}
});

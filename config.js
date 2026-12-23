/* Activa la nube SOLO después de publicar las reglas nuevas y habilitar Authentication.
   La configuración pública de Firebase proviene de tu versión anterior. */
window.LIFE_RPG_CONFIG = {
  cloudEnabled: false,
  firebaseConfig: {
  apiKey: "AIzaSyCWIskvfPXwVdbYf7TxG_6-MDsn9GOOzCA",
  authDomain: "life-rpg-b5e0c.firebaseapp.com",
  projectId: "life-rpg-b5e0c",
  storageBucket: "life-rpg-b5e0c.firebasestorage.app",
  messagingSenderId: "295964953244",
  appId: "1:295964953244:web:f39c422efce76eeb4a7b59",
  measurementId: "G-TSMGCGHYL3"
},
  geminiProxyUrl: "", // HTTPS de tu proxy autenticado; opcional
  allowLocalGeminiKey: false // solo para prototipo personal, nunca para una app compartida
};

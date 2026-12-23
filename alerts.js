// No backend required for foreground / resumed-page notifications.
// Web Push while closed requires a server that schedules and sends pushes.
export function supportsNotifications(){return typeof Notification!=='undefined'&&typeof navigator!=='undefined'&&'serviceWorker' in navigator&&globalThis.isSecureContext!==false}
export async function showAlert(title,body,tag='life-rpg'){
 if(!supportsNotifications()||Notification.permission!=='granted')return false;
 try{const registration=await navigator.serviceWorker.getRegistration();if(!registration?.active)return false;await registration.showNotification(title,{body,tag,icon:'./icon.svg'});return true}catch{return false}
}
export async function requestAlerts(){
 if(!supportsNotifications())return 'unsupported';
 if(Notification.permission==='denied')return 'denied';
 try{return await Notification.requestPermission()}catch{return 'unsupported'}
}
export function alertState(){return supportsNotifications()?Notification.permission:'unsupported'}

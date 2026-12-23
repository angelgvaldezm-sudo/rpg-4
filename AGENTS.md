# Life RPG — instrucciones para desarrollo futuro
- Mantener identidad visual naranja/oscura y diseño mobile-first; todos los módulos deben poder funcionar para personas con intereses distintos.
- No quitar gimnasio, modo local o multijugador sin autorización del propietario.
- No introducir recompensas duplicadas: una actividad personal tiene un identificador estable, los jefes y estadísticas se derivan de registros, los valores se validan.
- No almacenar contraseñas, claves Gemini ni cuentas de servicio en código público. El backend opcional valida token y límites. Mantener privacidad por UID y pertenencia, y probar todas las reglas Firestore.
- Mantener compatibilidad de importación v12 y v2, no destruir datos al actualizar. Preservar los IDs y versiones; documentar migraciones.
- Antes de modificar economía, privacidad, roles o borrado, revisar core.js y firestore.rules, ejecutar npm test y pruebas con dos usuarios.
- No convertir descanso ni comida en obligación/castigo. El HP es simbólico y opcional. No diagnosticar salud o tratar datos de bienestar como un ranking de valor personal.
- Mantener la publicación estática (sin build). Incrementar CACHE en sw.js cuando cambien recursos.
- Documentar funciones pendientes y problemas comprobados. No afirmar que un despliegue o prueba ocurrió sin ejecutarlo.

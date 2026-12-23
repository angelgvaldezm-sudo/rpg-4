# Life RPG 2.2 — Adaptive

Actualización sobre la edición Focus 2.1. Interfaz mobile-first original, inspirada en tarjetas redondeadas, score destacado y tipografía de sistema. Mantiene los mismos identificadores, almacenamiento y rutas para la versión 2.x.

## Qué cambia

- Inicio: score de objetivos, nivel/XP, capacidad diaria (recuperación, mínima, normal y alta), timer circular, hábitos en tarjetas cuadradas y enemigos con HP simbólico.
- Configura cuatro metas por hábito. Las unidades pueden ser minutos, páginas, repeticiones, unidades o confirmación (0/1). No se imponen cantidades; migran los objetivos anteriores: recuperación 0, mínima = antiguo mínimo, normal y alta = antiguo objetivo. Edita cada una. Un 0 equivale a descanso opcional; no cuenta en el score. La capacidad se guarda por fecha y las metas registradas quedan congeladas en el evento.
- Una meta alcanzada recibe los XP de la dificultad elegida; un registro parcial obtiene la recompensa parcial existente y no cuenta en el score hasta completar el objetivo. Actualizar un parcial modifica el mismo evento, no crea otro. Un timer guarda la meta vigente al inicio. La racha diaria omite descansos programados; el objetivo semanal sigue siendo el número de sesiones semanales elegido.
- Seis pestañas: Hoy, Gym, Jefe, Proyectos, Grupo y Perfil. Jefe tiene vida y contribuciones; proyectos separados en activos, sala de espera, terminados e ideas. Conviertes una idea en proyecto en espera sin añadir otro compromiso activo.
- Perfil: barras de XP por área, XP de hoy, habilidades específicas y pantalla de historial con XP acumulada de 7 o 30 días (incluye premios de jefes en la fecha en que se alcanzaron).
- Cambia el tema claro/oscuro desde el icono de sol/luna de la cabecera o Perfil → Apariencia. Se usan fuentes del teléfono/sistema; no una tipografía propietaria extraída de la referencia.
- Notificaciones opcionales: icono de campana, prueba de permiso, aviso del timer y recordatorio diario configurable. En la app abierta o reanudada, se usa la API de notificaciones del service worker si está disponible y autorizada. No hay servidor Web Push: no se promete un aviso puntual estando la app cerrada o suspendida. En iPhone añade la web a Inicio, ábrela desde el icono y concede permiso; prueba antes de confiar en el recordatorio.
- Menos opciones: la IA, temporadas, misiones separadas, biblioteca, finanzas, diario, planificación de comidas y accesos repetidos salen de la navegación normal. Los registros antiguos no se borran; se conservan en los respaldos y en Perfil → Datos y respaldo → Papelera y archivo cuando corresponda. Las misiones existentes pueden seguir vinculadas a jefes; no se ofrecen nuevas misiones en esta edición. La tienda, tutorial, gimnasio y administración de grupos se conservan.
- Sin cambios en reglas Firestore, cloud.js ni config.js. El formato de respaldo mantiene version: 2. Antes de actualizar conserva tus datos y configuración.

## Antes de comenzar (MUY IMPORTANTE)

Esta actualización pertenece a la implementación estática modular de Life RPG 2.x, basada originalmente en la versión 12. No publiqué nada en tu repositorio ni cambié Firebase. Te recomiendo probarla en otro repositorio o rama y otro proyecto Firebase antes de reemplazar la app en producción.

Incluye el identificador público de configuración Firebase de tu archivo anterior, pero la nube está **desactivada por defecto**. Los datos y reglas de v2 usan rutas nuevas: `lr2_users`, `lr2_groups`, `lr2_invites`. No son compatibles con las cuentas manuales v12. No se han ejecutado operaciones con tu base de datos.

Consulta **GUÍA_DE_PUBLICACIÓN.md** antes de habilitar la nube, para no perder acceso a los datos anteriores.

## Prueba sin Firebase ni IA

Publica los archivos en GitHub Pages (ver guía) o, si tienes Python:
```sh
python -m http.server 8000
```
Abre http://localhost:8000 en un navegador en la carpeta del proyecto. No abras el archivo HTML por doble clic: los módulos ES necesitan un servidor HTTP(S). No necesitas npm ni compilar para la interfaz estática.

## Archivos

- `index.html`: punto de entrada.
- `styles.css`: diseño responsivo y tema oscuro.
- `app.js`: pantallas y acciones, formularios, almacenamiento, IA y grupos.
- `alerts.js`: permiso y avisos locales del navegador.
- `focus.js`: reloj, pausa y migración de sesiones en curso.
- `core.js`: fechas, motor XP/monedas/HP, eventos deterministas, rachas, jefes, migración.
- `cloud.js`: integración Firebase Authentication y Firestore.
- `config.js`: configuración pública y flags.
- `firestore.rules`: reglas de acceso específicas de v2 (simular antes de aplicar).
- `manifest.webmanifest`, `sw.js`, `icon.svg`: PWA básica.
- `functions/`: backend opcional de Gemini y scripts administrativos.
- `tests/`: pruebas del motor y generación de pantallas.
- `GUÍA_DE_PUBLICACIÓN.md`: instalación paso a paso.
- `ESTADO_Y_PRUEBAS.md`: alcance, limitaciones, checklist de validación.
- `AGENTS.md`: reglas para continuar el desarrollo.

## Progreso y privacidad

Cada registro vive en un documento separado. Las actividades personales son autorregistros, no evidencia infalible. Una foto es opcional salvo configuración. La IA orienta; no otorga XP arbitrario. Las monedas son virtuales. No utilices este juego para limitar comida, sueño, atención médica o descanso. Los datos personales solo son legibles por su titular según las reglas propuestas; los administradores de grupo pueden moderar los contenidos compartidos.

## Pruebas

```sh
npm test
```
Las pruebas no requieren dependencias extra. Prueba el flujo en el navegador y ejecuta el simulador de reglas de Firebase antes de publicar la nube para amigos.

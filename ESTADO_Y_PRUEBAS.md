# Estado de Life RPG 2.2 Adaptive

## Validación de esta entrega

- 16 pruebas automatizadas de Node aprobadas: las pruebas existentes del motor, rachas, migración, grupos, temporizador y render, más nuevas pruebas de metas adaptables, descansos sin penalización en score/racha, metas congeladas, registros parciales sin XP duplicada, curva histórica y simulación de permiso/avisos del navegador. El flujo simulado prueba también el selector de capacidad, tema, proyectos y perfil.
- Se comprobó la sintaxis de todos los módulos JS principales.
- cloud.js, rules y config.js permanecen iguales. El cambio en core.js añade capacidad y gráficos; no modifica las rutas ni los roles de nube.
- Chromium no tiene binario ejecutable en el entorno; no hubo validación visual real en móvil ni escritorio ni de permisos de notificaciones en un iPhone real. Tampoco se probó contra Firebase ni se publicó en GitHub. Verifica con dos cuentas antes de compartir.
- Los avisos se disparan en la app abierta o reanudada (timer/recordatorio); no se añadió un backend Web Push. Las metas se registran por fecha y los registros guardados conservan la meta elegida. Los días sin registro usan la configuración actual; no se reconstruye una configuración histórica inexistente.
- El cálculo histórico del XP usa los registros actuales: si eliminas un registro, también se corrige retroactivamente la curva y los premios asociados. Los premios históricos de v12 importados aparecen en la fecha de importación porque la procedencia solo da un saldo consolidado.
- Los módulos antiguos ocultos se mantienen como datos; no se borran automáticamente. Esta actualización simplifica la experiencia, no reduce a la fuerza el archivo de respaldo.
- La recuperación en 0 no penaliza score ni racha diaria. Las metas semanales siguen siendo las elegidas por semana. HP es puramente simbólico y no se descuenta por descansar ni por omitir un hábito.

## Funcionalidades conservadas de 2.0

## Incluido en esta entrega
- Onboarding personalizable; categorías, clases, áreas, iconos y módulos configurables.
- Hábitos con frecuencia diaria, semanal y días específicos, objetivos mínimos, cantidades, prioridades, notas y evidencia opcional/requerida.
- Motor de XP y monedas, curva original, HP simbólico opcional, recompensas, logros, inventario de canjes; rachas por frecuencia, fechas locales, deshacer, archivo y eliminación recuperable.
- Campañas/temporadas, misiones con fechas y aceptación previa, jefes vinculados a acciones/días/minutos/proyectos, enemigos con reflexiones, estado de capacidad y recuperación.
- Árbol de habilidades con dependencia y prueba de dominio, proyectos con etapas, límite de proyectos activos y bandeja de ideas, portafolio con enlaces y notas.
- Gimnasio completo básico: rutinas editables, series/repeticiones/cargas/duración, historial y marcas registradas (autorregistro); planificación de comidas, diario, biblioteca, ahorros.
- Temporizador, revisión semanal, calendario de actividades, estadísticas y galería personal.
- Firebase Email/Password y Google opcional; modo invitado/local independiente.
- Grupos: roles, gestión de nombre/descripción/emojis, invitación revocable, múltiples actividades, pase de lista, jefes y propuesta de meta, ranking por semana, constancia, total o racha, comentarios y reacciones, editar/eliminar fotos y notas, archivar, expulsar/bloquear, desbloquear, salir, transferir propiedad.
- Game Master con respaldo local, modalidad consejo/misión/habilidad/jefe/lección, importación simple de planes, confirmación manual; Gemini opcional mediante proxy autenticado; foto con evaluación orientativa bajo consentimiento; voz nativa.
- PWA básica, exportación/importación JSON, conversión de estado v12 local, scripts de respaldo y rol general, pruebas y reglas iniciales.

## Limitaciones que debes conocer
- El servidor de GitHub Pages no aloja Firebase Functions. Despliega el backend opcional por separado. La nube y el proxy están desactivados hasta que los configures.
- No hemos publicado ni probado contra tu Firebase real. Las reglas propuestas requieren verificar permisos y concurrencia con el simulador/emulador y dos cuentas antes de compartir.
- No se migran automáticamente credenciales v12, grupos ni fotos exclusivamente en nube. Se incluye un script de exportación dirigida de datos personales. Los grupos se recrean con la nueva estructura y deben invitar de nuevo a sus miembros.
- El módulo de grupos usa registros de asistencia deterministas y calcula el jefe desde estos eventos. No pretende ser un sistema antitrampas competitivo de nivel servidor: una persona puede mentir sobre lo que hizo, y el cliente administra su XP virtual. Administrar o deshacer una asistencia ajena no revoca automáticamente el XP privado que ese miembro haya guardado. No hay moderación global de perfiles/diarios privados.
- Se sincronizan registros personales independientes (no todo el estado a la vez). Las ediciones simultáneas del mismo registro pueden conservar la última escritura; las compras personales simultáneas desde varios dispositivos pueden producir saldo negativo. La aplicación no maneja dinero real. El archivo local guarda una cola pendiente; si la nube no arranca sin conexión desde cero, se mantiene el modo invitado. No se promete sincronización offline de grupos.
- Las imágenes comprimidas se almacenan en registros individuales con límite de tamaño; no se migraron a Storage. El cache local aún tiene límites de cuota; exporta respaldos y evita miles de imágenes. Las suscripciones están acotadas al grupo seleccionado o al usuario, pero en grupos muy grandes conviene profundizar la paginación y aplicar políticas de retención.
- Eliminar grupos y elementos es recuperación/archivo lógico; para borrar físicamente subcolecciones en Firestore hace falta una tarea administrativa controlada. La clasificación grupal se reinicia por intervalo de fechas y no conserva un salón histórico independiente de cada jefe. Los roles globales son claims, no un panel de acceso universal.
- Plantillas de onboarding son categorías iniciales, no packs compartibles instalables por código. La importación de planes es una lista simple, no una importación completa de cursos externos.
- La revisión de fotos de Gemini no certifica el cumplimiento. La IA local ofrece sugerencias heurísticas. No hay memoria vectorial/chat persistente multi-turno, TTS de Gemini, integración Google Calendar ni notificaciones push en esta entrega. Hay resumen y TTS nativo, calendario interno y propuestas editables.
- No se utilizaron datos reales para pruebas ni se hicieron cambios en GitHub o Firebase. La configuración pública Firebase no debe confundirse con secretos privados.

## Pruebas realizadas
- Sintaxis de los archivos JavaScript con node --check.
- Pruebas unitarias: fecha local y bisiesto, curva de niveles, id de actividad determinista y deshacer, racha discontinua, conversión de balance v12, contribuciones del jefe grupal, validación de respaldo.
- Prueba de generación de las vistas principales y avanzadas con datos de ejemplo y un DOM mínimo en Node. No es una prueba visual ni de navegación interactiva en Chromium: el binario del navegador no estaba disponible en el entorno.
- Comprueba el estado de los tests con npm test.

## Checklist obligatorio antes de sustituir la versión anterior
1. Carga en GitHub Pages en teléfono y escritorio; crea y edita hábitos, proyectos, habilidades, rutinas; completa una actividad, recarga, verifica XP, deshaz y exporta.
2. Prueba una foto y verifica que quede después de recargar; exporta el JSON antes de borrar almacenamiento.
3. Verifica el cambio local de día cerca de medianoche, mañana no registrable.
4. Con Firebase nuevo de prueba, habilita auth, publica reglas solo después de validarlas, crea dos cuentas A y B. A crea grupo, B entra por código. C confirma que no puede leer ni modificar el grupo sin pertenecer.
5. A y B realizan asistencia simultánea; ambos registros deben existir. Comprueba bloqueo de duplicación, permisos de edición, reacciones, deshacer, archivo/restauración, expulsión, código revocado.
6. Comprueba datos personales: A no debe tener lectura/escritura sobre lr2_users/B/items ni fotos privadas. Un miembro no debe asignarse administrador, modificar el propietario ni el registro de otro. El administrador de grupo solo tiene derechos sobre recursos compartidos.
7. Comprueba que migrar v12 no cambia el saldo anterior ni importa contraseñas. Revisa el backup privado original antes de dar de baja la versión anterior.
8. Si activas Gemini, prueba proxy desde dos cuentas, respuesta inválida, ausencia de clave, límites, cancelación y consistencia del respaldo local. No incluyas datos sensibles.
9. Comprueba pérdidas de conexión y recuperación. Revisa pendientes; nunca borres almacenamiento sin respaldo.

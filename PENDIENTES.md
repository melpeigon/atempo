# Pendientes de Atempo

Última revisión: 3 de diciembre de 2026.

Este archivo es una hoja de ruta. Las tareas están ordenadas para terminar primero el funcionamiento principal de la aplicación y dejar las mejoras más grandes para después.

## Siguiente paso

- [x] Aplicar una estética común a Hoy, Calendario, Personas, Compartir, Invitaciones, formularios y guía.
- [x] Rediseñar la ficha de persona para ordenar el perfil y sus próximos planes.
- [ ] Guardar los cambios con un commit, fusionar `codex/rediseno-calendario` con `master` y subirlos para probar la PWA publicada en el móvil.
- [ ] Revisar desde la cuenta propia el desplazamiento de días, el calendario, las fichas, los formularios, Compartir, Invitaciones, el botón «+» y Atrás.
- [ ] Comprobar con dos cuentas los permisos y las vistas de una agenda compartida en el nuevo diseño, cuando sea posible.
- [ ] Si la revisión publicada va bien, crear el tag `v1.7.0` y preparar el aviso de novedades para los testers.

- [x] Crear las tarjetas de las actividades de hoy.
- [x] Ordenar las actividades de hoy por hora.
- [x] Mostrar en cada tarjeta la hora, la actividad, el icono, la persona, su color y el recordatorio.
- [x] Aplicar los estilos iniciales a las tarjetas siguiendo el boceto.
- [x] Abrir una ficha o detalle al pulsar una actividad.

## Formulario de actividades

- [ ] Diseñar las actividades para que puedan ser muy completas sin obligar a rellenar formularios largos: pedir primero solo lo imprescindible y mostrar las opciones avanzadas cuando se necesiten.
- [ ] Explorar una creación rápida por voz, por ejemplo: «Añade fútbol a Leo el martes a las cinco», siempre orientada a reducir carga mental y pasos manuales.

- [x] Abrir y cerrar el formulario emergente.
- [x] Cargar automáticamente las personas en el selector.
- [x] Limitar la fecha para que no permita fechas anteriores a hoy.
- [x] Mostrar los días solamente cuando la recurrencia es semanal.
- [x] Marcar automáticamente el día correspondiente a la fecha de inicio.
- [x] Validar que una actividad semanal tenga al menos un día seleccionado.
- [x] Guardar las actividades en `localStorage`.
- [x] Sustituir los avisos `alert()` del navegador por un mensaje de advertencia dentro del formulario.
- [x] Dar estilo al mensaje de advertencia y hacerlo accesible para lectores de pantalla.
- [x] Mostrar las actividades mensuales de los días 29, 30 o 31 el último día de los meses más cortos.
- [x] Avisar de esta regla al elegir una recurrencia mensual que comienza los días 29, 30 o 31.
- [x] Añadir la recurrencia anual para cumpleaños y otros acontecimientos anuales.
- [x] Impedir guardar actividades si todavía no existe ninguna persona mediante el selector obligatorio vacío.
- [ ] Valorar más adelante un mensaje propio que explique que primero hay que añadir una persona.

## Gestión de actividades

- [x] Abrir una ficha o detalle al pulsar una actividad.
- [x] Editar una actividad existente.
- [x] Eliminar una actividad existente.
- [x] Sustituir la confirmación nativa `confirm()` por una confirmación diseñada dentro de la aplicación.
- [x] Eliminar también las actividades asociadas cuando se elimina una persona.

## Calendario

- [x] Crear `js/calendario.js` y `css/calendario.css` para mantener esta pantalla separada.
- [x] Crear la estructura de la pantalla de calendario.
- [x] Conectar el botón «Ver calendario» y el botón «Volver».
- [x] Mostrar actividades puntuales y recurrentes en sus fechas correspondientes.
- [x] Permitir navegar entre meses.
- [x] Limitar los iconos visibles por día y mostrar un indicador cuando existan más actividades.
- [x] Mostrar la lista completa de un día desde su indicador y abrir sus fichas.
- [x] Permitir seleccionar cualquier número del calendario, tenga o no actividades.
- [x] Destacar visualmente el día seleccionado para que se vea con claridad qué fecha se está consultando.
- [x] Mostrar debajo del calendario la fecha seleccionada y la lista de actividades de ese día.
- [x] Mostrar un estado vacío cariñoso cuando el día seleccionado no tenga actividades.
- [x] Añadir debajo de la lista un botón «Añadir actividad» con la fecha seleccionada ya rellenada.
- [x] Mientras no se haya seleccionado ningún día, mostrar el mensaje: «Toca un día y descubre qué planes os esperan».

## Personas

- [x] Crear personas.
- [x] Mostrar personas en Inicio.
- [x] Abrir la ficha de una persona.
- [x] Editar personas.
- [x] Eliminar personas.
- [x] Mostrar en la ficha de cada persona sus próximas actividades.
- [x] Actualizar las próximas actividades de la ficha al añadir una actividad desde esa persona.

## Diseño adaptable y móvil

- [x] Probar la aplicación instalada en un móvil real.
- [ ] Comprobar el tamaño y la separación de todos los botones en móvil.
- [ ] Revisar los estados `hover`, `active` y `focus` de los botones. En pantallas táctiles el estado importante es principalmente `active`.
- [ ] Comprobar que los botones tengan una zona pulsable cómoda, de aproximadamente 44 píxeles como mínimo.
- [ ] Revisar que los formularios emergentes puedan desplazarse en pantallas de poca altura.
- [ ] Comprobar los selectores nativos de persona, actividad, fecha y hora en Android y iPhone antes de personalizarlos.
- [ ] Verificar que no aparezca desplazamiento horizontal.

## Accesibilidad

- [ ] Revisar el contraste de textos, fondos y botones.
- [ ] Comprobar que toda la aplicación pueda utilizarse con teclado.
- [ ] Revisar los textos alternativos y nombres accesibles.
- [ ] Devolver el foco al botón que abrió un formulario cuando este se cierre.
- [ ] Comprobar que los mensajes de error se anuncien correctamente.

## Ayuda y guía de uso

- [ ] Revisar todos los textos de la aplicación para que sean divertidos, cariñosos, claros y cercanos.
- [ ] Mantener una voz coherente en mensajes vacíos, ayudas, errores, confirmaciones y notificaciones.
- [x] Añadir un botón visible para abrir las instrucciones o guía de la aplicación.
- [x] Explicar en la guía que cada persona tiene asignado un color y que ese color identifica también sus actividades.
- [x] Explicar brevemente cómo crear personas, añadir actividades, elegir la recurrencia y consultar la agenda.
- [ ] Explicar en la guía el control «Compartir este plan con la familia» y quién podrá ver cada actividad cuando esa función esté disponible.
- [x] Explicar que las recurrencias mensuales de los días 29, 30 o 31 pasan al último día de los meses más cortos.
- [x] Explicar la recurrencia anual y el caso especial del 29 de febrero.
- [x] Mostrar la guía como una pantalla propia y desplazable.

## Bienvenida y primeros pasos

- [x] Presentar Atempo a las cuentas nuevas con una bienvenida y pedir el nombre o apodo que quieren usar.
- [x] Guardar ese nombre en el perfil de la cuenta y mostrarlo en el saludo de Inicio y en el resumen diario.
- [x] Permitir que una cuenta existente vuelva a los primeros pasos desde la guía y cambie su nombre sin reiniciar la bienvenida ni modificar sus datos.
- [x] Enlazar los pasos con las pantallas para añadir personas, configurar notificaciones, compartir e incluir un plan.
- [ ] Revisar el flujo completo con una cuenta nueva y otra ya existente antes de publicar la siguiente versión.

## Notificaciones — imprescindibles para la versión 1.0

- [x] Añadir al formulario de actividad un selector «Avisarme»: sin aviso, 1 hora antes o a una hora concreta.
- [x] Mostrar un campo de hora solamente cuando se elija «A una hora concreta».
- [ ] Decidir si una actividad puede tener uno o varios avisos.
- [x] Añadir al formulario de actividad la elección de cuándo recibir la notificación.
- [x] Guardar la configuración del aviso junto con los demás datos de la actividad.
- [x] Mostrar en la ficha de actividad cuándo se recibirá la notificación.
- [x] Permitir modificar o desactivar posteriormente el aviso de una actividad.
- [x] Añadir una configuración general e independiente para recibir un resumen con todas las actividades del día.
- [x] Permitir activar o desactivar el resumen diario y elegir su hora mediante un campo de hora.
- [x] Permitir activar o pausar las notificaciones en cada dispositivo mediante una casilla visible.
- [x] Permitir elegir un modo general: solo avisos individuales, solo resumen diario o resumen más avisos individuales.
- [x] Si se elige «Solo resumen diario», conservar los avisos configurados en las actividades para ignorarlos temporalmente al conectar los envíos.
- [x] Crear un menú general desde el que se pueda acceder a «Notificaciones» y «Guía de uso».
- [x] Solicitar permiso para las notificaciones solamente cuando la persona active su casilla.
- [x] Convertir Atempo en una aplicación web instalable (PWA), con manifiesto e iconos.
- [x] Registrar un `service worker` y comprobar que puede mostrar notificaciones en un móvil.
- [x] Guardar las actividades y las suscripciones a notificaciones en una base de datos.
- [x] Programar desde el servidor el envío de cada aviso, incluso cuando Atempo esté cerrada.
- [x] Probar las notificaciones con la aplicación instalada en un móvil real.
- [ ] Probar en un iPhone real la instalación y las notificaciones programadas cuando esté conectado el servidor de avisos.
- [ ] Explicar en la guía cómo instalar Atempo, activar los avisos y modificar sus permisos.

## Datos y publicación

- [x] Guardar personas y actividades localmente con `localStorage` durante el desarrollo.
- [x] Diseñar los usuarios y la sincronización entre dispositivos necesarios para las notificaciones.
- [x] Configurar una base de datos y autenticación con Supabase.
- [ ] Preparar los datos existentes para poder migrarlos desde `localStorage`.
- [x] Publicar una primera versión de prueba en GitHub Pages.
- [x] Probar la instalación como aplicación web en el móvil.
- [ ] Crear y guardar periódicamente una copia manual de seguridad de la base de datos de Supabase fuera del proyecto.
- [ ] Documentar qué incluye la copia, cómo guardarla de forma segura y cómo restaurarla sin sobrescribir producción por accidente.

## Compartir la agenda entre adultos

- [x] Añadir a las personas un tipo `adulto` o `menor`; usar los iconos existentes como sugerencia inicial.
- [x] Preparar la vinculación de fichas de adultos con cuentas de Atempo.
- [x] Preparar los campos de autoría y visibilidad privada/compartida de actividades.
- [x] Usar los campos de autoría y visibilidad en la interfaz y protegerlos mediante políticas RLS.
- [x] Probar con dos cuentas los permisos de perfiles y actividades compartidas antes de publicar la agenda compartida.
- [x] Mantener visibles las actividades infantiles antiguas de la agenda compartida.
- [x] Conservar las actividades personales privadas de cada adulto y no importar ni fusionar fichas infantiles al aceptar una invitación.
- [x] Permitir editar perfiles autorizados y confirmar antes de borrar una ficha con actividades asociadas.
- [x] Crear, aceptar y revocar invitaciones de un solo uso, con caducidad y validación del correo.
- [x] Permitir que la propietaria deje de compartir la agenda con un adulto desde la página de invitaciones, sin borrar su cuenta ni sus otras agendas.
- [x] Al retirar a un adulto, preguntar si quiere conservar (transfiriendo la autoría) o eliminar los planes compartidos de menores creados por quien se marcha; mantener intactos los privados y perfiles.
- [x] Al salir, permitir al adulto invitado copiar a su agenda propia los perfiles infantiles compartidos y sus planes visibles; mantener los originales en la agenda compartida.
- [ ] Si quien comparte la agenda retira al otro adulto, avisarle dentro de Atempo de que ha dejado de tener acceso y preguntarle si quiere conservar en su agenda propia copias de los perfiles compartidos y sus planes o eliminarlos solo de su agenda; la persona que los compartió conserva siempre los originales.
- [ ] Permitir que un miembro comparta voluntariamente su propio perfil adulto con la persona titular dentro de la agenda compartida, sin tener que compartir una agenda completa; pedir consentimiento explícito y protegerlo con permisos RLS/RPC específicos.
- [x] Probar en producción el aviso push al crear una actividad compartida; solo llega a otro adulto con acceso al perfil y avisos individuales activos.
- [x] Ejecutar `sql/048_detallar_cambios_actividad_compartida.sql` y desplegar `procesar-avisos` en producción.
- [ ] Completar pruebas con testers en distintos móviles: creación, modificación de campos (actividad, fecha, hora, aviso), borrado, permisos del perfil y preferencias de notificación.
- [ ] Ejecutar `sql/047_agendas_compartidas_panel_admin.sql` y comprobar en el panel la columna de cuentas con las que comparte agenda cada tester.
- [x] Ejecutar `sql/044_conservar_perfiles_compartidos_al_salir.sql` en Supabase y probar ambas opciones de salida con dos cuentas.
- [x] Al aceptar una invitación, añadir la membresía y los permisos de perfiles sin crear una ficha adulta duplicada.
- [x] Permitir que la persona invitada autorice desde la aceptación que quien invita edite sus actividades compartidas; cambiar el nombre del menú a «Agenda compartida» y usar el icono de perfil compartido.
- [x] Ejecutar `sql/045_permisos_edicion_al_aceptar_invitacion.sql` en Supabase y probar el permiso en ambos sentidos.
- [ ] Revisar fichas adultas adicionales creadas por invitaciones anteriores antes de borrar ninguna; comprobar si tienen actividades asociadas.
- [x] Probar con dos cuentas la aceptación y reincorporación a una agenda, comprobando que no se cree una ficha adicional ni se pierdan actividades.
- [ ] Añadir una guía de primeros pasos para quienes se incorporan a una familia.
- [x] Probar cuentas existentes con fichas propias del mismo hijo: mantenerlas como fichas independientes y dejar que cada adulto borre las suyas tras ver las compartidas.
- [x] Integrar en la pantalla principal una sola vista con los perfiles y planes consultables de todas las agendas; marcar visualmente las fichas compartidas y mantener independientes las fichas repetidas.
- [x] Retirar el selector de agendas: la agenda propia queda como contexto para crear perfiles y la vista presenta también los datos compartidos.
- [x] Ejecutar `sql/040_autoria_personas_agenda_unificada.sql` en Supabase para registrar la autoría de perfiles y limitar su borrado.
- [x] Probar con dos cuentas la agenda conjunta: privacidad de planes, edición permitida y borrado de fichas propias sin afectar a las compartidas.
- [x] Validar en producción con dos cuentas que cada adulto vea su propia agenda y los perfiles infantiles autorizados, sin acceder a los planes privados del otro.
- [x] Comprobar en producción los permisos de edición y borrado de actividades compartidas.
- [x] Permitir que cada adulto decida si el otro puede editar sus propias actividades compartidas; conservar los planes privados y el borrado solo para quien los creó.
- [x] Evitar que el registro iniciado desde una invitación cree primero una familia personal vacía.

## Revisión final

- [x] Probar crear, editar y eliminar varias personas.
- [ ] Probar actividades puntuales, semanales, mensuales y anuales.
- [x] Probar crear, editar y eliminar actividades.
- [ ] Probar varias actividades iguales en días y horas diferentes.
- [ ] Probar la aplicación sin datos guardados y con muchos datos guardados.
- [ ] Revisar errores de la consola.
- [x] Guardar una versión estable en Git.

## Versión 1.5.0 — lanzamiento estable

- [x] Probar en producción la columna «Agenda compartida con» del panel de administración.
- [x] Probar que un perfil nuevo queda sin compartir hasta conceder el permiso, y que se oculta al retirarlo.
- [x] Corregir la lectura de perfiles recién creados con la migración `049_creador_puede_ver_persona.sql`, sin compartirlos automáticamente.
- [x] Actualizar `VERSION_ATEMPO`, la versión de caché, el número visible en el menú y la guía, `CHANGELOG.md` y el README para `1.5.0`.
- [x] Crear el commit de lanzamiento de la 1.5.0.
- [ ] Crear el tag `v1.5.0` si se quiere conservar este punto de publicación como referencia.

## Versión 1.6.0 — en master

- [x] Crear el menú inferior y conectarlo con Hoy, Calendario, Personas, Compartir y añadir actividad.
- [x] Crear la pantalla Personas con perfiles, tipo, estado compartido y acceso a las fichas.
- [x] Crear la pantalla Compartir con información de adultos y permisos por agenda.
- [x] Actualizar la versión de la aplicación, las etiquetas visibles, la caché PWA, el README y el changelog.
- [x] Probar los flujos principales del menú en un móvil con sesión iniciada.
- [ ] Crear el tag `v1.6.0` si se quiere conservar este punto de publicación como referencia.

## Versión 1.7.0 — en preparación

- [x] Rediseñar las pantallas principales, fichas, formularios e invitaciones.
- [x] Actualizar la versión visible, la caché PWA, la guía, el README y el changelog.
- [ ] Guardar los cambios con un commit en la rama de rediseño y fusionarla con `master`.
- [ ] Probar la versión publicada desde la propia cuenta antes de avisar a los testers.
- [ ] Comunicar las novedades a los testers después de la prueba.

## Versión 1.1 — cierre de versión

- [x] Sustituir los iconos de instalación por una versión con solo el símbolo de Atempo, sin el nombre pequeño.
- [x] Permitir incluir o excluir cada actividad del resumen diario.
- [x] Activar o pausar las notificaciones mediante una casilla visible.
- [x] Comprobar las notificaciones con Atempo instalada en un móvil.
- [x] Hacer que una notificación abra o lleve al frente la aplicación.
- [x] Mejorar la actualización automática de la PWA cuando se publica una versión nueva.
- [x] Añadir «Médico» a la lista de actividades utilizando su icono propio.
- [x] Crear el icono `personalizado.svg`: un lápiz con una pequeña chispa, sin fondo.
- [x] Añadir una actividad «Personalizada» que permita escribir su nombre y utilice su icono propio.
- [x] Diseñar la bienvenida que se muestra al abrir el enlace de Atempo sin instalarla.
- [x] Mostrar un botón de instalación compatible en Android.
- [x] Mostrar instrucciones breves para instalar Atempo desde Safari en iPhone.
- [x] Ocultar la bienvenida cuando Atempo ya esté instalada.
- [x] Conectar el botón Atrás del móvil con la navegación interna de Atempo.

## Versión 1.2

- [x] Resaltar en el calendario el número correspondiente al día actual.
- [x] Aumentar la legibilidad de la fecha en la bienvenida de Inicio.
- [x] Variar diariamente el saludo de Inicio según la franja horaria, manteniéndolo estable durante el día.
- [x] Permitir configurar un aviso 1 día antes, a la misma hora de la actividad.
- [ ] Permitir elegir la hora del aviso cuando se selecciona «1 día antes».
- [ ] Mostrar el campo de hora solo para «A una hora concreta» y «1 día antes», adaptando su texto a cada opción.
- [ ] Mantener para las actividades antiguas el aviso 1 día antes a la misma hora de la actividad cuando no tengan una hora específica guardada.
- [ ] Actualizar el procesador de avisos para enviar el recordatorio el día anterior a la hora elegida.
- [x] Separar automáticamente en la agenda de hoy las actividades próximas de aquellas cuya hora ya ha pasado.
- [x] Mostrar las actividades pasadas después de las próximas, con colores más suaves y sin ocultarlas durante ese día.
- [x] Mantener las actividades sin hora fuera de esta diferenciación automática.
- [x] No pedir que se marquen manualmente como realizadas: el paso del tiempo debe actualizar su estado visual.
- [x] Al cambiar de día, retirarlas de la agenda de hoy sin borrarlas del calendario ni de la base de datos.
- [x] Añadir una pequeña orientación inicial para configurar las notificaciones.
- [x] Organizar las actividades por categorías y añadir búsqueda rápida por nombre.

### Documentación del proyecto

- [x] Crear `README.md` con la presentación, instalación, funciones, tecnologías, estado del proyecto y enlace de prueba.
- [x] Crear `CHANGELOG.md` para conservar el historial de novedades de cada versión junto con las Releases de GitHub.
- [ ] Decidir si el código será privado, de uso reservado o de código abierto antes de escoger una licencia.
- [ ] Añadir el archivo `LICENSE` que corresponda a la decisión anterior.
- [ ] Documentar cómo se guardan, exportan y eliminan los datos.

### Web pública, privacidad y textos legales

- [ ] Crear una landing pública de Atempo con su explicación, capturas y acceso o instalación de la aplicación.
- [ ] Preparar un aviso legal con la identidad y el contacto de la responsable de Atempo.
- [ ] Preparar una política de privacidad adaptada a los datos que realmente trate la aplicación.
- [ ] Informar claramente sobre nombres, agendas familiares, notificaciones y cualquier dato que se almacene o sincronice.
- [ ] Revisar especialmente la protección de datos de menores y los datos que puedan revelar información de salud.
- [ ] Preparar una política de cookies y almacenamiento local, aunque solo se utilice almacenamiento técnico exento de consentimiento.
- [ ] Auditar las cookies, `localStorage`, fuentes externas, analítica y servicios de terceros antes de decidir si hace falta un banner de consentimiento.
- [ ] Añadir acceso permanente a Privacidad, Aviso legal y almacenamiento desde la landing y desde Atempo.
- [ ] Definir un procedimiento de contacto, exportación y eliminación de cuentas y datos antes de crear usuarios reales.
- [ ] Revisar las condiciones y contratos de los proveedores utilizados, incluida la base de datos y el servicio de notificaciones.

## Ideas para versiones futuras

- [x] Mostrar al final de la guía la versión instalada de Atempo para facilitar las comprobaciones con testers.
- [x] Crear un panel de administración privado para consultar testers, versión utilizada, última apertura y estado general de la cuenta.
- [x] Registrar la versión y la última apertura de forma independiente a las notificaciones, porque una persona puede usar Atempo sin activarlas.
- [x] Mostrar en el panel la última apertura de cada tester para comprobar si sigue utilizando Atempo, diferenciándola del último inicio de sesión.
- [x] Crear un registro seguro de errores de la aplicación para mostrarlo en el panel de administración.
- [x] Registrar el tipo de error, fecha, versión, plataforma, instalación y usuario cuando ya esté identificado.
- [x] Diferenciar en el panel los errores de la aplicación y del procesador de notificaciones.
- [x] Mostrar en el panel solo los errores de las últimas 72 horas, con un máximo de 20; conservar los anteriores en Supabase.
- [ ] Permitir filtrar los errores por tester, versión, plataforma, tipo y fecha.
- [ ] No guardar contraseñas, contenido de actividades ni otros datos privados dentro de los registros de errores.
- [x] Permitir redactar y publicar desde el panel los avisos internos con las novedades de cada versión.
- [ ] Ampliar las comunicaciones del panel a incidencias generales que no estén asociadas a una versión.
- [x] Mostrar dentro de Atempo un aviso la primera vez que cada usuaria abra una nueva versión, con el número de versión, un resumen breve de novedades y un botón «Entendido».
- [x] Guardar en Supabase qué usuaria ha confirmado cada aviso de actualización y cuándo lo hizo, sin interpretar la confirmación como garantía de que leyó todo el contenido.
- [x] Mostrar en la tabla de testers una columna «Novedades» con las etiquetas «Informada» y «No informada» para la versión actual.
- [x] Evitar repetir un aviso ya confirmado por la misma cuenta, aunque acceda desde otro dispositivo.
- [x] Utilizar estos avisos internos como canal principal durante la beta y reservar el correo para comunicaciones que realmente lo necesiten.
- [ ] Enviar avisos push solamente a dispositivos con una suscripción activa y registrar los envíos correctos y fallidos.
- [ ] Publicar también los avisos importantes dentro de Atempo para llegar a quienes tengan las notificaciones desactivadas.
- [ ] Añadir a los avisos de actualización un acceso directo para revisar la configuración de notificaciones.
- [ ] Comprobar al abrir Atempo el permiso del navegador, la suscripción push y el estado activo del dispositivo en Supabase.
- [ ] Investigar y corregir el caso reportado en móvil: al cerrar sesión y volver a entrar, las notificaciones del dispositivo quedan desconectadas; distinguir si se pierde la suscripción, su registro en Supabase o solo el estado mostrado por Atempo.
- [ ] Mostrar en el menú si las notificaciones están activas, pausadas, bloqueadas o necesitan volver a conectarse.
- [ ] Avisar dentro de Atempo cuando un dispositivo que antes recibía notificaciones deje de tenerlas activas.
- [ ] No mostrar ese aviso de recuperación a quienes nunca hayan elegido activar las notificaciones.
- [ ] Permitir volver a conectar los avisos con una acción clara, solicitando permiso solamente cuando sea necesario.
- [ ] Proteger los envíos generales mediante el rol de administradora, confirmación previa y control de duplicados.
- [x] Proteger el panel mediante un rol de administradora y políticas de seguridad; nunca incluir una clave secreta de Supabase en el navegador.
- [ ] Limitar el panel a los datos necesarios para soporte y pruebas, evitando mostrar agendas familiares o información personal innecesaria.
- [ ] Crear un panel de configuración familiar desde el que gestionar personas, miembros de la familia y categorías de actividades.
- [ ] Permitir que cada familia cree sus propias categorías de actividad, con nombre e icono, además de las categorías incluidas en Atempo.
- [ ] Permitir editar, ordenar y eliminar categorías personalizadas sin afectar a las actividades ya guardadas.
- [ ] Permitir indicar la duración de una actividad o su hora de finalización.
- [ ] En Inicio, permitir cambiar de día deslizando horizontalmente para consultar los planes del día anterior o siguiente.
- [ ] Añadir una papelera de Atempo para recuperar personas o actividades eliminadas accidentalmente, con un plazo de conservación y una acción de borrado definitivo.
- [ ] Mostrar la duración en la ficha y valorar su uso para detectar actividades que se solapan.
- [ ] Permitir que una misma actividad pertenezca a dos o más personas sin duplicarla.
- [ ] Representar las actividades compartidas con un único icono y los colores de todas las personas asociadas.
- [ ] Explorar un registro familiar de medicación para anotar a quién se le ha dado, qué medicamento, a qué hora y quién lo ha registrado.
- [ ] Si se desarrolla, limitarlo a registrar y compartir información introducida por la familia: Atempo no recomendará medicamentos ni calculará dosis.
- [ ] Estudiar con especial cuidado la privacidad, la sincronización, los avisos y la responsabilidad asociada a datos de salud antes de incorporarlo.
- [ ] Incorporar cuentas e inicio de sesión para que cada familia pueda acceder a sus datos desde distintos dispositivos.
- [x] Pedir el nombre preferido en la bienvenida de una cuenta nueva y utilizarlo en el saludo y en el título del resumen diario; conservar el correo solo como identificador.
- [x] Mostrar los primeros pasos de Atempo tras el primer registro, con opción de continuar o saltarlos y sin obligar a activar notificaciones ni compartir la agenda.
- [ ] Explorar una función de inteligencia artificial que aporte utilidad real a las familias.
- [ ] Valorar ideas como resumir la semana, detectar conflictos de horarios, sugerir momentos libres o ayudar a redactar recordatorios.
- [ ] Definir primero el problema que resolverá la IA antes de elegir una herramienta o incorporarla a la aplicación.

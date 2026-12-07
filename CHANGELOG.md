# Novedades de FlightDeskOS

Las entradas usan Conventional Commits, con el formato `tipo(alcance): descripción`.
Cada versión tiene una sección `## [X.Y.Z]` que la publicación copia a las notas de release.
El historial incluye los merges y las pruebas para que también queden registrados los cambios intermedios.

## [1.0.0] - 2026-12-06

### Firmware actualizado con la misma versión

- build(firmware): reemplazar el binario y el instalador USB de v1.0.0 con la compilación del commit `e70248f`.
- feat(producto): renombrar el firmware, la web y la carcasa a FlightDesk, con el grabado, las guías y las imágenes actualizadas.
- feat(os): ampliar el álbum a 30 logros y mostrar cómo se consiguen y qué vuelo los desbloqueó.
- feat(os): abrir la ficha de una aeronave desde el mapa o la lista y mostrarla en el equipo.
- feat(web): adaptar la interfaz a escritorio y celular con un menú lateral colapsable.
- feat(sitio): renovar el recorrido de 224 cuadros, las capturas móviles y la selección de descargas desde GitHub.
- fix(sitio): compilar los estilos de Tailwind en la exportación estática.
- docs(release): publicar el changelog completo de FlightDeskOS v1.0.0.

Primera versión de FlightDeskOS.

- feat(datos): En modo automático se consulta adsb.fi cada 15 segundos, con adsb.lol y OpenSky de respaldo. La fuente se puede elegir en *Ajustes › Avanzado › Fuente de datos*.
- feat(os): Muestra las aeronaves que pasan cerca en tres hojas: el vuelo (número de vuelo, aerolínea, origen, destino, progreso y si está subiendo, bajando o nivelado), la aeronave (foto, modelo, matrícula y operador) y los datos (altitud, velocidad, rumbo, distancia y squawk, con un radar).
- feat(os): Sin tráfico: la hora, el clima del aeropuerto más cercano y un radar buscando aeronaves.
- feat(avisos): Avisos con la luz de estado para emergencias, militares, aeronaves raras y vuelos muy bajos.
- feat(avisos): **Avisos en el celular:** una notificación cuando pasa una aeronave especial, cuando queda poca batería y cuando se instala una versión nueva. Se activa en *Ajustes › Avisos en el celular*, escaneando el código QR. Funciona en Android y en computadoras con Chrome, Edge o Firefox, y en iPhone agregando la página a la pantalla de inicio.
- feat(album): **Álbum de avistajes:** en la pestaña *Álbum* de la página quedan todas las aerolíneas y los modelos que pasaron por tu cielo, cuántas veces y 12 logros para conseguir (el primer A380 o 747, una aeronave de madrugada, un helicóptero y más). Se puede descargar como planilla.
- feat(web): Configuración desde el celular: Wi-Fi, ubicación, radio, modo noche, filtros (solo aerolíneas, sin avionetas, sin helicópteros, altura mínima) y avisos. La página siempre muestra lo que tiene el FlightDesk; al cambiar algo se habilita *Guardar cambios* (o *Descartar*) y el brillo se ve en la pantalla mientras lo movés.
- feat(bateria): Batería: el porcentaje se ve en la pantalla y en la página, con aviso de batería baja.
- fix(pantalla): La pantalla viene girada para que el cable USB-C quede a la izquierda, como va en la carcasa. Para girarla: *Ajustes › Pantalla › Girar 180°*.
- feat(actualizacion): Se actualiza solo por Internet. También se puede instalar desde el sitio, por USB con Chrome o Edge, o con una tarjeta microSD, eligiendo la versión.

### Historial completo del código hasta v1.0.0

- chore(merge): integrar PR #13 desde tresdoce/develop (`f327469`)
- docs: novedades de la 1.0.0 (álbum, ajustes, instalación desde el sitio) (`7dc0d6f`)
- chore(merge): integrar PR #12 desde tresdoce/develop (`edb8d7b`)
- feat(carcasa): tapa sin huecos, clips para la placa, USB-C justo y ventana con margen (`2776841`)
- chore(merge): integrar PR #11 desde tresdoce/develop (`93c37e5`)
- feat(sitio): Descargas con la guía aparte y FlightDeskOS con dos formas de instalar (`22945b1`)
- feat(os): álbum de avistajes y ajustes de la web que siempre muestran lo del equipo (`b06e004`)
- feat(sitio): instalador web propio con esptool-js, en español y con el diseño del sitio (`abda4ad`)
- feat(sitio): instalador web de FlightDeskOS por USB, eligiendo la versión (`5808dcc`)
- docs: tarjetas FLIGHTDESKOS (actualizar) y FLIGHTDESKSD (datos) (`3430cdc`)
- docs: las novedades de las fuentes de datos pasan a la 1.0.0 (se sigue trabajando en la 1.0.0) (`e5a40dd`)
- feat(os): fuentes de datos adsb.fi y adsb.lol (formato v2) con OpenSky de respaldo (`b711e72`)
- docs: MEJORAS.md con las mejoras posibles, la evaluación de fuentes de datos y los ajustes pendientes (`b17903f`)
- chore(merge): integrar PR #10 desde tresdoce/develop (`ac567b3`)
- fix(ci): liberar disco y cachear solo las descargas del core (guardar la caché llenaba el disco); prueba manual sin publicar (`79065b1`)
- chore(merge): integrar PR #9 desde tresdoce/develop (`0eb68d3`)
- revert: vuelve a FlightDeskOS 1.0.0 (la 1.0.1 fue solo la prueba de actualización) (`6222b55`)
- chore(merge): integrar PR #8 desde tresdoce/develop (`ccb9faa`)
- chore: FlightDeskOS 1.0.1 para probar la actualización automática (`db64238`)
- chore(merge): integrar PR #7 desde tresdoce/develop (`d6ef01e`)
- feat(sitio): cuadros del arranque con la versión 1.0.0 en gris claro (`0a4ef4b`)
- fix(os): la versión del arranque en gris claro (C_MUTED); en C_RING se perdía con el fondo (`ca8ef43`)
- chore: limpieza de archivos que no se usan y secuencia de 192 cuadros (`0ca227c`)
- chore: FlightDeskOS 1.0.0 (primera versión pública) con el changelog unificado (`50f5c7a`)
- feat(sitio): el recorrido avanza solo y frena en cada parada para leer; se corta si la persona toca el scroll (`c580a51`)
- docs: especificaciones del interruptor (0,5 A / 50 V CC), del diodo (1 A / 20 V) y del cable (26-28 AWG) (`283e18e`)
- feat(sitio): el recorrido avanza por paradas (con o sin Lenis) y nunca queda entre dos textos (`50d6909`)
- feat(sitio): animación más fluida, paralaje de la foto y escritorio nuevo (`700a62e`)
- chore: los cuadros originales de la secuencia no van al repositorio (se regeneran con render_blender.py) (`ba000eb`)
- feat(sitio): el equipo renderizado en Blender cuadro por cuadro, scroll más fluido y foto en el escritorio (`2bf1e03`)
- fix(avisos): meta mobile-web-app-capable para Chrome (`2275fa1`)
- feat: avisos en el celular (Web Push sin servidor) y FlightDeskOS 1.1.0 (`f427e42`)
- chore(merge): integrar PR #6 desde tresdoce/develop (`70c1070`)
- feat: foto CC0 en las pantallas de muestra, README ajustados y renders nuevos (`0af15ae`)
- feat: changelog en los releases, README nuevos y textos del sitio (`631d78e`)
- chore(merge): integrar PR #5 desde tresdoce/develop (`a995107`)
- fix(sitio): la base sube opaca a través de la mesa, bordes suaves y texto correcto del encendido (`ddfb8bb`)
- feat: carcasa final, FlightDeskOS 1.0.1 y sitio con recorrido nuevo (`ac72cc8`)
- feat(sitio): sitio del producto en Next.js con recorrido 3D (`6bd149c`)
- chore(merge): integrar PR #4 desde tresdoce/develop (`c38ee99`)
- fix(publico): los links a la home apuntan a index.html (`455a8fb`)
- chore(merge): integrar PR #3 desde tresdoce/develop (`16b3717`)
- feat: FlightDeskOS, versión desde version.h y sitio nuevo del producto (`3a647c6`)
- chore(merge): integrar PR #2 desde tresdoce/develop (`69397b6`)
- chore: el código pasa a FlightDesk-releases (privado) y las versiones a FlightDesk (público) (`06b28fb`)
- chore(merge): integrar PR #1 desde tresdoce/develop (`24c46b9`)
- fix(publico): header de la página de descargas menos alto (`e6cfff1`)
- docs: separar documentación técnica y ajustar la action de publicación (`271a2ee`)
- chore: crear el repositorio (`cd0b0d0`)

## [Historial del sitio]

- docs(release): publicar el changelog completo de FlightDeskOS v1.0.0.
- fix(sitio): compilar los estilos de Tailwind (`fe11770`)
- feat(sitio): renombrar el sitio a FlightDesk (`6dc3ccd`)
- chore(release): publicar FlightDeskOS 1.0.0 (`5f289c9`)
- chore(release): publicar FlightDeskOS 1.0.0 (`8d01739`)
- chore(release): publicar FlightDeskOS 1.0.1 (`db2a56f`)
- chore(release): publicar FlightDeskOS 1.0.0 (`df66152`)
- docs: README con controles y luz, imágenes nuevas (`dc165e0`)
- docs: README nuevo con imagen del producto, primeros pasos y actualizaciones (`d28227c`)
- chore(release): publicar FlightDeskOS 1.0.0 (`7f2c827`)
- chore(release): publicar FlightDeskOS 1.0.0 (`797052d`)
- chore(release): publicar FlightDeskOS 1.0.0 (`37c4f5b`)
- chore: crear el repositorio (`0ab4360`)

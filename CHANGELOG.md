# Novedades de FlightDeskOS

Las entradas usan Conventional Commits. Cada versión tiene una sección `## [X.Y.Z]` que el flujo de publicación copia a las notas del release.

## [1.0.0]

Primera versión de FlightDeskOS.

- feat(os): mostrar las aeronaves cercanas con tres hojas por vuelo, fotos disponibles, radar, altitud, velocidad y ruta. Cuando no hay tráfico, mostrar la hora y el clima local.
- feat(datos): combinar adsb.fi, adsb.lol y OpenSky, y permitir elegir la fuente, un radio de 5 a 500 km y los filtros desde Ajustes.
- feat(wifi): configurar el equipo con un QR, agregar redes, cambiar a una red guardada y recuperar la conexión anterior si falla el cambio.
- feat(web): ofrecer un mapa en vivo, una ficha por aeronave y ajustes desde el navegador. Adaptar los menús a celular y escritorio.
- feat(album): registrar avistajes, exportar la planilla y mostrar 30 logros con su descripción y el vuelo que los desbloqueó cuando está registrado.
- feat(avisos): avisar sobre aeronaves especiales, batería baja y actualizaciones mediante la luz del equipo y notificaciones en el celular.
- feat(actualizacion): instalar FlightDeskOS por USB, microSD o actualización automática cuando haya una versión más nueva.
- feat(carcasa): publicar seis piezas STL para la Waveshare ESP32-S3-LCD-1.47B, con marco simétrico, tapa deslizante, interruptor embutido y base.
- fix(carcasa): simplificar la bandeja de la batería 602030, cotejar los cuatro apoyos M2 con el STEP de Waveshare y despejar el recorrido de los clips. La T integrada retiene la batería con holgura.
- feat(carcasa): acoplar la guía de luz corta al canto del acrílico y documentar el conjunto en un plano de dos láminas.
- feat(sitio): presentar el producto con un recorrido de 224 cuadros, capturas de la web del equipo y descargas con las versiones de GitHub.
- fix(sitio): regenerar los renders con la carcasa de 43,3 × 28,3 × 22,7 mm y mostrar el equipo y su base completos en una foto de portada estática, con un degradado sobre la mesa.
- fix(pages): publicar en www.flightdesk.com.ar con HTTPS obligatorio y redirigir las variantes del dominio a esa dirección.
- docs(guias): actualizar el catálogo y las guías de uso y armado. Indicar la orientación, las capas, el relleno y los soportes por pieza para boquilla de 0,4 mm. Los STL se imprimen al 100 % con la placa indicada. La guía de uso entra en dos páginas A4 e identifica BOOT y RST por su ubicación.

<details>
<summary>Historial de desarrollo (68 commits)</summary>

- `cd0b0d0` chore: first commit
- `271a2ee` docs: separar documentación técnica y ajustar la action de publicación
- `e6cfff1` fix(publico): header de la página de descargas menos alto
- `24c46b9` chore(historial): Merge pull request #1 from tresdoce/develop
- `06b28fb` chore: el código pasa a FlightDesk-releases (privado) y las versiones a FlightDesk (público)
- `69397b6` chore(historial): Merge pull request #2 from tresdoce/develop
- `3a647c6` feat: FlightDeskOS, versión desde version.h y sitio nuevo del producto
- `16b3717` chore(historial): Merge pull request #3 from tresdoce/develop
- `455a8fb` fix(publico): los links a la home apuntan a index.html
- `c38ee99` chore(historial): Merge pull request #4 from tresdoce/develop
- `6bd149c` feat(sitio): sitio del producto en Next.js con recorrido 3D
- `ac72cc8` feat: carcasa final, FlightDeskOS 1.0.1 y sitio con recorrido nuevo
- `ddfb8bb` fix(sitio): la base sube opaca a través de la mesa, bordes suaves y texto correcto del encendido
- `a995107` chore(historial): Merge pull request #5 from tresdoce/develop
- `631d78e` feat: changelog en los releases, README nuevos y textos del sitio
- `0af15ae` feat: foto CC0 en las pantallas de muestra, README ajustados y renders nuevos
- `70c1070` chore(historial): Merge pull request #6 from tresdoce/develop
- `f427e42` feat: avisos en el celular (Web Push sin servidor) y FlightDeskOS 1.1.0
- `2275fa1` fix(avisos): meta mobile-web-app-capable para Chrome
- `2bf1e03` feat(sitio): el equipo renderizado en Blender cuadro por cuadro, scroll más fluido y foto en el escritorio
- `ba000eb` chore: los cuadros originales de la secuencia no van al repositorio (se regeneran con render_blender.py)
- `700a62e` feat(sitio): animación más fluida, paralaje de la foto y escritorio nuevo
- `50d6909` feat(sitio): el recorrido avanza por paradas (con o sin Lenis) y nunca queda entre dos textos
- `283e18e` docs: especificaciones del interruptor (0,5 A / 50 V CC), del diodo (1 A / 20 V) y del cable (26-28 AWG)
- `c580a51` feat(sitio): el recorrido avanza solo y frena en cada parada para leer; se corta si la persona toca el scroll
- `50f5c7a` chore: FlightDeskOS 1.0.0 (primera versión pública) con el changelog unificado
- `0ca227c` chore: limpieza de archivos que no se usan y secuencia de 192 cuadros
- `ca8ef43` fix(os): la versión del arranque en gris claro (C_MUTED); en C_RING se perdía con el fondo
- `0a4ef4b` feat(sitio): cuadros del arranque con la versión 1.0.0 en gris claro
- `d6ef01e` chore(historial): Merge pull request #7 from tresdoce/develop
- `db64238` chore: FlightDeskOS 1.0.1 para probar la actualización automática
- `ccb9faa` chore(historial): Merge pull request #8 from tresdoce/develop
- `6222b55` revert: vuelve a FlightDeskOS 1.0.0 (la 1.0.1 fue solo la prueba de actualización)
- `0eb68d3` chore(historial): Merge pull request #9 from tresdoce/develop
- `79065b1` fix(ci): liberar disco y cachear solo las descargas del core (guardar la caché llenaba el disco); prueba manual sin publicar
- `ac567b3` chore(historial): Merge pull request #10 from tresdoce/develop
- `b17903f` docs: MEJORAS.md con las mejoras posibles, la evaluación de fuentes de datos y los ajustes pendientes
- `b711e72` feat(os): fuentes de datos adsb.fi y adsb.lol (formato v2) con OpenSky de respaldo
- `e5a40dd` docs: las novedades de las fuentes de datos pasan a la 1.0.0 (se sigue trabajando en la 1.0.0)
- `3430cdc` docs: tarjetas FLIGHTDESKOS (actualizar) y FLIGHTDESKSD (datos)
- `5808dcc` feat(sitio): instalador web de FlightDeskOS por USB, eligiendo la versión
- `abda4ad` feat(sitio): instalador web propio con esptool-js, en español y con el diseño del sitio
- `b06e004` feat(os): álbum de avistajes y ajustes de la web que siempre muestran lo del equipo
- `22945b1` feat(sitio): Descargas con la guía aparte y FlightDeskOS con dos formas de instalar
- `93c37e5` chore(historial): Merge pull request #11 from tresdoce/develop
- `2776841` feat(carcasa): tapa sin huecos, clips para la placa, USB-C justo y ventana con margen
- `edb8d7b` chore(historial): Merge pull request #12 from tresdoce/develop
- `7dc0d6f` docs: novedades de la 1.0.0 (álbum, ajustes, instalación desde el sitio)
- `f327469` chore(historial): Merge pull request #13 from tresdoce/develop
- `e70248f` feat(producto): actualizar FlightDesk y documentar v1.0.0
- `7272a91` docs(release): registrar la recompilación de FlightDeskOS v1.0.0
- `079c418` fix(pages): conservar el dominio propio en cada publicación
- `3a4554b` fix(sitio): adaptar la navegación a celular y escritorio
- `4a99501` fix(sitio): eliminar el desplazamiento lateral del menú móvil
- `37ad4ff` docs(pages): usar el dominio principal con www
- `cbd2e15` chore(release): consolidar FlightDeskOS v1.0.0
- `7aa9e50` feat(carcasa): integrar la bandeja y actualizar renders y guías
- `8a5c09a` fix(renders): equilibrar el encuadre de FlightDesk en el escritorio
- `6ace76f` docs(armado): indicar que los STL se imprimen a escala real
- `5164567` docs(carcasa): acotar la bandeja y sincronizar el plano y el catálogo
- `cdac1e8` fix(carcasa): simplificar la bandeja y cotejar los apoyos M2
- `fb739d1` fix(renders): centrar la pantalla con el titular de portada
- `9d02d26` docs(release): acumular los cambios en FlightDeskOS v1.0.0
- `c43fefb` feat(release): ampliar el radio y ajustar la portada de FlightDeskOS v1.0.0
- `742b379` fix(guias): ajustar la guía de uso a dos páginas A4
- `8917d48` docs(guias): ubicar el botón RST junto al BOOT
- `e0844c4` docs(guias): identificar BOOT por su ubicación
- `38dabeb` docs(release): consolidar el changelog de FlightDeskOS v1.0.0

</details>

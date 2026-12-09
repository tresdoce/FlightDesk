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
- docs(guias): actualizar el catálogo y las guías de uso y armado. Indicar la orientación, las capas, el relleno y los soportes por pieza para boquilla de 0,4 mm. Los STL se imprimen al 100 % con la placa indicada.

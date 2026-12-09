<p align="center"><img src="header.png" alt="FlightDesk: el cielo de tu casa, en tu escritorio" width="100%"></p>

<p align="center">
  <a href="https://www.flightdesk.com.ar/"><b>Sitio</b></a> ·
  <a href="https://www.flightdesk.com.ar/#descargas">Descargar FlightDeskOS</a> ·
  <a href="https://www.flightdesk.com.ar/guia-flightdesk.pdf">Guía de uso</a> ·
  <a href="https://github.com/tresdoce/FlightDesk/releases">Novedades</a>
</p>

# FlightDesk

Un radar de escritorio: una pantalla chica que muestra en vivo cada aeronave que pasa cerca de tu casa. De dónde viene, a dónde va, a qué altura vuela, qué modelo es y hasta su foto. Cuando no pasa ninguna, te muestra la hora, el clima del aeropuerto más cercano y un radar buscando aeronaves.

<p align="center"><img src="flightdesk.jpg" alt="FlightDesk en su base, mostrando la hoja de la aeronave en el escritorio" width="640"></p>

## Qué muestra

| Hoja | Qué ves |
|---|---|
| **El vuelo** | Número de vuelo, aerolínea, origen y destino, cuánto le falta y si está subiendo, bajando o nivelado |
| **La aeronave** | Foto real, modelo, matrícula y operador |
| **Los datos** | Altitud, velocidad, rumbo, distancia y squawk, con un radar |
| **Sin tráfico** | La hora, el clima del aeropuerto más cercano y un radar buscando aeronaves |

Todo se configura desde el celular: Wi-Fi, ubicación, radio de 5 a 500 km, modo noche, filtros y avisos. Podés ver el álbum de avistajes y vincular el celular para recibir notificaciones. La autonomía estimada es de unas 2 horas sin cable y la carga es por USB-C.

Para consultar un radio superior a 463 km, elegí **OpenSky** en Ajustes › Avanzado › Fuente de datos.

## Controles y luz

La carcasa mide **43,3 × 28,3 × 22,7 mm**. De frente, el USB-C queda a la izquierda y el interruptor en el costado derecho. El botón **BOOT** está arriba y el orificio de **RST (RESET)**, abajo.

| Control | Qué hace |
|---|---|
| Interruptor del costado | Prende y apaga el FlightDesk |
| BOOT, toque corto | Muestra el QR para abrir la configuración |
| BOOT, 3 seg. | Abre la red FlightDesk para cambiar de Wi-Fi |
| BOOT, 10 seg. | Vuelve a como vino de fábrica |
| RST (con un clip) | Reinicia el FlightDesk sin borrar los ajustes |

La luz se ve por la ranura de arriba:

| Luz | Qué significa |
|---|---|
| Celeste que respira | Falta terminar la configuración |
| Ámbar | Se quedó sin Wi-Fi y está reintentando |
| Verde que respira | Se está actualizando (no lo desenchufes) |
| Dos destellos rojos | Batería baja |
| Rojo, naranja, violeta o amarillo | Pasa una aeronave especial: emergencia, militar, rara o muy baja |

## Primeros pasos

1. Prendelo con el interruptor del costado (o enchufalo al USB-C).
2. En la pantalla aparece un código QR: escanealo con el celular y conectate a la red **FlightDesk**.
3. Elegí tu Wi-Fi y terminá la configuración en la página que se abre.

El detalle completo, qué significa cada luz y qué hacer si algo no anda están en la **[guía de uso (PDF)](https://www.flightdesk.com.ar/guia-flightdesk.pdf)**.

## Actualizaciones

El firmware del FlightDesk se llama **FlightDeskOS** y **se actualiza solo** por Internet cuando hay una versión nueva y no pasa ninguna aeronave o es de noche.

Para instalar por USB, abrí *Descargas* en el sitio desde Chrome o Edge en una computadora, conectá el FlightDesk y elegí la versión.

Para instalar con una tarjeta microSD:

1. Elegí una versión en *Descargas* del sitio y bajá `flightdeskos.bin`.
2. Copialo a una microSD (FAT32), suelto y con ese nombre exacto.
3. Apagá el FlightDesk, sacalo de la base y corré la tapa de atrás hacia abajo. Liberá ambos clips y retirá la bandeja con la batería para acceder al lector.
4. Prendelo: se reinicia solo con la versión nueva.

Qué cambió en cada versión: [changelog completo](CHANGELOG.md) y [releases de FlightDeskOS](https://github.com/tresdoce/FlightDesk/releases).

---

<sub>Los datos de las aeronaves vienen de [adsb.fi](https://adsb.fi), [adsb.lol](https://adsb.lol) y [OpenSky Network](https://opensky-network.org). Este repositorio publica solo las versiones de FlightDeskOS y el sitio.</sub>

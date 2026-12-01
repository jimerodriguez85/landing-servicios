# Videos promocionales

Graba la página **cuadro por cuadro** (30 fps exactos) con un reloj controlado, así el video sale fluido aunque la computadora sea lenta. Genera dos versiones de unos 48 segundos:

- `trebol-rojo-vertical.mp4` (1080×1920): Reels, TikTok, historias y estados de WhatsApp.
- `trebol-rojo-horizontal.mp4` (1920×1080): YouTube, Facebook y la web.

## Cómo generarlos

```bash
npm i -D playwright && npx playwright install chromium   # solo la primera vez
./scripts/video/hacer-videos.sh videos
```

También hace falta tener `ffmpeg` instalado.

## Cambiar el guion

El recorrido está en `SHOTS`, dentro de `grabar.cjs`. Cada tramo indica cuántos segundos dura y desde qué posición de la película hasta cuál va: 0 = Apertura, 1 = Revelación, … 8 = Contacto. Si agregás una escena a la página, sumale su tramo acá.

Los videos salen sin sonido: agregá la música desde Instagram o TikTok al publicarlos.

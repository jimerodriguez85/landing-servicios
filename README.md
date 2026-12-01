# El Trébol Rojo · eltrebolrojo.com.ar

Página de El Trébol Rojo: una película de 9 escenas que avanza con el scroll, más tres herramientas para clientes.

| Dirección | Qué es |
| --- | --- |
| `/` | La película: apertura, servicios, diseño 3D, galería, litofanías, proyectos y contacto |
| `/#/cotizar` | Cotizador 3D: el cliente sube un archivo STL o describe su idea y ve un precio estimado |
| `/#/litofania` | Simulador de litofanías: el cliente sube una foto y la ve como cuadro o vela, apagada y encendida |
| `/#/pedido` | Seguimiento de pedidos: el cliente ingresa su código y ve en qué etapa está |

Los cambios en `main` se publican solos en unos 2 minutos (GitHub Actions → GitHub Pages).

## Cambiar precios

Todos los precios están en **`src/config/negocio.js`**. Los de ahora son **de ejemplo**: reemplazalos por los tuyos.

Desde el celular: abrí el archivo en GitHub → tocá el lápiz ✏️ → cambiá los números → **Commit changes**.

## Cargar y actualizar pedidos

Los pedidos están en **`public/pedidos.json`**. Cada pedido es un bloque así:

```json
{
  "codigo": "TR-4F7K",
  "pieza": "Litofanía 15 × 20 cm",
  "estado": "imprimiendo",
  "actualizado": "3/12/2026",
  "nota": "Lo entregamos el viernes."
}
```

- **estado** puede ser: `recibido`, `diseno`, `imprimiendo`, `listo` o `entregado`. Cuando lo marcás como `entregado`, al cliente le aparece la invitación a dejar una reseña.
- **codigo**: usá códigos difíciles de adivinar, por ejemplo `TR-` más 4 letras o números al azar.
- **No pongas nombres, teléfonos ni direcciones**: el archivo es público.
- Mandale al cliente su enlace directo: `https://eltrebolrojo.com.ar/#/pedido?c=TR-4F7K`
- Respetá las comas entre bloques y las comillas. Si el archivo queda mal escrito, GitHub lo marca en rojo.
- Borrá los dos pedidos de ejemplo (`TR-DEMO` y `TR-FIN1`) cuando cargues los tuyos.

## Reseñas

Pegá los enlaces de tu Instagram o Facebook en `RESENAS`, dentro de `src/config/negocio.js`. Si quedan vacíos, el cliente igual puede dejarte su opinión por WhatsApp.

## Fotos de la galería y las litofanías

Las imágenes están en `public/piezas/`. Las litofanías (`lito-*.webp` y `vela-*.webp`) son **de ejemplo**: reemplazalas por fotos de tus piezas.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
```

Videos promocionales: ver `scripts/video/README.md`.

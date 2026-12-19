# amzgo — hub de enlaces de afiliado (multi-mercado)

Un solo enlace para el vídeo (y para el QR) que:

1. Detecta el mercado del visitante (geo-IP con `ipwho.is`, si no idioma del navegador).
2. Si ese mercado tiene `tag` configurado en `config.js`, le manda a su Amazon local con ese tag.
3. Si ese mercado NO tiene tag y hay `onelink_tag` (cuenta US de Amazon.com con **OneLink** activado), le manda a `amazon.com` con ese tag: Amazon le redirige a su tienda local y te lo factura en tu store ID US (US, CA, UK, ES, DE, FR, IT; JP/SG/NL/SA/PL/SE/AU van con cuentas enlazadas).
4. Si no hay OneLink, cae al mercado por defecto (`ES`) con el tag español.
5. Añade `ascsubtag` para saber qué vídeo/QR ha vendido (sub-tracking de Amazon Associates).

Orden de preferencia para el visitante: tag local del mercado → OneLink → mercado por defecto.
El mercado se decide por geo-IP (`ipwho.is`) y, si falla, por el idioma del navegador.

## URLs

- `https://autoscripterr.github.io/amzgo/` → lista de los 5 productos.
- `https://autoscripterr.github.io/amzgo/?p=1` → redirige al nº1 (Philips Lumea 9900).
- `...?p=3&s=yt-shorts` → producto 3 con sub-tag propio.

## Configurar tus tags

Edita `config.js` → `markets.ES.tag = "tunombre-21"` (y los demás mercados si tienes cuenta allí).
Publícalo: `git add -A && git commit -m "tags" && git push`.

Para cubrir todos los mercados con un solo tag: crea cuenta en Amazon.com Associates, activa
**OneLink** (Tools → OneLink) y pon tu store ID US en `onelink_tag: "tunombre-20"`.
Cada mercado que quieras cobrar en local (p. ej. DE) necesita su propia cuenta de afiliado y su tag.
Los ASIN cambian por mercado: si `products[rank].asins` no tiene el país, el hub usa la búsqueda
(`/s?k=<query>`) en la tienda local, así el visitante ve el equivalente local del producto.

## Notas de cumplimiento

- Amazon prohíbe marca "Amazon" en el nombre de usuario/handle del canal y en el `tag`.
- La divulgación de afiliado va en la descripción y también dicha en el vídeo.
- Los precios no deben ir en la descripción (sí en pantalla, marcados como "precio al grabar").
- El QR apunta a este hub (página propia), no directamente a Amazon: así se enruta a cualquier mercado.

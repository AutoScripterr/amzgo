# amzgo — hub de enlaces de afiliado (multi-mercado)

Un solo enlace para el vídeo (y para el QR) que:

1. Detecta el mercado del visitante (geo-IP con `ipwho.is`, si no idioma del navegador).
2. Si ese mercado tiene `tag` configurado en `config.js`, le manda a su Amazon local con ese tag.
3. Si no, cae al mercado por defecto (`ES`) con el tag español (Amazon.es envía a gran parte de la UE).
4. Añade `ascsubtag` para saber qué vídeo/QR ha vendido (sub-tracking de Amazon Associates).

## URLs

- `https://autoscripterr.github.io/amzgo/` → lista de los 5 productos.
- `https://autoscripterr.github.io/amzgo/?p=1` → redirige al nº1 (Philips Lumea 9900).
- `...?p=3&s=yt-shorts` → producto 3 con sub-tag propio.

## Configurar tus tags

Edita `config.js` → `markets.ES.tag = "tunombre-21"` (y los demás mercados si tienes cuenta allí).
Publícalo: `git add -A && git commit -m "tags" && git push`.

## Notas de cumplimiento

- Amazon prohíbe marca "Amazon" en el nombre de usuario/handle del canal y en el `tag`.
- La divulgación de afiliado va en la descripción y también dicha en el vídeo.
- Los precios no deben ir en la descripción (sí en pantalla, marcados como "precio al grabar").
- El QR apunta a este hub (página propia), no directamente a Amazon: así se enruta a cualquier mercado.

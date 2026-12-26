# Clothing pictures for the Outfits page

Every piece in `wear/` is drawn by code (no photos, no people). `capsule.js` lists the pieces and colours, `garments.js` and `small.js` are the patterns, `engine.js` draws the fabric and light.

Run `./export.sh` (needs Google Chrome and Node): it writes `pieces/*.webp` and `sizes.json`. Copy the pictures to `wear/` and paste `sizes.json` into `WSIZE` in `outfits.js`.

`own.js` holds the patterns for real clothes (ids starting `a-`), drawn from what the wearer owns. To redraw only some pieces, give the start of their ids: `./export.sh a-`. Then copy those pictures and add their sizes to `WSIZE`.

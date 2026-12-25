# Home hero picture (vineyard, orange grove, two skylines)

Working scripts behind `apps/web/public/brand/hero-grove-v4.jpg` and its phone crop, kept so the picture can be changed later.
Paths inside are those of the session that made it. Order: `sr`, `sr2` (upscale `packages/brand/assets/hero.png`), `back2` then `sky2` (sky and cities),
`grove3` (orange grove, Blender; run once with `mask=1`), `marina` (run for `0` and `1`), `cut` and `leaf` (grape bunches and leaves cut from the photo),
then `all.sh` (assembles everything) and `export` (writes the two web files).

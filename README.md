# karynlovegrove.com

Static site for Karyn Lovegrove Art Advisory, served by GitHub Pages from the root of `main`.

- `index.html` — the page: image grid, About and Contact panels (opened via `#about` / `#contact`)
- `styles.css` — all styles; the grid uses CSS Grid at the original 317 px column / 205 px row module
- `main.js` — fades each tile from its colour field to the image once loaded; Escape closes a panel
- `img/` — artwork images: the original `.jpg`, plus WebP copies at full size, 800 px and 400 px
  wide (`name.webp`, `name-800.webp`, `name-400.webp`) that the browser picks between via `srcset`

To add an image, make its WebP copies (skip a width the original is already smaller than):

```sh
cwebp -q 78 -m 6 -metadata none name.jpg -o name.webp
cwebp -q 70 -m 6 -metadata none -resize 800 0 name.jpg -o name-800.webp
cwebp -q 70 -m 6 -metadata none -resize 400 0 name.jpg -o name-400.webp
```

To change the grid, edit the `<li class="tile …">` entries in `index.html`. Each tile takes a size
(`large` or `small`), an orientation (`landscape` or `portrait`) and a `--bg` colour shown on hover.

Preview locally: `python3 -m http.server` then open http://localhost:8000.

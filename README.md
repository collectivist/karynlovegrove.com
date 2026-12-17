# karynlovegrove.com

Static site for Karyn Lovegrove Art Advisory, served by GitHub Pages from the root of `main`.

- `index.html` — the page: image grid, About and Contact panels (opened via `#about` / `#contact`)
- `styles.css` — all styles; the grid uses CSS Grid at the original 317 px column / 205 px row module
- `main.js` — fades each tile from its colour field to the image once loaded; Escape closes a panel
- `img/` — artwork images

To change the grid, edit the `<li class="tile …">` entries in `index.html`. Each tile takes a size
(`large` or `small`), an orientation (`landscape` or `portrait`) and a `--bg` colour shown on hover.

Preview locally: `python3 -m http.server` then open http://localhost:8000.

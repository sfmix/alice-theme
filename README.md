# SFMIX Alice Theme

The look of [alice.sfmix.org](https://alice.sfmix.org/), matching
[sfmix.org](https://sfmix.org/), lg.sfmix.org and ip.sfmix.org.

![Light scheme](doc/light.png)
![Dark scheme](doc/dark.png)

| File | What |
|---|---|
| `site.css`, `site.js` | Site header and footer, brand tokens, light/dark scheme, page titles |
| `style.css` | Alice's own components |
| `content.js` | Texts and example searches in Alice's pages |
| `fonts/`, `img/` | Copied from `website/static` in sfmix/sfmix |

Alice includes every `.css` and `.js` file in the top directory, in
alphabetical order. Keep anything else in a subdirectory.

## Keeping it in sync

The header, footer, menus and tokens are copies. The originals are
`website/hugo.toml`, `website/layouts/partials/nav.html` and
`website/static/css/style.css` in sfmix/sfmix. Change those first.

The light/dark pick is the `sfmix-theme` cookie on `.sfmix.org`, which all of
our sites read and write.

## Things that depend on Alice

- `style.css` is written against the markup of Alice 6.2. Check the pages after
  an upgrade.
- The right-aligned columns in the neighbors table are the last four in
  `[neighbors_columns]` of `alice.conf`.
- Images and fonts are cached for a week. Rename a file when it changes. CSS
  and JavaScript have a version in the URL.

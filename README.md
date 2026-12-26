# Apophatic Faith

Learn what the Orthodox Church teaches by finding what is wrong with the heresies it rejected.

- [Specification](docs/spec.md)
- [Designs](docs/design/index.html) (open the file in a browser)

## Development

Requires [Bun](https://bun.com) 1.5 or newer.

```bash
bun install
bun run dev
```

Before committing, run `bun fmt`, `bun lint`, `bun check` and `bun test`. Pushes to `main` deploy to
GitHub Pages.

## Content

All entries and quiz statements are in `src/entries/`, split by period. An entry shows an "Unreviewed draft" label
until its `reviewed` field is set to `true`.

The fonts in `src/fonts` are GFS Didot and Alegreya Sans, under the SIL Open Font License.

The icon in `src/pantocrator.webp` is the sixth-century Christ Pantocrator of St Catherine's Monastery,
Sinai, cropped from a
[public-domain photograph on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spas_vsederzhitel_sinay.jpg).

Quotes are copied word for word from the public-domain _Ante-Nicene Fathers_ and _Nicene and
Post-Nicene Fathers_ at [CCEL](https://www.ccel.org/fathers.html). An ellipsis marks words left out.

## Search engines and AI assistants

`src/index.html` holds the title, description, structured data and a summary for visitors without JavaScript.
`public/` holds `robots.txt`, `sitemap.xml` and `llms.txt`, which the build copies into `dist/`. Update them
when what the app does changes. Crawlers read `robots.txt` only at the root of a domain, so on
`santerijps.github.io/<project>/` it has no effect.

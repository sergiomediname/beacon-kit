# DefaultLayout

## Para qué sirve

Layout HTML base con meta SEO, Open Graph, Twitter, canonical, robots, iconos del sitio y JSON-LD (`getSchema`). Envuelve el contenido de página.

## Variantes

| Prop / modo              | Comportamiento                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `contentType: 'article'` | `og:type` = `article`; JSON-LD `Article`; metas `article:published_time` y `article:modified_time` |
| `contentType: 'page'`    | `og:type` = `website` (default); JSON-LD `WebPage`; sin metas `article:*`                          |
| `contentType: 'product'` | `og:type` = `website`; JSON-LD `WebPage`; sin metas `article:*`                                    |
| `isHome: true`           | JSON-LD añade `Organization` y `WebSite`; la `WebPage` de la home incluye `about`                  |
| `is404: true`            | `noindex, follow`; sin canonical, Open Graph, Twitter, fechas `article:*` ni JSON-LD               |

## Props

Tipo: `DefaultLayoutProps` (`@sergiomediname/beacon-kit/types`).

| Prop          | Tipo                                                                 | Requerido | Notas                                                                                                                                           |
| ------------- | -------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `site`        | `{ name, description, url, logo?, alternateName?, sameAs?, icons? }` | sí        | Datos del sitio. `icons` emite `<link rel="icon">` / `apple-touch-icon`. `logo`, `alternateName` y `sameAs` alimentan `Organization` en la home |
| `title`       | `string`                                                             | sí        | `<title>` de la página. En schema: `WebPage.name` y `Article.headline`                                                                          |
| `meta`        | `{ title, description, image, date, lastmod, twitterCard? }`         | sí        | Description, OG, Twitter (`meta.title`); `twitterCard` default `summary_large_image`; `date`/`lastmod` alimentan `article:*` y schema Article   |
| `is404`       | `boolean`                                                            | no        | Default `false`                                                                                                                                 |
| `contentType` | `ContentType`                                                        | no        | Default `'page'`. Define schema y `og:type` (`article` → `article`; `page`/`product` → `website`)                                               |
| `isHome`      | `boolean`                                                            | no        | Si falta, es home cuando `Astro.url.pathname === '/'`. En la home: `Organization`, `WebSite` y `WebPage.about`                                  |
| `author`      | `SchemaAuthor \| SchemaAuthor[]`                                     | no        | Autor del artículo. `{ name, url?, type? }`. `type` default `Person`; usa `Organization` para redacción. Si falta, el autor es la organización  |

### Iconos (`site.icons`)

Lista de objetos `{ size?, href, type?, rel? }`. Cada ítem genera un `<link>` en el `<head>` (también en 404).

| Campo  | Tipo                           | Notas                                                                   |
| ------ | ------------------------------ | ----------------------------------------------------------------------- |
| `href` | `string`                       | URL del archivo (requerido)                                             |
| `size` | `string`                       | Valor de `sizes`: `16x16`, `32x32`, `180x180` o `any` (SVG). Opcional   |
| `type` | `string`                       | MIME. Si falta, se infiere de la extensión del `href`                   |
| `rel`  | `'icon' \| 'apple-touch-icon'` | Default `'icon'`. Usa `apple-touch-icon` para el icono de inicio en iOS |

```js
icons: [
  { size: 'any', href: '/favicon.svg' },
  { size: '32x32', href: '/favicon-32x32.png' },
  { size: '16x16', href: '/favicon-16x16.png' },
  { size: '180x180', href: '/apple-touch-icon.png', rel: 'apple-touch-icon' },
];
```

`<title>` usa la prop `title`. Open Graph y Twitter usan `meta.title`. Pueden ser distintos.

### Slots

| Slot     | Uso                            |
| -------- | ------------------------------ |
| default  | Contenido principal (`<main>`) |
| `header` | Cabecera (menú, etc.)          |
| `footer` | Pie                            |
| `head`   | Tags extra en `<head>`         |

## Ejemplo

Ver `default-layout.examples.astro`.

## Reglas de diseño

- No añadir markup de sección aquí; solo chrome de documento.
- `main.css` carga el esqueleto del toolkit (estructura y tipografía base), no el diseño del sitio.
- Tokens `--tk-*` redefinibles en el consumidor (ver README del paquete, Estilos).

## SEO

- Documento en español: `html lang="es"` y `og:locale` `es_ES`.
- Canonical y `og:url` = `Astro.url.pathname` resuelto contra `site.url`. Así el dominio es el del kit, sin `localhost` ni query. En 404 no se emite canonical.
- Robots: `index, follow` por defecto; con `is404`, `noindex, follow`.
- En 404 se mantienen `<title>`, meta description y robots. Se omiten canonical, Open Graph, Twitter, `article:*` y JSON-LD.
- `og:type` sale de `contentType`: `'article'` → `article`; `'page'` y `'product'` → `website`. Tipo público: `OgType` (`'website' \| 'article'`).
- `article:published_time` (`meta.date`) y `article:modified_time` (`meta.lastmod`) solo cuando `og:type` es `article` y la página no es 404.
- En la home el JSON-LD incluye `Organization` y `WebSite`. Los `@id` se construyen quitando la barra final de `site.url`: `{site.url sin /}/#organization` y `{site.url sin /}/#website`. La `WebPage` de la home añade `about` hacia la organización. El resto de páginas solo referencia esos `@id` (`isPartOf`, `publisher`). Canonical, `og:url` y las URLs de página del schema usan la misma `pageUrl` (`pathname` + `site.url`).
- `contentType: 'article'` emite `Article` (`headline`, `image`, `mainEntityOfPage`, `datePublished`, `dateModified`, `author`, `publisher`). `'page'` y `'product'` emiten `WebPage`.
- `Article.publisher` incluye `@id`, `@type`, `name`, `url` y `logo` si existe. El bloque completo de `Organization` va solo en la home.
- Twitter: emite `twitter:card`, `twitter:title`, `twitter:description` y `twitter:image`. `twitter:card` usa `meta.twitterCard` o `summary_large_image` si falta. Tipo público: `TwitterCard` (`'summary' \| 'summary_large_image'`).
- `meta.image` debe ser URL absoluta para OG/Twitter.
- Fechas en formato coherente (ISO preferible en proyectos).
- Favicons: `site.icons` se normaliza con `getIconLinks` y el layout emite `<link>` (`rel="icon"` por defecto). `sizes` usa `size`. El MIME sale de `type` o de la extensión del `href`. Se emiten también en 404.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/layouts/default-layout`.
- No reimplementar head SEO en páginas hijas salvo casos puntuales vía slot `head`.

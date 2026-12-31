# DefaultLayout

## Para qué sirve

Layout HTML base con meta SEO, Open Graph, Twitter, canonical, robots, iconos del sitio y JSON-LD (`getSchema`). Envuelve el contenido de página.

## Variantes

| Prop / modo                 | Comportamiento                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `contentType: 'article'`    | `og:type` = `article`; JSON-LD `Article`; metas `article:*` solo si las fechas son válidas                                      |
| `contentType: 'page'`       | `og:type` = `website` (default); JSON-LD `WebPage`; sin metas `article:*`                                                       |
| `contentType: 'product'`    | `og:type` = `website`; JSON-LD `WebPage`; sin metas `article:*`                                                                 |
| `contentType: 'collection'` | `og:type` = `website`; JSON-LD `CollectionPage`; `ItemList` solo si hay `collectionItems`; sin metas `article:*`                |
| `isHome: true`              | JSON-LD añade `Organization` y `WebSite`. `WebPage` y `CollectionPage` incluyen `about`; `Article` no                           |
| `is404: true`               | `noindex, follow`; sin canonical, Open Graph, Twitter, fechas `article:*` ni JSON-LD del layout. El slot `head` sí se renderiza |

## Props

Tipo: `DefaultLayoutProps` (`@sergiomediname/beacon-kit/types`).

| Prop              | Tipo                                                                 | Requerido | Notas                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `site`            | `{ name, description, url, logo?, alternateName?, sameAs?, icons? }` | sí        | Datos del sitio. `icons` emite `<link rel="icon">` / `apple-touch-icon`. `logo`, `alternateName` y `sameAs` alimentan `Organization` en la home              |
| `title`           | `string`                                                             | sí        | `<title>` del documento. Puede diferir de `meta.title`                                                                                                       |
| `meta`            | `{ title, description, image?, date, lastmod, twitterCard? }`        | sí        | SEO: `meta.title` alimenta OG, Twitter y JSON-LD (`headline`/`name`). `image` opcional; `date`/`lastmod` (`string` o `Date`) se emiten en ISO 8601           |
| `is404`           | `boolean`                                                            | no        | Default `false`                                                                                                                                              |
| `contentType`     | `ContentType`                                                        | no        | Default `'page'`. Define schema y `og:type` (`article` → `article`; `page`/`product`/`collection` → `website`)                                               |
| `isHome`          | `boolean`                                                            | no        | Si falta, es home cuando `Astro.url.pathname === '/'`. En la home: `Organization` y `WebSite`. `about` solo en `WebPage` y `CollectionPage`                  |
| `author`          | `SchemaAuthor \| SchemaAuthor[]`                                     | no        | Autor del artículo. `{ name, url?, type? }`. `type` default `Person`; usa `Organization` para redacción. Si falta, la organización del sitio con `@id`       |
| `collectionItems` | `SchemaCollectionItem[]`                                             | no        | Ítems visibles (`contentType: 'collection'`). `{ url, name?, image? }`. `url` absoluta. Sin ítems no se emite `ItemList`                                     |
| `pagination`      | `SchemaPagination`                                                   | no        | `{ currentPage, pageSize, totalItems }`. Paginación por ruta (`/blog/2`, `/blog/page/2`…). Si falta, el listado se trata como página 1                       |
| `breadcrumbs`     | `BreadcrumbItem[]`                                                   | no        | Migas de la página. Alimentan `BreadcrumbList` en el JSON-LD del `<head>`. El markup visible va en `Breadcrumb`, dentro del contenido. Sin ítems no se emite |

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

`<title>` usa la prop `title`. Open Graph, Twitter y el JSON-LD (`Article.headline`, `WebPage.name`, `CollectionPage.name`) usan `meta.title`. Pueden ser distintos.

### Slots

| Slot     | Uso                                                 |
| -------- | --------------------------------------------------- |
| default  | Contenido principal (`<main>`)                      |
| `header` | Cabecera. `Menu` ya incluye su `<nav>`              |
| `footer` | Pie                                                 |
| `head`   | Tags extra en `<head>`. Se renderiza también en 404 |

## Ejemplo

Ver `default-layout.examples.astro` (referencia de API en el código fuente).

## Reglas de diseño

- No añadir markup de sección aquí; solo chrome de documento.
- `main.css` carga el esqueleto del toolkit (estructura y tipografía base), no el diseño del sitio.
- Tokens `--tk-*` redefinibles en el consumidor (ver README del paquete, Estilos).

## SEO

- Documento en español: `html lang="es"` y `og:locale` `es_ES`.
- Canonical y `og:url` = `Astro.url.pathname` resuelto contra `site.url` cuando esa URL parsea. Así el dominio es el del kit, sin `localhost` ni query. Si `site.url` no parsea, se usa `Astro.url.href`. En 404 no se emite canonical.
- Robots: `index, follow` por defecto; con `is404`, `noindex, follow`.
- En 404 se mantienen `<title>`, meta description, robots, iconos y el slot `head`. El layout omite canonical, Open Graph, Twitter, `article:*` y su JSON-LD.
- Si faltan datos en tiempo de ejecución, el layout emite cadena vacía: `title`, `meta.title`, `meta.description`, `site.url`, `site.name` y `site.description`. Eso afecta a `<title>`, meta description, `og:site_name`, Open Graph, Twitter y JSON-LD (`name`/`headline`/`description`/`url`). Si `site.url` queda vacía o no parsea, canonical, `og:url` y la URL de página del schema usan `Astro.url.href`. El consumidor debe pasar los valores reales.
- `og:type` sale de `contentType`: `'article'` → `article`; `'page'`, `'product'` y `'collection'` → `website`. Tipo público: `OgType` (`'website' \| 'article'`).
- `article:published_time` (`meta.date`) y `article:modified_time` (`meta.lastmod`) solo cuando `og:type` es `article`, la página no es 404 y la fecha es válida. El layout las convierte a ISO 8601 (`toISOString`, UTC con `Z`) con `isoDate`. Si `lastmod` falta o no es válida, usa `date`.
- En la home el JSON-LD incluye `Organization` y `WebSite`. Los `@id` se construyen quitando la barra final de `site.url`: `{site.url sin /}/#organization` y `{site.url sin /}/#website`. `WebPage` y `CollectionPage` de la home añaden `about` hacia la organización. `Article` no incluye `about`. El resto de páginas solo referencia esos `@id` (`isPartOf`, `publisher`). Canonical, `og:url` y las URLs de página del schema usan la misma `pageUrl`.
- `contentType: 'article'` emite `Article` (`headline` = `meta.title`, `image` solo si hay `meta.image`, `mainEntityOfPage`, `datePublished` y `dateModified` en ISO 8601, `author`, `publisher`). `datePublished` se omite si `meta.date` no es válida. `dateModified` usa `meta.lastmod` si es válida; si falta o no es válida, usa `meta.date`. `'page'` y `'product'` emiten `WebPage` (`name` = `meta.title`). `'collection'` emite `CollectionPage` (`name` = `meta.title`).
- En un listado, `collectionItems` genera `mainEntity` (`ItemList` con un `ListItem` por ítem visible). Sin ítems no hay `ItemList`. `pagination.totalItems` alimenta `numberOfItems` (total de la colección). `position` continúa la secuencia: `(currentPage - 1) * pageSize + índice + 1`. Sin `pagination`, `currentPage` es 1 y `numberOfItems` es la cantidad de ítems de esta página.
- Si hay `breadcrumbs`, el JSON-LD del `<head>` incluye `BreadcrumbList`. Cada miga lleva `position`, `name` e `item`. Si el ítem tiene `link.href`, ese valor se copia tal cual a `item`. La última miga puede ir sin `link`: el HTML la pinta como texto, y el JSON-LD usa como `item` la misma URL que el canonical. El kit no resuelve paths ni aplica `site.url` a los `href` de las migas. El markup visible lo pinta `Breadcrumb` en el contenido; el layout no lo renderiza. Pasa las mismas `items` a `breadcrumbs` y a `<Breadcrumb>`.
- La paginación del kit es por ruta: cualquier pathname distinto (`/blog/2`, `/blog/page/2`, `/guias/2`). El kit no lee el número de página de la URL; usa `pagination.currentPage`. Cada página tiene su propio canonical, `og:url` y URL de `CollectionPage` porque el pathname cambia. El consumidor enlaza las páginas con `<a href>`.
- `Article.publisher` incluye `@id`, `@type`, `name`, `url` y `logo` si existe. Si falta `author`, el autor es la organización con el mismo `@id`. El bloque completo de `Organization` va solo en la home.
- El JSON-LD del layout se serializa siempre como array.
- Twitter: emite `twitter:card`, `twitter:title` y `twitter:description`. `twitter:image` solo si hay `meta.image`. `twitter:card` usa `meta.twitterCard` o `summary_large_image` si falta. Tipo público: `TwitterCard` (`'summary' \| 'summary_large_image'`).
- `og:image` y `twitter:image` se omiten si `meta.image` falta o está vacía. Si se envía, debe ser URL absoluta. El proyecto aporta la imagen por defecto; el kit no inventa un fallback.
- `meta.date` y `meta.lastmod` aceptan `string` parseable o `Date`. El layout y el schema las normalizan a ISO 8601. Si `meta.date` no es válida, se omiten `article:published_time`, `article:modified_time` y las fechas del JSON-LD. Si `meta.date` es válida y `lastmod` falta o no es válida, `article:modified_time` y `dateModified` usan `date`.
- Favicons: `site.icons` se normaliza con `getIconLinks` y el layout emite `<link>` (`rel="icon"` por defecto). `sizes` usa `size`. El MIME sale de `type` o de la extensión del `href`. Se emiten también en 404.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/layouts/default-layout`.
- No reimplementar head SEO en páginas hijas salvo casos puntuales vía slot `head`.
- Listados paginados: usa rutas (`/blog/2`, `/blog/page/2`). El canonical se construye con el pathname y omite la query.

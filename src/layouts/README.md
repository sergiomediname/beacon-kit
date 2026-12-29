# DefaultLayout

## Para qué sirve

Layout HTML base con meta SEO, Open Graph, Twitter, canonical, robots y JSON-LD (`getSchema`). Envuelve el contenido de página.

## Variantes

| Prop / modo              | Comportamiento                                                              |
| ------------------------ | --------------------------------------------------------------------------- |
| `contentType: 'article'` | JSON-LD `WebSite` + `Article`                                               |
| `contentType: 'page'`    | JSON-LD `WebSite` + `WebPage` (default)                                     |
| `contentType: 'product'` | JSON-LD `WebSite` + `WebPage`                                               |
| `is404: true`            | `noindex, follow`; sin Open Graph, Twitter, fechas `article:*` ni JSON-LD |

## Props

Tipo: `DefaultLayoutProps` (`@sergiomediname/beacon-kit/types`).

| Prop          | Tipo                                           | Requerido | Notas                  |
| ------------- | ---------------------------------------------- | --------- | ---------------------- |
| `site`        | `{ name, description, url }`                   | sí        | Datos del sitio        |
| `title`       | `string`                                       | sí        | `<title>` de la página |
| `meta`        | `{ title, description, image, date, lastmod }` | sí        | Meta / OG / Twitter    |
| `is404`       | `boolean`                                      | no        | Default `false`        |
| `contentType` | `ContentType`                                  | no        | Default `'page'`       |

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
- Los estilos globales se cargan vía `main.css` del toolkit.
- Tokens visuales: variables CSS `--tk-*` redefinibles en el consumidor (ver README del paquete, Estilos).

## SEO

- Canonical = URL actual de Astro.
- `is404` emite `noindex, follow` y omite Open Graph, Twitter y schema.
- `contentType: 'article'` emite schema `Article`; `'page'` y `'product'` emiten `WebPage`.
- `meta.image` debe ser URL absoluta para OG/Twitter.
- Fechas en formato coherente (ISO preferible en proyectos).
- `og:type` es siempre `website`.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/layouts/default-layout`.
- No reimplementar head SEO en páginas hijas salvo casos puntuales vía slot `head`.

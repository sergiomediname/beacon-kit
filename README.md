# @sergiomediname/beacon-kit

Kit de **componentes y herramientas** para proyectos de afiliados con Astro.

Es un kit **limpio**: entrega el esqueleto (markup, clases BEM, SEO, accesibilidad y utilidades de afiliado). El diseño visual lo pone el proyecto consumidor.

Requisito: un proyecto Astro `^7.4.14` con Node `>=22.23.4`.

## Qué incluye

- Layout con meta SEO, Open Graph (`og:type` `website` o `article` según `contentType`), Twitter (`twitter:card`), canonical/`og:url` con `site.url`, JSON-LD (`Organization`/`WebSite` en la home; `Article`, `CollectionPage` o `WebPage` en cada URL; `BreadcrumbList` si hay `breadcrumbs`) e iconos del sitio (`site.icons`).
- Cards de producto y artículo, CTA, pill, grid, menú, breadcrumb y bloques de FAQ (lista abierta y acordeón `details`, con microdata `FAQPage`).
- Utilidades: schema, fechas ISO, iconos del sitio, detección de enlaces Amazon y tipos públicos.
- CSS de **estructura mínima** (`main.css`): clases `tk:`, tipografía base con tokens `--tk-*`, y comportamiento de layout (grid, menú, breadcrumb, FAQ, pill sobre la imagen y recorte de la imagen de ProductCard).

## Qué no incluye

- Tema, marca, colores, botones ni layout de página.
- Un sistema de diseño cerrado: el look & feel se escribe en el CSS del consumidor.
- Un proveedor de imágenes: las cards aceptan slot `image` (Cloudinary, Unpic, Astro `<Image />`, etc.).

## Instalación

Desde GitHub, en el `package.json` del proyecto consumidor:

```json
{
  "dependencies": {
    "@sergiomediname/beacon-kit": "github:sergiomediname/beacon-kit"
  }
}
```

Luego:

```bash
npm install
```

En local, si el kit está en otra carpeta:

```json
{
  "dependencies": {
    "@sergiomediname/beacon-kit": "file:../beacon-kit"
  }
}
```

Los imports públicos salen de los `exports` del paquete: cada entrada es un módulo concreto (componente, utilidad, tipos o CSS). El inventario de abajo es la lista completa. No hace falta duplicar paths de TypeScript hacia `src/`.

Ejemplo:

```astro
---
import DefaultLayout from '@sergiomediname/beacon-kit/layouts/default-layout';
import ProductCard from '@sergiomediname/beacon-kit/products/product-card';
import type { ProductCardProps } from '@sergiomediname/beacon-kit/types';
---
```

`DefaultLayout` carga `main.css` (esqueleto). Si una página no usa ese layout, impórtalo así:

```astro
---
import '@sergiomediname/beacon-kit/styles/main.css';
---
```

Después, el proyecto añade su propio CSS. Antes de crear un componente nuevo, **reutiliza** lo que ya existe en `src/components` y `src/layouts`.

## Inventario

| Área       | Componente                               | Import                                                                                              |
| ---------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Layout     | DefaultLayout                            | `@sergiomediname/beacon-kit/layouts/default-layout`                                                 |
| Products   | ProductCard                              | `@sergiomediname/beacon-kit/products/product-card`                                                  |
| Articles   | ArticleCard                              | `@sergiomediname/beacon-kit/articles/article-card`                                                  |
| Navigation | Menu, Breadcrumb                         | `@sergiomediname/beacon-kit/navigation/menu`, `.../breadcrumb`                                      |
| UI         | Cta, Pill                                | `@sergiomediname/beacon-kit/ui/cta`, `.../pill`                                                     |
| Common     | Grid, GridItem                           | `@sergiomediname/beacon-kit/common/grid`, `.../grid-item`                                           |
| Content    | Faq, FaqItem, FaqDetails, FaqDetailsItem | `@sergiomediname/beacon-kit/content/faq`, `.../faq-item`, `.../faq-details`, `.../faq-details-item` |
| Utils      | schema, isoDate, icons, isAmazon         | `@sergiomediname/beacon-kit/utils/schema`, `.../isoDate`, `.../icons`, `.../isAmazon`               |
| Types      | —                                        | `@sergiomediname/beacon-kit/types`                                                                  |
| Styles     | main.css                                 | `@sergiomediname/beacon-kit/styles/main.css`                                                        |

El layout y cada carpeta de componente tienen un `README.md` con: propósito, props, variantes, ejemplo, diseño, SEO y restricciones. Las utilidades (`schema`, `isoDate`, `icons`, `isAmazon`) se documentan en esos README o en el propio módulo. Los `*.examples.astro` son referencia de API en el código fuente; el consumidor importa el módulo del inventario.

## Tipos

Los contratos públicos viven en `src/types/` y se importan desde `@sergiomediname/beacon-kit/types`. Los componentes Astro hacen `export type Props = …`. `ContentType`, `OgType` y `TwitterCard` describen el tipo de página, el `og:type` y el `twitter:card` que emite el layout. `MetaDate` es `string` o `Date` para `meta.date` y `meta.lastmod`. `SchemaAuthor` describe el autor de un artículo en JSON-LD. `SchemaCollectionItem` y `SchemaPagination` describen un listado paginado por ruta. `BreadcrumbItem` describe cada miga: el markup lo pinta `Breadcrumb` y el `BreadcrumbList` lo emite el layout cuando recibe `breadcrumbs`. `FaqProps` y `FaqItemProps` tipan los bloques de FAQ: el bloque (`title`, `ariaLabel`) y el ítem (`question`); la respuesta va en el slot. `MenuItem` es una hoja `{ label, link }` o una rama `{ label, link?, children }`: si el padre tiene `children` y no tiene `link`, se pinta como botón. En móvil el drawer se abre con la hamburguesa; el submenú de un padre con URL se abre con el botón chevron.

## Estilos

El kit **no trae diseño**. `main.css` es el esqueleto: reset tipográfico ligero, tokens `--tk-*` y reglas estructurales para que los componentes funcionen.

Prefijo de clases: `tk:`. Convención BEM (ver skill `bem-conventions`). El CSS compilado usa selectores planos. El consumidor estiliza esas clases.

Los tokens `--tk-*` viven en `:root` (`src/assets/scss/utils/_variables.scss`). Los valores del kit son defaults de tipografía: el proyecto puede sustituirlos por los que quiera, sin editar el paquete.

Redefine en tu CSS, **después** de cargar `main.css`:

```css
:root {
  --tk-font-bold: 700;
  --tk-headline-1--font-size: 2.5rem;
  --tk-body-large--font-size: 1.125rem;
}
```

| Token                           | Default                  |
| ------------------------------- | ------------------------ |
| `--tk-font-bold`                | `500`                    |
| `--tk-font-regular`             | `400`                    |
| `--tk-headline-1--font-size`    | `2rem`                   |
| `--tk-headline-1--font-weight`  | `var(--tk-font-bold)`    |
| `--tk-headline-1--line-height`  | `1.25`                   |
| `--tk-headline-2--font-size`    | `1.75rem`                |
| `--tk-headline-2--font-weight`  | `var(--tk-font-bold)`    |
| `--tk-headline-2--line-height`  | `1.25`                   |
| `--tk-headline-3--font-size`    | `1.5rem`                 |
| `--tk-headline-3--font-weight`  | `var(--tk-font-bold)`    |
| `--tk-headline-3--line-height`  | `1.25`                   |
| `--tk-headline-4--font-size`    | `1.375rem`               |
| `--tk-headline-4--font-weight`  | `var(--tk-font-bold)`    |
| `--tk-headline-4--line-height`  | `1.25`                   |
| `--tk-headline-5--font-size`    | `1rem`                   |
| `--tk-headline-5--font-weight`  | `var(--tk-font-bold)`    |
| `--tk-headline-5--line-height`  | `1.5`                    |
| `--tk-body-large--font-size`    | `1rem`                   |
| `--tk-body-large--font-weight`  | `var(--tk-font-regular)` |
| `--tk-body-large--line-height`  | `1.5`                    |
| `--tk-body-medium--font-size`   | `0.875rem`               |
| `--tk-body-medium--font-weight` | `var(--tk-font-regular)` |
| `--tk-body-medium--line-height` | `1.25`                   |
| `--tk-body-small--font-size`    | `0.75rem`                |
| `--tk-body-small--font-weight`  | `var(--tk-font-regular)` |
| `--tk-body-small--line-height`  | `1.25`                   |

En estilos nuevos del kit, usa `var(--tk-*)` cuando exista un token equivalente.

## Para agentes IA

1. Lee este README y el `README.md` del componente relevante.
2. Revisa `*.examples.astro` si existe. Es referencia de API; importa el módulo del inventario.
3. Usa los tipos de `@sergiomediname/beacon-kit/types`.
4. No dupliques cards, CTAs, grids, menú, breadcrumb, FAQ o layouts existentes.
5. El kit es un **esqueleto sin diseño**: el look lo aporta el CSS del consumidor.
6. Para cambiar tipografía u otros tokens, **redefine las variables CSS `--tk-*`** en el proyecto consumidor.

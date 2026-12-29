# @sergiomediname/beacon-kit

Kit Astro para **webs de contenido monetizadas** con Amazon Afiliados o AdSense (landings, reseñas, editorial y SEO).

Requisito: un proyecto Astro `^7.4.14` con Node `>=22.23.4`.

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

Los imports públicos salen de los `exports` del paquete. No hace falta duplicar paths de TypeScript hacia `src/`.

Ejemplo:

```astro
---
import DefaultLayout from '@sergiomediname/beacon-kit/layouts/default-layout';
import ProductCard from '@sergiomediname/beacon-kit/products/product-card';
import type { ProductCardProps } from '@sergiomediname/beacon-kit/types';
---
```

`DefaultLayout` carga `main.css`. Si una página no usa ese layout, importa los estilos así:

```astro
---
import '@sergiomediname/beacon-kit/styles/main.css';
---
```

Antes de crear un componente nuevo, **reutiliza** lo que ya existe en `src/components` y `src/layouts`.

## Inventario

| Área       | Componente       | Import                                                         |
| ---------- | ---------------- | -------------------------------------------------------------- |
| Layout     | DefaultLayout    | `@sergiomediname/beacon-kit/layouts/default-layout`            |
| Products   | ProductCard      | `@sergiomediname/beacon-kit/products/product-card`             |
| Articles   | ArticleCard      | `@sergiomediname/beacon-kit/articles/article-card`             |
| Navigation | Menu, Breadcrumb | `@sergiomediname/beacon-kit/navigation/menu`, `.../breadcrumb` |
| UI         | Cta, Pill        | `@sergiomediname/beacon-kit/ui/cta`, `.../pill`                |
| Common     | Grid, GridItem   | `@sergiomediname/beacon-kit/common/grid`, `.../grid-item`      |
| Utils      | schema, isAmazon | `@sergiomediname/beacon-kit/utils/schema`, `.../isAmazon`      |
| Types      | —                | `@sergiomediname/beacon-kit/types`                             |

Cada carpeta de componente tiene un `README.md` con: propósito, props, variantes, ejemplo, diseño, SEO y restricciones.

## Tipos

Los contratos públicos viven en `src/types/`. Los componentes Astro hacen `export type Props = …`.

## Estilos

Prefijo de clases: `tk:`. Convención BEM plana (ver skill `bem-conventions`).

Los tokens visuales son **variables CSS** `--tk-*` definidas en `:root` (`src/assets/scss/utils/_variables.scss`). Los valores del kit son defaults: el proyecto consumidor puede sustituirlos por los que quiera, sin editar el paquete.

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
2. Revisa `*.examples.astro` si existe.
3. Usa los tipos de `@sergiomediname/beacon-kit/types`.
4. No dupliques cards, CTAs, grids o layouts existentes.
5. Para cambiar tipografía u otros tokens, **redefine las variables CSS `--tk-*`** en el proyecto consumidor.

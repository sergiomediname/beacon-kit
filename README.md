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

| Área       | Componente       | Import                                                              |
| ---------- | ---------------- | ------------------------------------------------------------------- |
| Layout     | DefaultLayout    | `@sergiomediname/beacon-kit/layouts/default-layout`                 |
| Products   | ProductCard      | `@sergiomediname/beacon-kit/products/product-card`                  |
| Articles   | ArticleCard      | `@sergiomediname/beacon-kit/articles/article-card`                  |
| Navigation | Menu, Breadcrumb | `@sergiomediname/beacon-kit/navigation/menu`, `.../breadcrumb`      |
| UI         | Cta, Pill        | `@sergiomediname/beacon-kit/ui/cta`, `.../pill`                     |
| Common     | Grid, GridItem   | `@sergiomediname/beacon-kit/common/grid`, `.../grid-item`           |
| Utils      | schema, isAmazon | `@sergiomediname/beacon-kit/utils/schema`, `.../isAmazon`           |
| Types      | —                | `@sergiomediname/beacon-kit/types`                                  |

Cada carpeta de componente tiene un `README.md` con: propósito, props, variantes, ejemplo, diseño, SEO y restricciones.

## Tipos

Los contratos públicos viven en `src/types/`. Los componentes Astro hacen `export type Props = …`.

## Estilos

Prefijo de clases: `tk:`. Convención BEM plana (ver skill `bem-conventions`).

## Para agentes IA

1. Lee este README y el `README.md` del componente relevante.
2. Revisa `*.examples.astro` si existe.
3. Usa los tipos de `@sergiomediname/beacon-kit/types`.
4. No dupliques cards, CTAs, grids o layouts existentes.

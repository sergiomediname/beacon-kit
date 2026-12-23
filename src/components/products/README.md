# ProductCard

## Para qué sirve

Card de producto (afiliación / catálogo) con imagen, pastilla opcional, descripción y CTA opcional. Detecta enlaces Amazon y abre en nueva pestaña con `rel` seguro.

## Variantes

| Variante            | Cómo                    |
| ------------------- | ----------------------- |
| Imagen por defecto  | Props `image` → `<img>` |
| Imagen custom (CDN) | Slot `image`            |
| Con oferta          | Prop `pill`             |
| Sin CTA             | Omite `buttonLabel`     |

## Props

Tipo: `ProductCardProps` (`@sergiomediname/beacon-kit/types`).

| Prop          | Tipo                   | Requerido | Notas                            |
| ------------- | ---------------------- | --------- | -------------------------------- |
| `title`       | `string`               | sí        | Título visible                   |
| `description` | `string`               | sí        | Texto corto                      |
| `link`        | `{ href, title? }`     | sí        | Destino (Amazon u otro)          |
| `image`       | `{ src, alt, title? }` | no        | Default vacío si usas slot       |
| `pill`        | `string`               | no        | Badge sobre la imagen            |
| `buttonLabel` | `string`               | no        | Si falta, no se renderiza el CTA |

### Slots

| Slot    | Uso                                            |
| ------- | ---------------------------------------------- |
| `image` | Sustituye el `<img>` (Cloudinary, Unpic, etc.) |

## Ejemplo

Ver `product-card.examples.astro`.

## Reglas de diseño

- Prefijo BEM: `tk:product-card`, `tk:product-card__*`.
- Un producto por card; no meter grids dentro.

## SEO

- `image.alt` descriptivo y único.
- `link.title` accesible; si falta, el CTA usa `title` del producto.
- El título visible es texto plano; el destino va en la imagen y en el CTA.
- Preferir URLs canónicas de producto en `link.href`.

## Restricciones

- `link` es objeto (`href`), no string (a diferencia de ArticleCard).
- No duplicar esta card en el proyecto consumidor.
- Para listados, componer con `Grid` + `GridItem`.

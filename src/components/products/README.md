# ProductCard

## Para qué sirve

Card de producto (afiliación / catálogo) con imagen, pastilla opcional, descripción y CTA opcional. Detecta enlaces Amazon absolutos `http(s)` y abre en nueva pestaña con `rel="noopener noreferrer nofollow sponsored"`. Los atributos de tracking de `link.attrs` se aplican a todos los enlaces de la card.

## Variantes

| Variante                       | Cómo                    |
| ------------------------------ | ----------------------- |
| Imagen por defecto             | Props `image` → `<img>` |
| Imagen custom (CDN / paquetes) | Slot `image`            |
| Con oferta                     | Prop `pill`             |
| Sin CTA                        | Omite `buttonLabel`     |

## Props

Tipo: `ProductCardProps` (`@sergiomediname/beacon-kit/types`).

| Prop          | Tipo                       | Requerido | Notas                                                       |
| ------------- | -------------------------- | --------- | ----------------------------------------------------------- |
| `title`       | `string`                   | sí        | Título visible                                              |
| `description` | `string`                   | sí        | Texto corto                                                 |
| `link`        | `{ href, title?, attrs? }` | sí        | Destino (Amazon u otro). `attrs` = tracking en imagen y CTA |
| `image`       | `{ src, alt, title? }`     | no        | Default vacío si usas slot                                  |
| `pill`        | `string`                   | no        | Badge sobre la imagen                                       |
| `buttonLabel` | `string`                   | no        | Si falta, no se renderiza el CTA                            |

### Slots

| Slot    | Uso                                                                                                      |
| ------- | -------------------------------------------------------------------------------------------------------- |
| `image` | Sustituye el `<img>` por defecto. Úsalo con Cloudinary, Unpic, Astro `<Image />`, `<picture>` u otro CDN |

El slot `image` existe para no acoplar la card a un proveedor. Si el proyecto usa Cloudinary (`CldImage`), Unpic, `astro:assets` u otro componente de imagen, pásalo con `slot="image"` y conserva la clase `tk:product-card__image` para el layout.

```astro
<ProductCard title="Teclado" description="Switches táctiles." link={{ href: '/p/teclado' }}>
  <CldImage
    slot="image"
    class="tk:product-card__image"
    src="teclado"
    alt="Teclado mecánico"
    width={800}
    height={600}
  />
</ProductCard>
```

Cuando uses el slot, `image` en props puede omitirse: la card no pinta su `<img>` por defecto.

## Ejemplo

Ver `product-card.examples.astro` (referencia de API en el código fuente).

## Reglas de diseño

- Prefijo BEM: `tk:product-card`, `tk:product-card__*`.
- Un producto por card; no meter grids dentro.
- Estilos estructurales en `main.css` (fuente: `src/assets/scss/components/_product-card.scss`): la imagen usa `aspect-ratio: 1/1`, `object-fit: cover` y ocupa el ancho; el header es `position: relative`; el título usa `--tk-font-bold`. El resto del aspecto lo define el CSS del consumidor.

## SEO

- `image.alt` descriptivo y único.
- `link.title` accesible; si falta, el CTA usa `title` del producto.
- El título visible es texto plano; el destino va en la imagen y en el CTA.
- Preferir URLs canónicas de producto en `link.href`.
- Tracking de afiliado (`data-*`, eventos) va en `link.attrs`; la card lo replica en imagen y CTA.
- En Amazon, el `rel` emitido es `noopener noreferrer nofollow sponsored`. La detección exige URL absoluta `http(s)`.
- No uses `id` en `link.attrs`: se repetiría en todos los enlaces de la card.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/products/product-card`.
- `link` es objeto (`href`), no string (a diferencia de ArticleCard).
- No duplicar esta card en el proyecto consumidor.
- Para listados, componer con `Grid` + `GridItem`.

# ArticleCard

## Para qué sirve

Card de artículo/editorial con imagen, pill opcional, título enlazado, descripción, metadatos opcionales vía slot y CTA opcional.

## Variantes

| Variante                       | Cómo                |
| ------------------------------ | ------------------- |
| Sin CTA                        | Omite `buttonLabel` |
| Con pill                       | Prop `pill`         |
| Imagen custom (CDN / paquetes) | Slot `image`        |
| Con metadatos                  | Slot `meta`         |

## Props

Tipo: `ArticleCardProps` (`@sergiomediname/beacon-kit/types`).

| Prop          | Tipo                   | Requerido | Notas                                                           |
| ------------- | ---------------------- | --------- | --------------------------------------------------------------- |
| `title`       | `string`               | sí        | Título + title de enlaces                                       |
| `description` | `string`               | sí        | Resumen                                                         |
| `image`       | `{ src, alt, title? }` | sí        | Obligatoria (salvo que sustituyas vía slot y pases datos dummy) |
| `link`        | `string`               | sí        | URL del artículo (**string**, no objeto)                        |
| `buttonLabel` | `string`               | no        | Si falta, no se renderiza el CTA                                |
| `pill`        | `string`               | no        | Badge sobre la imagen                                           |

### Slots

| Slot    | Uso                                                                                                      |
| ------- | -------------------------------------------------------------------------------------------------------- |
| `image` | Sustituye el `<img>` por defecto. Úsalo con Cloudinary, Unpic, Astro `<Image />`, `<picture>` u otro CDN |
| `meta`  | Contenido libre del footer (fecha, autor, categoría…). Lo maquetas tú                                    |

El slot `image` existe para no acoplar la card a un proveedor. Si el proyecto usa Cloudinary (`CldImage`), Unpic, `astro:assets` u otro componente de imagen, pásalo con `slot="image"` y conserva la clase `tk:article-card__image` para que el CSS del consumidor pueda apuntar a la imagen. El kit no incluye SCSS de ArticleCard. La prop `image` sigue siendo obligatoria (puedes pasar datos dummy): el slot sustituye el markup y el tipo de la card se mantiene.

```astro
<ArticleCard
  title="Guía"
  description="Resumen"
  image={{ src: '/img.jpg', alt: 'Portada' }}
  link="/blog/guia"
>
  <CldImage
    slot="image"
    class="tk:article-card__image"
    src="portada-guia"
    alt="Portada"
    width={800}
    height={450}
  />
</ArticleCard>
```

El footer aparece si hay slot `meta`, `buttonLabel`, o ambos. No hace falta un prop extra: la card detecta el slot con `Astro.slots.has('meta')`.

```astro
---
import ArticleCard from '@sergiomediname/beacon-kit/articles/article-card';
---

<ArticleCard
  title="Guía"
  description="Resumen"
  image={{ src: '/img.jpg', alt: 'Portada' }}
  link="/blog/guia"
  pill="Guías"
  buttonLabel="Leer más"
>
  <p slot="meta">
    Publicado el
    <time datetime="2026-12-21">21 dic 2026</time>
  </p>
</ArticleCard>
```

## Ejemplo

Ver `article-card.examples.astro` (referencia de API en el código fuente).

## Reglas de diseño

- Prefijo BEM: `tk:article-card`.
- Título e imagen apuntan al mismo `link`.
- El contenido de `meta` lo define el consumidor; la card solo reserva el hueco del footer.
- El kit no incluye CSS de ArticleCard. El aspecto de la card lo define el CSS del consumidor. Si hay `pill`, `_pill.scss` la coloca sobre el padre de la pastilla.

## SEO / a11y

- `image.alt` descriptivo.
- `link` debería ser la URL canónica del artículo.
- La pill es visual; no sustituye taxonomía SEO de la página.
- Si en el slot `meta` muestras una fecha, usa `<time datetime="…">`.
- Si el texto del metadato se ve, el icono (si lo pones) va con `aria-hidden="true"`.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/articles/article-card`.
- No confundir con ProductCard: aquí `link` es `string`.
- No duplicar en el consumidor; componer listados con `Grid` + `GridItem`.
- El toolkit no pinta metadatos: iconos, fechas y autor van en el slot `meta`.

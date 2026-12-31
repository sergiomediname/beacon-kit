# Content

Bloques de contenido de página.

Hay **dos bloques de FAQ**. Cada uno solo funciona con su ítem. La respuesta va en el slot del ítem, no en un array de datos, para poder incluir enlaces internos u otro HTML.

| Si quieres                            | Bloque       | Ítem             | Markup del par             |
| ------------------------------------- | ------------ | ---------------- | -------------------------- |
| Pregunta y respuesta siempre visibles | `Faq`        | `FaqItem`        | `dl` → `div` → `dt` + `dd` |
| Acordeón nativo                       | `FaqDetails` | `FaqDetailsItem` | `details` / `summary`      |

No mezcles pares: `FaqItem` dentro de `FaqDetails`, o `FaqDetailsItem` dentro de `Faq`, deja `dt`/`dd` fuera de `dl` o mete `details` dentro de `dl`. El HTML queda inválido.

Imports:

```astro
import Faq from '@sergiomediname/beacon-kit/content/faq'; import FaqItem from
'@sergiomediname/beacon-kit/content/faq-item'; import FaqDetails from
'@sergiomediname/beacon-kit/content/faq-details'; import FaqDetailsItem from
'@sergiomediname/beacon-kit/content/faq-details-item';
```

## Faq

### Para qué sirve

Lista de preguntas frecuentes con pregunta y respuesta siempre visibles. Úsalo **solo** con `FaqItem`.

### Variantes

| Variante       | Cómo                                        |
| -------------- | ------------------------------------------- |
| Con título     | Prop `title` → `<h2 class="tk:faq__title">` |
| Sin título     | Omite `title`; la página aporta el heading  |
| Respuesta rica | Slot default de `FaqItem`                   |

### Props

Tipo: `FaqProps` (`@sergiomediname/beacon-kit/types`).

| Prop        | Tipo     | Requerido | Notas                                                       |
| ----------- | -------- | --------- | ----------------------------------------------------------- |
| `title`     | `string` | no        | Heading `h2` de la sección                                  |
| `ariaLabel` | `string` | no        | Default: `title`, o `Preguntas frecuentes` si no hay título |

### FaqItem

Ítem de `Faq`. No lo uses dentro de `FaqDetails`.

Tipo: `FaqItemProps` (`@sergiomediname/beacon-kit/types`).

| Prop       | Tipo     | Requerido | Notas                |
| ---------- | -------- | --------- | -------------------- |
| `question` | `string` | sí        | Texto de la pregunta |

### Slots

| Componente | Slot    | Uso                                            |
| ---------- | ------- | ---------------------------------------------- |
| `Faq`      | default | Uno o más `FaqItem`                            |
| `FaqItem`  | default | Respuesta: texto, enlaces internos u otro HTML |

### Ejemplo

Ver `faq.examples.astro` (referencia de API en el código fuente).

```astro
---
import Faq from '@sergiomediname/beacon-kit/content/faq';
import FaqItem from '@sergiomediname/beacon-kit/content/faq-item';
---

<Faq title="Preguntas frecuentes">
  <FaqItem question="¿Hacéis envíos a Canarias?">
    Sí. Consulta plazos y condiciones en <a href="/envios">envíos</a>.
  </FaqItem>
</Faq>
```

### Markup

```html
<section class="tk:faq" aria-label="…" itemscope itemtype="https://schema.org/FAQPage">
  <h2 class="tk:faq__title">…</h2>
  <dl class="tk:faq__list tk:no-typo">
    <div
      class="tk:faq__item"
      itemscope
      itemprop="mainEntity"
      itemtype="https://schema.org/Question"
    >
      <dt class="tk:faq__question" itemprop="name">…</dt>
      <dd
        class="tk:faq__answer"
        itemscope
        itemprop="acceptedAnswer"
        itemtype="https://schema.org/Answer"
      >
        <div itemprop="text">…slot…</div>
      </dd>
    </div>
  </dl>
</section>
```

### Reglas de diseño

- Prefijo BEM: `tk:faq`, `tk:faq__list`, `tk:faq__item`, `tk:faq__question`, `tk:faq__answer`, `tk:faq__title`.
- El `<dl>` lleva `tk:no-typo`.
- El CSS del kit solo resetea márgenes y padding de lista, ítem, pregunta y respuesta.
- El look & feel lo pone el consumidor.

### SEO / a11y

- `<section>` con `aria-label`.
- Preguntas y respuestas en `<dl>` / `<dt>` / `<dd>`. El `div.tk:faq__item` que envuelve cada par es hijo válido de `dl`: agrupa el `dt`/`dd` y lleva el microdata `Question`.
- Microdata en el HTML (`itemscope`, `itemtype`, `itemprop`). El kit no emite JSON-LD de FAQ.
- Cada `Faq` es un `FAQPage`. Cada `FaqItem` es `Question` (`itemprop="mainEntity"`) con `acceptedAnswer` → `Answer` y `itemprop="text"` en el slot.
- Google no muestra rich results de FAQ desde mayo de 2026. El markup sigue siendo `schema.org` válido; otros buscadores pueden leerlo.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/content/faq` y `@sergiomediname/beacon-kit/content/faq-item`.
- Emparejar siempre `Faq` + `FaqItem`. No uses `FaqDetailsItem` dentro de `Faq`.
- Si el slot default de `Faq` está vacío, no se renderiza nada.
- Usa `FaqDetails` cuando haga falta acordeón.

---

## FaqDetails

### Para qué sirve

Misma lista de preguntas frecuentes en acordeón nativo (`<details>` / `<summary>`). Sin JavaScript. La respuesta va en el slot. Úsalo **solo** con `FaqDetailsItem`.

### Variantes

| Variante       | Cómo                                        |
| -------------- | ------------------------------------------- |
| Con título     | Prop `title` → `<h2 class="tk:faq__title">` |
| Sin título     | Omite `title`; la página aporta el heading  |
| Respuesta rica | Slot default de `FaqDetailsItem`            |

### Props

Tipo: `FaqProps` (`@sergiomediname/beacon-kit/types`). Mismas props que `Faq`.

### FaqDetailsItem

Ítem de `FaqDetails`. No lo uses dentro de `Faq`.

Tipo: `FaqItemProps` (`@sergiomediname/beacon-kit/types`). Misma prop `question` que `FaqItem`.

### Slots

| Componente       | Slot    | Uso                                            |
| ---------------- | ------- | ---------------------------------------------- |
| `FaqDetails`     | default | Uno o más `FaqDetailsItem`                     |
| `FaqDetailsItem` | default | Respuesta: texto, enlaces internos u otro HTML |

### Ejemplo

Ver `faq-details.examples.astro` (referencia de API en el código fuente).

```astro
---
import FaqDetails from '@sergiomediname/beacon-kit/content/faq-details';
import FaqDetailsItem from '@sergiomediname/beacon-kit/content/faq-details-item';
---

<FaqDetails title="Preguntas frecuentes">
  <FaqDetailsItem question="¿Hacéis envíos a Canarias?">
    Sí. Consulta plazos y condiciones en <a href="/envios">envíos</a>.
  </FaqDetailsItem>
</FaqDetails>
```

### Markup

```html
<section
  class="tk:faq tk:faq--details"
  aria-label="…"
  itemscope
  itemtype="https://schema.org/FAQPage"
>
  <h2 class="tk:faq__title">…</h2>
  <div class="tk:faq__list">
    <details
      class="tk:faq__item"
      itemscope
      itemprop="mainEntity"
      itemtype="https://schema.org/Question"
    >
      <summary class="tk:faq__question tk:faq__question--summary" itemprop="name">…</summary>
      <div
        class="tk:faq__answer"
        itemscope
        itemprop="acceptedAnswer"
        itemtype="https://schema.org/Answer"
      >
        <div itemprop="text">…slot…</div>
      </div>
    </details>
  </div>
</section>
```

### Reglas de diseño

- Prefijo BEM: `tk:faq`, `tk:faq--details`, `tk:faq__*`.
- El `<summary>` lleva `tk:faq__question` y `tk:faq__question--summary`.
- El CSS del kit solo resetea márgenes y padding, y pone `cursor: pointer` en el summary.
- El look & feel lo pone el consumidor.

### SEO / a11y

- `<section>` con `aria-label`.
- `<details>` / `<summary>`: teclado y estado abierto/cerrado nativos.
- El contenido cerrado sigue en el HTML y entra en el microdata.
- Microdata igual que `Faq`: `FAQPage` → `Question` → `Answer` / `text`. El kit no emite JSON-LD de FAQ.
- Google no muestra rich results de FAQ desde mayo de 2026. El markup sigue siendo `schema.org` válido; otros buscadores pueden leerlo.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/content/faq-details` y `@sergiomediname/beacon-kit/content/faq-details-item`.
- Emparejar siempre `FaqDetails` + `FaqDetailsItem`. No uses `FaqItem` dentro de `FaqDetails`.
- Si el slot default de `FaqDetails` está vacío, no se renderiza nada.
- El acordeón exclusivo, iconos y animación los define el consumidor.

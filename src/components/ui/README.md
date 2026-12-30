# UI primitives

Componentes atómicos reutilizados por cards y secciones.

## Cta

### Para qué sirve

Enlace CTA (esqueleto, sin estilo de botón). Detecta Amazon y aplica `target="_blank"` + `rel` de afiliado. Acepta `attrs` extra (tracking) y los combina con los de Amazon. El aspecto lo define el CSS del consumidor sobre `tk:cta`.

### Variantes

| Variante       | Cómo                                                         |
| -------------- | ------------------------------------------------------------ |
| Enlace interno | `href` cualquiera que no sea Amazon                          |
| Enlace Amazon  | `href` `amazon.*`, `amzn.to` o `link.amazon` → nueva pestaña |

### Props

Tipo: `CtaProps` (`@sergiomediname/beacon-kit/types`).

| Prop    | Tipo                     | Requerido | Notas                                             |
| ------- | ------------------------ | --------- | ------------------------------------------------- |
| `href`  | `string`                 | sí        | Destino                                           |
| `title` | `string`                 | sí        | Atributo `title`                                  |
| `class` | `string`                 | no        | Clases extra (BEM del padre)                      |
| `attrs` | `Record<string, string>` | no        | Tracking / `data-*`. Amazon pisa `target` y `rel` |

Slot default = texto del CTA.

### Ejemplo

```astro
---
import Cta from '@sergiomediname/beacon-kit/ui/cta';
---

<Cta href="/contacto" title="Contactar" class="tk:mi-bloque__button">
  Contactar
</Cta>
```

### Reglas de diseño

- Clase base: `tk:cta`. El padre añade su BEM vía `class`.

### SEO / a11y

- Pasa un `title` descriptivo.
- El texto visible va en el slot default.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/ui/cta`.
- No uses `<button>` aquí: es navegación, no acción de formulario.
- Prefiere Cta frente a `<a class="btn">` ad hoc.

---

## Pill

### Para qué sirve

Etiqueta/badge (categoría, oferta, estado). El kit solo aporta el markup y la clase `tk:pill`; el aspecto lo pone el consumidor.

### Variantes

Ninguna en props: el contexto (card, listado) añade clases vía `class`.

### Props

Tipo: `PillProps` (`@sergiomediname/beacon-kit/types`).

| Prop    | Tipo     | Requerido | Notas        |
| ------- | -------- | --------- | ------------ |
| `class` | `string` | no        | Clases extra |

Slot default = texto de la pastilla.

### Ejemplo

```astro
---
import Pill from '@sergiomediname/beacon-kit/ui/pill';
---

<Pill class="tk:product-card__pill">Oferta</Pill>
```

### Reglas de diseño

- Clase base: `tk:pill`. El padre añade su BEM vía `class`.

### SEO / a11y

- Es texto visual; no sustituye taxonomía ni heading de la página.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/ui/pill`.
- Solo texto corto; no meter iconos complejos ni enlaces dentro.
- El estilo base es `tk:pill`; el contexto añade modificadores vía `class`.

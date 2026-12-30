# Navigation

Componentes de navegación reutilizables.

## Menu

### Para qué sirve

Navegación principal con un nivel de submenú. En desktop: hover/focus. En móvil: toggle por click, cierre con Escape o click fuera.

### Variantes

| Variante         | Cómo                                   |
| ---------------- | -------------------------------------- |
| Ítem simple      | Sin `children`                         |
| Ítem con submenú | `children: MenuLeaf[]` (un solo nivel) |

### Props

Tipo: `MenuProps` (`@sergiomediname/beacon-kit/types`).

| Prop    | Tipo         | Requerido | Notas                   |
| ------- | ------------ | --------- | ----------------------- |
| `items` | `MenuItem[]` | sí        | Lista ordenada del menú |

`MenuItem`: `{ label, link: MenuLink, children?: MenuLeaf[] }` (un solo nivel de hijos).

`MenuLink`: `{ href, title }`. `title` es obligatorio.

`MenuLeaf`: `{ label, link: MenuLink }` (sin `children`).

### Ejemplo

Ver `menu.examples.astro` (referencia de API en el código fuente).

### Reglas de diseño

- Prefijo BEM: `tk:nav`, `tk:menu`, `tk:menu__*`.
- Breakpoint interno: `768px`.
- Estilos estructurales van en el componente; el look & feel del proyecto puede sobrescribir.

### SEO / a11y

- Cada enlace lleva `title`.
- Submenús usan `aria-haspopup`, `aria-expanded`, `aria-controls`.
- No uses el menú para meter CTAs de conversión; es navegación.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/navigation/menu`.
- Solo **un** nivel de `children` (no árboles profundos).
- No crear otro menú paralelo en el consumidor sin razón; extiende props/estilos aquí.
- Requiere JS en cliente para el toggle móvil (compatible con `astro:page-load`).

---

## Breadcrumb

### Para qué sirve

Migas de pan (jerarquía página actual). Va dentro del contenido principal (`<main>`), no en el slot `header` del layout.

### Props

Tipo: `BreadcrumbProps` (`@sergiomediname/beacon-kit/types`).

| Prop        | Tipo               | Requerido | Notas                   |
| ----------- | ------------------ | --------- | ----------------------- |
| `items`     | `BreadcrumbItem[]` | sí        | Raíz → página actual    |
| `ariaLabel` | `string`           | no        | Default: `Migas de pan` |

`BreadcrumbItem`: `{ label, link?: MenuLink }`. El último ítem se renderiza como texto con `aria-current="page"`. Un ítem intermedio sin `link` también se pinta como texto, sin `aria-current`.

`link.href` alimenta el `<a>` visible y el `item` del JSON-LD. El kit copia ese valor tal cual.

### Ejemplo

Ver `breadcrumb.examples.astro` (referencia de API en el código fuente). El ejemplo usa paths relativos (`/`, `/productos`) para ilustrar el markup. En producción, pasa URLs absolutas en `link.href` para el schema.

### Reglas de diseño

- Prefijo BEM: `tk:breadcrumb`, `tk:breadcrumb__*`.
- Separador `/` con `aria-hidden` (estructural; el look & feel puede sobrescribir).
- Estilos estructurales en el componente.

### SEO / a11y

- `<nav aria-label="…">` + lista ordenada.
- Página actual: `aria-current="page"`, sin enlace.
- Emite JSON-LD `BreadcrumbList` dentro del `<nav>`. El layout emite el JSON-LD de página (`WebPage`, `Article`, etc.) en el `<head>`.
- Cada miga del schema lleva `position` y `name`. Si el ítem tiene `link.href`, ese valor se copia tal cual a `item`.
- El kit no resuelve paths ni aplica `site.url`. Para el schema, el consumidor debe pasar URLs absolutas (`https://ejemplo.com/productos`). El mismo `href` se usa en el HTML.
- La última miga puede ir sin `link`: el `ListItem` entra en el schema con `name` y `position`, sin `item`. Google usa entonces la URL de la página.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/navigation/breadcrumb`.
- No meter las migas en `DefaultLayout`; el consumidor las coloca en la página.
- Si `items` está vacío, no se renderiza nada.
- El kit no absolutiza las URLs de las migas. Esa lógica vive en el proyecto consumidor: resolver cada path contra `site.url` al armar `items`.

# Navigation

Componentes de navegación reutilizables.

## Menu

### Para qué sirve

Navegación principal con un nivel de submenú. En desktop (`min-width: 768px`) la lista va en fila; el submenú se abre con hover o `:focus-within` y el chevron va dentro del padre. En móvil (`max-width: 767px`) el panel es un drawer: lo abre y lo cierra el botón hamburguesa. Si el padre tiene URL, el enlace navega y el submenú lo abre el botón chevron (`tk:menu__trigger`). Si el padre no tiene URL, el propio padre es el botón. En móvil solo puede haber un submenú abierto: al abrir otro, el anterior se cierra. El drawer se cierra con un segundo clic en la hamburguesa, con el overlay o con Escape; al cerrarlo también se cierran los submenús. Escape ejecuta el mismo cierre aunque el viewport sea desktop.

### Variantes

| Variante                    | Cómo                                                                     |
| --------------------------- | ------------------------------------------------------------------------ |
| Ítem simple                 | Sin `children`; `link` obligatorio → `<a class="tk:menu__link">`         |
| Submenú con URL en el padre | `children` + `link` → el padre es `<a>`; en móvil hay `tk:menu__trigger` |
| Submenú sin URL en el padre | `children` sin `link` → el padre es `<button class="tk:menu__link">`     |

### Props

Tipo: `MenuProps` (`@sergiomediname/beacon-kit/types`).

| Prop    | Tipo         | Requerido | Notas                   |
| ------- | ------------ | --------- | ----------------------- |
| `items` | `MenuItem[]` | sí        | Lista de ítems del menú |

`MenuItem`: hoja `{ label, link }` o rama `{ label, link?, children: MenuLeaf[] }` (un solo nivel de hijos).

`MenuBranch`: `{ label, link?, children }`. Sin `link`, el padre es un botón que abre el submenú. Con `link`, el padre es un enlace; el chevron del enlace sirve en desktop y el botón `tk:menu__trigger` abre el submenú en móvil.

`MenuLink`: `{ href, title }`. `title` es obligatorio.

`MenuLeaf`: `{ label, link: MenuLink }` (sin `children`).

### Ejemplo

Ver `menu.examples.astro` (referencia de API en el código fuente).

### Markup

```html
<div data-tk-menu>
  <button
    class="tk:menu__burger"
    type="button"
    aria-expanded="false"
    aria-controls="tk-menu-panel"
    aria-label="Abrir menú"
  >
    <!-- icono hamburguesa, class="tk:menu__icon" -->
  </button>
  <nav class="tk:nav" id="tk-menu-panel">
    <ul class="tk:menu">
      <li class="tk:menu__item">
        <a class="tk:menu__link" href="…" title="…">…</a>
      </li>
      <li class="tk:menu__item">
        <a class="tk:menu__link" href="…" title="…"
          >…
          <!-- chevron tk:menu__icon --></a
        >
        <button
          class="tk:menu__trigger"
          type="button"
          aria-expanded="false"
          aria-controls="tk-menu-submenu-1"
          aria-label="Submenú: …"
        >
          <!-- chevron tk:menu__icon -->
        </button>
        <ul class="tk:menu__children" id="tk-menu-submenu-1">
          <li class="tk:menu__item">
            <a class="tk:menu__link" href="…" title="…">…</a>
          </li>
        </ul>
      </li>
      <li class="tk:menu__item">
        <button
          class="tk:menu__link"
          type="button"
          aria-expanded="false"
          aria-controls="tk-menu-submenu-2"
        >
          …
          <!-- chevron tk:menu__icon -->
        </button>
        <ul class="tk:menu__children" id="tk-menu-submenu-2">
          …
        </ul>
      </li>
    </ul>
  </nav>
  <div class="tk:menu__overlay"></div>
</div>
```

Ítem abierto en móvil: `tk:menu__item--open` en el `li`. Panel abierto: `tk:nav--open` en el `<nav>`.

### Reglas de diseño

- Prefijo BEM: `tk:nav`, `tk:menu`, `tk:menu__*`. El panel usa el bloque `tk:nav`; el resto cuelga de `tk:menu`.
- Clases estructurales: `tk:menu__item`, `tk:menu__link`, `tk:menu__children`, `tk:menu__burger`, `tk:menu__trigger`, `tk:menu__overlay`, `tk:menu__icon`.
- Breakpoint interno: `768px`.
- En móvil, hamburguesa y overlay se muestran; el `<nav>` queda `visibility: hidden` hasta `tk:nav--open`. Los hijos se ocultan salvo que el `li` lleve `tk:menu__item--open`. Si el padre es un enlace con hijos, el chevron interior se oculta y queda el botón `tk:menu__trigger`.
- En desktop, hamburguesa, overlay y `tk:menu__trigger` quedan ocultos. La lista pasa a fila. Los hijos se posicionan bajo el ítem y se ocultan si el `li` no tiene hover ni `:focus-within`.
- El padre, sea `<a>` o `<button>`, usa `tk:menu__link`.
- Estilos estructurales en `main.css` (fuente: `src/assets/scss/components/_menu.scss`). El look & feel del proyecto puede sobrescribir.

### SEO / a11y

- El landmark es `<nav class="tk:nav" id="tk-menu-panel">` con lista `<ul>`.
- Cada enlace lleva `title`.
- Un ítem con destino se pinta como `<a href>`. Un padre con hijos y sin destino se pinta como `<button>`.
- La hamburguesa usa `aria-expanded`, `aria-controls="tk-menu-panel"` y `aria-label`: `Abrir menú` cerrado, `Cerrar menú` abierto.
- El botón de submenú (padre sin URL o `tk:menu__trigger`) usa `aria-expanded` y `aria-controls` hacia el `id` del `<ul>` de hijos. El trigger móvil lleva `aria-label` `Submenú: {label}`.
- Los iconos son decorativos (`aria-hidden="true"`).
- No uses el menú para meter CTAs de conversión; es navegación.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/navigation/menu`.
- Colócalo en el slot `header` del layout. El componente ya pinta su `<nav>`.
- Solo **un** nivel de `children` (no árboles profundos).
- Un solo menú por página: el script enlaza el primer `[data-tk-menu]`.
- El toggle móvil (drawer y submenú) usa JS de cliente. En desktop el submenú abre con hover/focus.
- Escape cierra el drawer y los submenús en cualquier viewport.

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

`link.href` alimenta el `<a>` visible. El JSON-LD `BreadcrumbList` lo emite `DefaultLayout` cuando recibe las mismas migas en `breadcrumbs`. El kit copia `href` tal cual.

### Ejemplo

Ver `breadcrumb.examples.astro` (referencia de API en el código fuente). El ejemplo usa paths relativos (`/`, `/productos`) para ilustrar el markup. En producción, pasa URLs absolutas en `link.href` y las mismas migas a `DefaultLayout` (`breadcrumbs`) para el schema.

### Reglas de diseño

- Prefijo BEM: `tk:breadcrumb`, `tk:breadcrumb__*`.
- Separador `/` con `aria-hidden` (estructural; el look & feel puede sobrescribir).
- Estilos estructurales en `main.css` (fuente: `src/assets/scss/components/_breadcrumb.scss`). El componente no lleva `<style>`.

### SEO / a11y

- `<nav aria-label="…">` + lista ordenada.
- Página actual: `aria-current="page"`, sin enlace.
- El componente pinta el `<nav>`. El JSON-LD `BreadcrumbList` va en el `<head>`, dentro del array que emite `DefaultLayout` junto al schema de página (`WebPage`, `Article`, etc.).
- Pasa las mismas migas a `<Breadcrumb items={…}>` y a `DefaultLayout` (`breadcrumbs={…}`). Sin `breadcrumbs` en el layout no hay `BreadcrumbList`.
- Cada miga del schema lleva `position`, `name` e `item`. Si el ítem tiene `link.href`, ese valor se copia tal cual a `item`.
- El kit no resuelve paths ni aplica `site.url` a los `href` de las migas. Para el schema, el consumidor debe pasar URLs absolutas (`https://ejemplo.com/productos`). El mismo `href` se usa en el HTML.
- La última miga puede ir sin `link`: en el HTML sigue siendo texto con `aria-current="page"`. En el JSON-LD, `item` usa la misma URL que el canonical de la página. Si esa miga trae `link.href`, el schema copia ese valor.
- En 404 el layout omite su JSON-LD, incluido `BreadcrumbList`.

### Restricciones

- Importar como `@sergiomediname/beacon-kit/navigation/breadcrumb`.
- El markup de las migas va en la página, dentro de `<main>`. `DefaultLayout` recibe `breadcrumbs` solo para el JSON-LD; no pinta el `<nav>`.
- Si `items` está vacío, no se renderiza nada.
- El kit no absolutiza las URLs de las migas. Esa lógica vive en el proyecto consumidor: resolver cada path contra `site.url` al armar `items`.

---
name: toolkit-components
description: Consulta y reutiliza el esqueleto de @sergiomediname/beacon-kit (componentes y herramientas para afiliados Astro) antes de crear UI nueva. El kit no trae diseño.
---

# Toolkit components

Aplica cuando el trabajo implique páginas, secciones, cards, menús, layouts o UI en un proyecto que use `@sergiomediname/beacon-kit`.

El paquete es un **kit limpio / esqueleto**: markup, clases `tk:`, SEO y utilidades de afiliado. El diseño visual lo escribe el consumidor.

## Flujo obligatorio

1. Lee `README.md` del paquete (inventario).
2. Abre el `README.md` de la carpeta del componente candidato.
3. Si hay `*.examples.astro`, úsalo como referencia de API. El consumidor importa el módulo del inventario.
4. Importa el path del inventario (`@sergiomediname/beacon-kit/layouts/default-layout`, `.../products/product-card`, etc.) y tipa con `@sergiomediname/beacon-kit/types`.
5. Solo crea un componente nuevo si ninguno cubre el caso (documenta por qué).
6. Tipografía y tokens visuales: variables CSS `--tk-*` (skill `css-tokens`). El consumidor las redefine; no parchees el CSS del kit.

## No hacer

- Duplicar ProductCard / ArticleCard / Cta / Pill / Grid / Menu / Breadcrumb / Faq / FaqItem / FaqDetails / FaqDetailsItem / DefaultLayout.
- Cruzar pares de FAQ: `Faq` solo con `FaqItem`; `FaqDetails` solo con `FaqDetailsItem`.
- Inventar props distintas a las tipadas sin actualizar `src/types`.
- Usar aliases internos del paquete (`@assets`, `@utils`) desde el consumidor.
- Importar `*.examples.astro` o ficheros sueltos de `src/types`.
- Cambiar el look de un sitio editando `main.css` o `_variables.scss` del kit.

---
name: toolkit-components
description: Consulta y reutiliza el esqueleto de @sergiomediname/beacon-kit (componentes y herramientas para afiliados Astro) antes de crear UI nueva. El kit no trae diseño.
---

# Toolkit components

Aplica cuando el trabajo implique páginas, secciones, cards, menús, layouts o UI en un proyecto que use `@sergiomediname/beacon-kit`.

El paquete es un **kit limpio / esqueleto**: markup, clases `tk:`, SEO y utilidades de afiliado. El diseño visual lo escribe el consumidor.

## Flujo obligatorio

1. Lee `packages/README.md` (inventario).
2. Abre el `README.md` de la carpeta del componente candidato.
3. Si hay `*.examples.astro`, úsalo como referencia de API.
4. Importa desde `@sergiomediname/beacon-kit/...` y tipa con `@sergiomediname/beacon-kit/types`.
5. Solo crea un componente nuevo si ninguno cubre el caso (documenta por qué).
6. Tipografía y tokens visuales: variables CSS `--tk-*` (skill `css-tokens`). El consumidor las redefine; no parchees el CSS del kit.

## No hacer

- Duplicar ProductCard / ArticleCard / Cta / Pill / Grid / Menu / Breadcrumb / DefaultLayout.
- Inventar props distintas a las tipadas sin actualizar `src/types`.
- Usar aliases internos del paquete (`@assets`, `@utils`) desde el consumidor.
- Cambiar el look de un sitio editando `main.css` o `_variables.scss` del kit.

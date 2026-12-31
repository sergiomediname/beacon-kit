---
name: js-modern
description: JavaScript y TypeScript del kit @sergiomediname/beacon-kit — ES modules, tipos en src/types y scripts de cliente mínimos. Úsalo al escribir JS/TS del paquete o del consumidor Astro.
---

# JavaScript y TypeScript del kit

Aplica al escribir o tocar JS/TS de `@sergiomediname/beacon-kit` o del proyecto Astro que lo consume.

El cliente usa JS solo cuando HTML o CSS no bastan (ver regla `js-minimal`). Hoy el único script de interfaz del kit es el menú (`src/components/navigation/menu.astro`).

## Módulos y tipos

- El paquete es ESM (`"type": "module"`).
- Las utilidades públicas se importan desde los `exports`: `@sergiomediname/beacon-kit/utils/schema`, `.../isoDate`, `.../icons`, `.../isAmazon`.
- Los contratos viven en `src/types/` y se importan desde `@sergiomediname/beacon-kit/types`.
- Los componentes Astro hacen `export type Props = …`.
- El consumidor no usa aliases internos (`@assets`, `@utils`) ni importa ficheros sueltos de `src/types`.

## Estilo

- `const` por defecto; `let` solo si hay reasignación.
- Funciones flecha, destructuring, optional chaining (`?.`) y `??`.
- Comparaciones estrictas (`===`).
- Tipar props y utilidades con los tipos públicos. Evita `any`.
- En scripts de cliente, consulta el DOM una vez y enlaza listeners una vez (`data-tk-menu-ready` en el menú).

## Script de cliente del menú

- Un solo `[data-tk-menu]` por página: `querySelector`.
- El estado visible lo marcan clases (`tk:nav--open`, `tk:menu__item--open`); el script actualiza `aria-expanded` y `aria-label`.
- En desktop el submenú abre con hover / `:focus-within`; el JS cubre el drawer y el toggle móvil.
- Escape cierra drawer y submenús en cualquier viewport.

## No hacer

- Añadir JS para abrir/cerrar lo que `details`/`summary`, `:hover` o `:focus-within` ya resuelven (FAQ acordeón, submenú desktop).
- Reimplementar detección Amazon, schema, fechas ISO o iconos: usa las utilidades del kit.
- Documentar o copiar APIs de otros stacks (Stencil, Catalyst, etc.) en este paquete.

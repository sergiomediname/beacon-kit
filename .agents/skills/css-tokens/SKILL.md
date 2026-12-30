---
name: css-tokens
description: Tokens CSS `--tk-*` del esqueleto @sergiomediname/beacon-kit — defaults de tipografía redefinibles. El kit no trae diseño; el consumidor tematiza.
---

# Tokens CSS `--tk-*`

Aplica al cambiar tipografía del esqueleto o al escribir CSS del consumidor sobre clases `tk:*`. El kit no incluye tema visual.

## Regla

Los estilos del kit usan **variables CSS** `--tk-*` en `:root` (`src/assets/scss/utils/_variables.scss`). Los valores del paquete son **defaults**. El proyecto consumidor puede sustituirlos por los que quiera.

Lista y tabla: `README.md` del paquete → Estilos.

## Cómo tematizar (proyecto consumidor)

Carga `main.css` y redefine después:

```css
:root {
  --tk-font-bold: 700;
  --tk-headline-1--font-size: 2.5rem;
}
```

## Cómo escribir estilos del kit

- Consume el token: `font-size: var(--tk-headline-2--font-size)`.
- Si hace falta un valor nuevo compartido, decláralo como `--tk-*` en `_variables.scss`.
- Compila SCSS a `src/assets/css/main.css` con `sass:watch`. Ese es el archivo que exporta el paquete (`./styles/main.css`).
- `sass:build` escribe `src/assets/css/main.min.css` comprimido; el paquete no lo exporta.

## No hacer

- Editar `main.css` o `_variables.scss` del kit para el look de un sitio concreto: redefine en el consumidor.
- Hardcodear un valor que ya tiene token `--tk-*`.
- Inventar otro prefijo de token.

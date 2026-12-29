---
name: css-tokens
description: Tokens CSS `--tk-*` de @sergiomediname/beacon-kit — defaults redefinibles por el consumidor. Usar al tematizar, cambiar tipografía o escribir estilos del kit.
---

# Tokens CSS `--tk-*`

Aplica al cambiar aspecto visual del kit (tipografía, pesos) o al escribir SCSS/CSS que consuma esos valores.

## Regla

Los estilos del kit usan **variables CSS** `--tk-*` en `:root` (`src/assets/scss/utils/_variables.scss`). Los valores del paquete son **defaults**. El proyecto consumidor puede sustituirlos por los que quiera.

Lista y tabla: `packages/README.md` → Estilos.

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
- Compila SCSS a `src/assets/css/main.css` (`sass:watch` / `sass:build`).

## No hacer

- Editar `main.css` o `_variables.scss` del kit para el look de un sitio concreto: redefine en el consumidor.
- Hardcodear un valor que ya tiene token `--tk-*`.
- Inventar otro prefijo de token.

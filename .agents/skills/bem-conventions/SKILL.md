---
name: bem-conventions
description: Convención BEM (Block Element Modifier) para nombrar clases CSS — reglas y ejemplos. El CSS compilado usa selectores planos.
---

# BEM — cuándo aplica

Aplica al nombrar clases CSS/SCSS en componentes o plantillas nuevas (HTML y selectores). El CSS compilado usa selectores planos. Algunos SCSS del kit anidan con `&__elemento`; al compilar quedan como `.bloque__elemento`.

## Qué es BEM

| Patrón                  | Sintaxis                         | Ejemplo               |
| ----------------------- | -------------------------------- | --------------------- |
| Bloque                  | `.bloque`                        | `.card`               |
| Elemento                | `.bloque__elemento`              | `.card__title`        |
| Modificador de bloque   | `.bloque--modificador`           | `.card--elevated`     |
| Modificador de elemento | `.bloque__elemento--modificador` | `.card__title--large` |
| Nombres compuestos      | `.nombre-bloque`                 | `.user-profile`       |

En el CSS compilado, los selectores son **planos (flat)**: cada clase BEM es un selector independiente. En SCSS se admite anidar con `&__elemento` o `&--modificador` si el resultado compilado sigue siendo un selector de clase BEM. No anides por jerarquía del DOM (`.card .title`).

## Convención de nombres

- Nombres que revelen **propósito** en la interfaz, no el estilo aplicado (salvo modificadores: `small`, `large`, etc.).
- Sé específico para transmitir intención, general para permitir reutilización.
- Modificadores explícitos, no abiertos a interpretación.
- La estructura del DOM no tiene que coincidir con la de las clases.

### Sintaxis

✅ `.block`, `.block__element`, `.block__element--modifier`, `.block--modifier`

🚫 `.block_element` (falta `__`), `.block__element-modifier` (falta `--`)

## Reglas generales

- Estilos por clases (nada de IDs en CSS). Los `id` de HTML (`aria-controls`, anclas) sí se usan cuando hace falta.
- Sin estilos por nombre de etiqueta ni por jerarquía del DOM, salvo resets estructurales ya presentes en el kit (por ejemplo tipografía de `h1`–`h6`).
- Una responsabilidad conceptual por bloque.
- Elementos no existen fuera de su bloque.
- kebab-case en nombres compuestos; `__` bloque/elemento; `--` modificador.
- Evita abreviaciones poco universales.

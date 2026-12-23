---
name: bem-conventions
description: Convención BEM (Block Element Modifier) para nombrar clases CSS — reglas y ejemplos. Selectores planos, sin anidación.
---

# BEM — cuándo aplica

Aplica al nombrar clases CSS/SCSS en componentes o plantillas nuevas (HTML y selectores). Selectores planos, sin anidación.

## Qué es BEM

| Patrón                  | Sintaxis                         | Ejemplo               |
| ----------------------- | -------------------------------- | --------------------- |
| Bloque                  | `.bloque`                        | `.card`               |
| Elemento                | `.bloque__elemento`              | `.card__title`        |
| Modificador de bloque   | `.bloque--modificador`           | `.card--elevated`     |
| Modificador de elemento | `.bloque__elemento--modificador` | `.card__title--large` |
| Nombres compuestos      | `.nombre-bloque`                 | `.user-profile`       |

Todos los selectores son **planos (flat)**: sin `&` ni nesting de SCSS/CSS. Cada clase es un selector independiente.

## Convención de nombres

- Nombres que revelen **propósito** en la interfaz, no el estilo aplicado (salvo modificadores: `small`, `large`, etc.).
- Sé específico para transmitir intención, general para permitir reutilización.
- Modificadores explícitos, no abiertos a interpretación.
- La estructura del DOM no tiene que coincidir con la de las clases.

### Sintaxis

✅ `.block`, `.block__element`, `.block__element--modifier`, `.block--modifier`

🚫 `.block_element` (falta `__`), `.block__element-modifier` (falta `--`)

## Reglas generales

- Solo clases (nada de IDs).
- Sin estilos por nombre de etiqueta ni por jerarquía del DOM.
- Una responsabilidad conceptual por bloque.
- Elementos no existen fuera de su bloque.
- kebab-case en nombres compuestos; `__` bloque/elemento; `--` modificador.
- Evita abreviaciones poco universales.

# Grid / GridItem

## Para qué sirve

Lista semántica para grids de cards u otros ítems repetidos. `Grid` es el contenedor (`<ul>`); `GridItem` cada celda (`<li>`).

## Variantes

Ninguna en props: el layout visual lo define CSS (`tk:grid`, `tk:grid__item`).

## Props

Sin props. Solo slots.

| Componente | Slot    | Uso                   |
| ---------- | ------- | --------------------- |
| `Grid`     | default | Uno o más `GridItem`  |
| `GridItem` | default | Card u otro contenido |

## Ejemplo

```astro
---
import Grid from '@sergiomediname/beacon-kit/common/grid';
import GridItem from '@sergiomediname/beacon-kit/common/grid-item';
import ProductCard from '@sergiomediname/beacon-kit/products/product-card';
---

<Grid>
  {products.map((product) => (
    <GridItem>
      <ProductCard {...product} />
    </GridItem>
  ))}
</Grid>
```

## Reglas de diseño

- Prefijo BEM: `tk:grid`, `tk:grid__item`.
- `tk:no-typo` en el `<ul>` evita estilos tipográficos de lista no deseados.
- Columnas/gaps se controlan en SCSS del toolkit o del proyecto.

## SEO

- Usar lista (`ul`/`li`) ayuda a agrupar ítems relacionados; no afecta ranking por sí solo.
- Cada card dentro debe tener sus propios enlaces e `alt` correctos.

## Restricciones

- Importar como `@sergiomediname/beacon-kit/common/grid` y `@sergiomediname/beacon-kit/common/grid-item`.
- No anidar `Grid` dentro de `GridItem` sin necesidad.
- No sustituir por `div`s sueltos si el contenido es una colección homogénea.
- Siempre emparejar `Grid` + `GridItem` (no meter cards sueltas como hijos directos si esperas estilos de ítem).

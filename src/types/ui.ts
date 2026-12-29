/** Atributos extra de un enlace (tracking, `data-*`, etc.). */
export type LinkAttrs = Record<string, string>;

/** Props del CTA (enlace con aspecto de botón). */
export interface CtaProps {
  /** URL de destino. */
  href: string;
  /** Atributo `title` del enlace. */
  title: string;
  /** Clases extra (BEM del bloque padre). */
  class?: string;
  /** Atributos extra del enlace (tracking, `data-*`, etc.). Amazon pisa `target` y `rel`. */
  attrs?: LinkAttrs;
}

/** Props de la pastilla visual. */
export interface PillProps {
  /** Clases extra (BEM del bloque padre). */
  class?: string;
}

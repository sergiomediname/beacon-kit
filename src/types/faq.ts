/**
 * Props del bloque de preguntas frecuentes.
 * `Faq` se usa con `FaqItem`. `FaqDetails` se usa con `FaqDetailsItem`.
 */
export interface FaqProps {
  /** Título visible de la sección (`h2`). Si falta, no se pinta el heading. */
  title?: string;
  /**
   * Etiqueta accesible del `<section>`.
   * Si falta, usa `title` o `Preguntas frecuentes`.
   */
  ariaLabel?: string;
}

/**
 * Props de un ítem de FAQ.
 * `FaqItem` va dentro de `Faq`. `FaqDetailsItem` va dentro de `FaqDetails`.
 * La respuesta va en el slot default: puede llevar enlaces internos u otro HTML.
 */
export interface FaqItemProps {
  /** Texto de la pregunta. Alimenta `itemprop="name"` del microdata `Question`. */
  question: string;
}

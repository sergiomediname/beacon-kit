/** Props del bloque de preguntas frecuentes (`Faq` y `FaqDetails`). */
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
 * Props de un ítem de FAQ (`FaqItem` y `FaqDetailsItem`).
 * La respuesta va en el slot default: puede llevar enlaces internos u otro HTML.
 */
export interface FaqItemProps {
  /** Texto de la pregunta. Alimenta `itemprop="name"` del microdata `Question`. */
  question: string;
}

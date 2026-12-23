/** Imagen de un artículo. */
export interface ArticleImage {
  /** URL de la imagen. */
  src: string;
  /** Texto alternativo accesible. */
  alt: string;
  /** Title del `<img>`; opcional. */
  title?: string;
}

/** Props de la card de artículo. */
export interface ArticleCardProps {
  /** Título del artículo. */
  title: string;
  /** Descripción del artículo. */
  description: string;
  /** Imagen del artículo. */
  image: ArticleImage;
  /** Enlace de destino. */
  link: string;
  /** Texto del botón de ver más. Si falta, no se renderiza el CTA. */
  buttonLabel?: string;
  /** Etiqueta de la pill. */
  pill?: string;
}

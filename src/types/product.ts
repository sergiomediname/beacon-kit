import type { LinkAttrs } from './ui';

/** Imagen de un producto. */
export interface ProductImage {
  /** URL de la imagen. */
  src: string;
  /** Texto alternativo accesible. */
  alt: string;
  /** Title del `<img>`; opcional. */
  title?: string;
}

/** Enlace de destino del producto. */
export interface ProductLink {
  /** URL de destino. */
  href: string;
  /** Title accesible del enlace. */
  title?: string;
  /** Atributos de tracking; se aplican a todos los enlaces de la card. */
  attrs?: LinkAttrs;
}

/** Props de la card de producto. */
export interface ProductCardProps {
  /** Título del producto (también se usa como title de los enlaces). */
  title: string;
  /** Imagen de la card. Si no pasas `title`, se reutiliza el título del producto. */
  image?: ProductImage;
  /** Descripción corta del producto. */
  description: string;
  /** Enlace de destino (Amazon, amzn.to, link.amazon u otro enlace). */
  link: ProductLink;
  /** Texto de la pastilla sobre la imagen (ej. "Oferta"). */
  pill?: string;
  /** Texto del botón de ver más. Si falta, no se renderiza el CTA. */
  buttonLabel?: string;
}

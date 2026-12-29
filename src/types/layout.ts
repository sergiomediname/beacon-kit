import type { ContentType, TwitterCard } from './content';

/** Relación HTML del icono. */
export type SiteIconRel = 'icon' | 'apple-touch-icon';

/** Icono del sitio (favicon o apple-touch-icon). */
export interface SiteIcon {
  /**
   * Medida HTML `sizes`: `16x16`, `32x32`, `180x180` o `any` (SVG).
   * Si falta, el `<link>` se emite sin `sizes`.
   */
  size?: string;
  /** URL del archivo. */
  href: string;
  /** MIME opcional. Si falta, se infiere de la extensión. */
  type?: string;
  /** `icon` (default) o `apple-touch-icon`. */
  rel?: SiteIconRel;
}

/** Atributos listos para un `<link>` de icono. */
export interface SiteIconLink {
  /** Relación HTML del icono. */
  rel: SiteIconRel;
  /** URL del archivo. */
  href: string;
  /** Valor del atributo `sizes`. */
  sizes?: string;
  /** MIME del archivo. */
  type?: string;
}

/** Datos del sitio web. */
export interface SiteInfo {
  /** Nombre del sitio web. */
  name: string;
  /** Descripción del sitio web. */
  description: string;
  /** URL del sitio web. */
  url: string;
  /** Iconos del sitio. Cada ítem genera un `<link>` en el `<head>`. */
  icons?: SiteIcon[];
}

/** Meta tags de la página. */
export interface PageMeta {
  /** Título de la meta de la página. */
  title: string;
  /** Descripción meta de la página. */
  description: string;
  /** Imagen de la meta de la página. */
  image: string;
  /** Fecha de la meta de la página. */
  date: string;
  /** Fecha de modificación de la meta de la página. */
  lastmod: string;
  /**
   * Tipo de Twitter Card.
   * Default `summary_large_image`. Usa `summary` para miniatura cuadrada.
   */
  twitterCard?: TwitterCard;
}

/** Props del layout por defecto. */
export interface DefaultLayoutProps {
  /** Sitio web. */
  site: SiteInfo;
  /** Título de la página. */
  title: string;
  /** Meta tags de la página. */
  meta: PageMeta;
  /** Indica si la página es una página 404. */
  is404?: boolean;
  /**
   * Tipo de contenido de la página.
   * Define el schema JSON-LD y `og:type`: `'article'` → `article`; `'page'` y `'product'` → `website`.
   */
  contentType?: ContentType;
}

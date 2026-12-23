import type { ContentType } from './content';

/** Datos del sitio web. */
export interface SiteInfo {
  /** Nombre del sitio web. */
  name: string;
  /** Descripción del sitio web. */
  description: string;
  /** URL del sitio web. */
  url: string;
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
  /** Tipo de contenido de la página. */
  contentType?: ContentType;
}

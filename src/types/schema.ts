import type { ContentType } from './content';

/** Datos de entrada para generar el schema JSON-LD. */
export interface SchemaInput {
  /** URL del sitio. */
  siteUrl: string;
  /** Nombre del sitio. */
  siteName: string;
  /** Descripción del sitio. */
  siteDescription: string;
  /** Tipo de contenido. `'article'` emite `Article`; el resto, `WebPage`. */
  type: ContentType;
  /** URL de la página. */
  url: string;
  /** Título de la página. */
  title: string;
  /** Descripción de la página. */
  description: string;
  /** Fecha de publicación. */
  date: string;
  /** Fecha de modificación. */
  lastmod: string;
}

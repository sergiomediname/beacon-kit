import type { ContentType } from './content';

/** Tipo schema.org del autor de un artículo. */
export type SchemaAuthorType = 'Person' | 'Organization';

/** Autor de un artículo para JSON-LD. */
export interface SchemaAuthor {
  /** Nombre del autor. */
  name: string;
  /** URL que identifica al autor (perfil, bio o página de la organización). */
  url?: string;
  /**
   * `Person` (default) u `Organization`.
   * Usa `Organization` si firma una redacción o marca, no una persona.
   */
  type?: SchemaAuthorType;
}

/** Datos de entrada para generar el schema JSON-LD. */
export interface SchemaInput {
  /** URL del sitio. */
  siteUrl: string;
  /** Nombre del sitio. */
  siteName: string;
  /** Descripción del sitio. */
  siteDescription: string;
  /** Logo de la organización. */
  siteLogo?: string;
  /** Nombre alternativo del sitio u organización. */
  siteAlternateName?: string | string[];
  /** Perfiles u otras URLs que identifican a la organización. */
  siteSameAs?: string[];
  /** Home del sitio. En la home se emiten `WebSite` y `Organization`. */
  isHome?: boolean;
  /** Tipo de contenido. `'article'` emite `Article`; el resto, `WebPage`. */
  type: ContentType;
  /** URL de la página. */
  url: string;
  /** Título de la página. En artículos alimenta `headline`. */
  title: string;
  /** Descripción de la página. */
  description: string;
  /** Imagen representativa del artículo. */
  image?: string;
  /** Fecha de publicación. */
  date: string;
  /** Fecha de modificación. */
  lastmod: string;
  /** Autor o autores del artículo. Si falta, el autor es la organización. */
  author?: SchemaAuthor | SchemaAuthor[];
}

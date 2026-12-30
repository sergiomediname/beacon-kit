import type { BreadcrumbItem } from './breadcrumb';
import type { ContentType } from './content';
import type { MetaDate } from './layout';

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

/** Ítem visible en una página de colección (JSON-LD `ListItem`). */
export interface SchemaCollectionItem {
  /** URL absoluta del ítem. */
  url: string;
  /** Nombre o título del ítem. */
  name?: string;
  /** Imagen representativa. URL absoluta. */
  image?: string;
}

/**
 * Paginación de un listado por ruta (`/blog/2`, `/blog/page/2`…).
 * `currentPage` es 1-based, como en `paginate()` de Astro.
 */
export interface SchemaPagination {
  /** Página actual (1 = primera). */
  currentPage: number;
  /** Ítems por página. Sirve para continuar `position` en las páginas siguientes. */
  pageSize: number;
  /** Total de ítems de la colección, no solo los de esta página. */
  totalItems: number;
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
  /**
   * Tipo de contenido.
   * `'article'` emite `Article`; `'collection'`, `CollectionPage`; el resto, `WebPage`.
   */
  type: ContentType;
  /** URL de la página. */
  url: string;
  /**
   * Título SEO de la página (`meta.title`).
   * En artículos alimenta `headline`; en el resto, `name`.
   */
  title: string;
  /** Descripción de la página. */
  description: string;
  /** Imagen representativa del artículo. */
  image?: string;
  /** Fecha de publicación. Texto parseable o `Date`; el schema la emite en ISO 8601. */
  date: MetaDate;
  /** Fecha de modificación. Texto parseable o `Date`; el schema la emite en ISO 8601. */
  lastmod: MetaDate;
  /** Autor o autores del artículo. Si falta, el autor es la organización con su `@id`. */
  author?: SchemaAuthor | SchemaAuthor[];
  /** Ítems visibles en esta página (`contentType: 'collection'`). Sin ítems no se emite `ItemList`. */
  collectionItems?: SchemaCollectionItem[];
  /**
   * Paginación del listado. Si falta, se trata como página 1
   * y `numberOfItems` es la cantidad de `collectionItems`.
   */
  pagination?: SchemaPagination;
  /**
   * Migas de pan de la página. Si hay ítems, se emite `BreadcrumbList`.
   * El JSON-LD copia `link.href` tal cual: para schema, usa URL absoluta.
   * En la última miga, si falta `link`, `item` usa la URL de la página.
   */
  breadcrumbs?: BreadcrumbItem[];
}

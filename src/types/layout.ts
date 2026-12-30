import type { BreadcrumbItem } from './breadcrumb';
import type { ContentType, TwitterCard } from './content';
import type { SchemaAuthor, SchemaCollectionItem, SchemaPagination } from './schema';

/** Fecha de meta o schema: texto parseable o `Date` (p. ej. colecciones de Astro). */
export type MetaDate = string | Date;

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
  /** URL absoluta del sitio web. Base de canonical, `og:url` y del JSON-LD. */
  url: string;
  /**
   * Logo de la organización para JSON-LD.
   * URL absoluta. Google pide mínimo 112×112 px.
   */
  logo?: string;
  /** Nombre alternativo del sitio u organización (siglas, nombre corto). */
  alternateName?: string | string[];
  /** Perfiles u otras URLs que identifican a la organización (`sameAs`). */
  sameAs?: string[];
  /** Iconos del sitio. Cada ítem genera un `<link>` en el `<head>`. */
  icons?: SiteIcon[];
}

/** Meta tags de la página. */
export interface PageMeta {
  /**
   * Título SEO (`meta_title`).
   * Alimenta Open Graph, Twitter y el JSON-LD (`Article.headline`, `WebPage.name`, `CollectionPage.name`).
   */
  title: string;
  /** Descripción meta de la página. */
  description: string;
  /**
   * Imagen Open Graph / Twitter / schema.
   * URL absoluta. Si falta o está vacía, no se emiten `og:image` ni `twitter:image`.
   */
  image?: string;
  /**
   * Fecha de publicación.
   * Texto parseable o `Date`. El layout la emite en ISO 8601.
   */
  date: MetaDate;
  /**
   * Fecha de modificación.
   * Texto parseable o `Date`. El layout la emite en ISO 8601.
   */
  lastmod: MetaDate;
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
  /** Título del documento (`<title>`). El JSON-LD usa `meta.title`. */
  title: string;
  /** Meta tags de la página. */
  meta: PageMeta;
  /** Indica si la página es una página 404. */
  is404?: boolean;
  /**
   * Tipo de contenido de la página.
   * Define el schema JSON-LD y `og:type`: `'article'` → `article`; `'page'`, `'product'` y `'collection'` → `website`.
   */
  contentType?: ContentType;
  /**
   * Home del sitio. Si falta, el layout usa `Astro.url.pathname === '/'`.
   * En la home el JSON-LD incluye `WebSite` y `Organization`.
   * `about` solo en `WebPage` y `CollectionPage`; `Article` no lo lleva.
   */
  isHome?: boolean;
  /**
   * Autor o autores del artículo (`contentType: 'article'`).
   * `type` default `Person`; usa `Organization` para una redacción.
   * Si falta, el schema usa la organización del sitio con su `@id`.
   */
  author?: SchemaAuthor | SchemaAuthor[];
  /**
   * Ítems visibles en esta página (`contentType: 'collection'`).
   * Cada `url` debe ser absoluta. Alimentan el `ItemList` del JSON-LD.
   */
  collectionItems?: SchemaCollectionItem[];
  /**
   * Paginación del listado por ruta (`/blog/2`, `/blog/page/2`…).
   * `currentPage` es 1-based. Si falta, el schema trata el listado como página 1.
   */
  pagination?: SchemaPagination;
  /**
   * Migas de pan de la página. Alimentan el `BreadcrumbList` del JSON-LD en el `<head>`.
   * El markup visible sigue en el componente `Breadcrumb`, dentro del contenido.
   * Cada `link.href` debe ser absoluta para el schema. Sin ítems no se emite `BreadcrumbList`.
   * En la última miga, si falta `link`, el JSON-LD usa la misma URL que el canonical.
   */
  breadcrumbs?: BreadcrumbItem[];
}

import type {
  BreadcrumbItem,
  SchemaAuthor,
  SchemaCollectionItem,
  SchemaInput,
  SchemaPagination,
} from '../types';
import toIsoDate from './isoDate';

const authorNode = (author: SchemaAuthor) => ({
  '@type': author.type ?? 'Person',
  name: author.name,
  ...(author.url ? { url: author.url } : {}),
});

const collectionItemNode = (item: SchemaCollectionItem, position: number) => ({
  '@type': 'ListItem',
  position,
  url: item.url,
  ...(item.name ? { name: item.name } : {}),
  ...(item.image ? { image: item.image } : {}),
});

const breadcrumbItemNode = (item: BreadcrumbItem, position: number, pageUrl?: string) => {
  const href = item.link?.href || pageUrl;

  return {
    '@type': 'ListItem',
    position,
    name: item.label,
    ...(href ? { item: href } : {}),
  };
};

const itemListNode = (items: SchemaCollectionItem[], pagination: SchemaPagination | undefined) => {
  const currentPage = pagination?.currentPage ?? 1;
  const pageSize = pagination?.pageSize ?? items.length;
  const start = (currentPage - 1) * pageSize;

  return {
    '@type': 'ItemList',
    numberOfItems: pagination?.totalItems ?? items.length,
    itemListElement: items.map((item, index) => collectionItemNode(item, start + index + 1)),
  };
};

/**
 * Genera el JSON-LD de la página.
 * En la home incluye `Organization` y `WebSite`.
 * `WebPage` y `CollectionPage` de la home añaden `about`. `Article` no.
 * El resto emite `Article`, `CollectionPage` o `WebPage` y referencia esos `@id`.
 * `ItemList` solo si `type` es `'collection'` y hay `collectionItems`.
 * `BreadcrumbList` solo si hay `breadcrumbs`.
 * La última miga usa `link.href` o, si falta, la URL de la página.
 * Fechas en ISO 8601; se omiten si no son válidas. `image` solo si llega.
 */
const getSchema = ({
  siteUrl,
  siteName,
  siteDescription,
  siteLogo,
  siteAlternateName,
  siteSameAs,
  isHome = false,
  type,
  url,
  title,
  description,
  image,
  date,
  lastmod,
  author,
  collectionItems,
  pagination,
  breadcrumbs,
}: SchemaInput) => {
  const siteId = siteUrl.replace(/\/$/, '');
  const organizationId = `${siteId}/#organization`;
  const websiteId = `${siteId}/#website`;
  const datePublished = toIsoDate(date);
  const dateModified = toIsoDate(lastmod) ?? datePublished;
  const schema: Record<string, unknown>[] = [];

  if (isHome) {
    schema.push(
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': organizationId,
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        ...(siteAlternateName ? { alternateName: siteAlternateName } : {}),
        ...(siteLogo ? { logo: siteLogo } : {}),
        ...(siteSameAs?.length ? { sameAs: siteSameAs } : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: siteName,
        description: siteDescription,
        inLanguage: 'es-ES',
        publisher: { '@id': organizationId },
        ...(siteAlternateName ? { alternateName: siteAlternateName } : {}),
      },
    );
  }

  switch (type) {
    case 'article':
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: title,
        description,
        inLanguage: 'es-ES',
        ...(image ? { image } : {}),
        mainEntityOfPage: url,
        ...(datePublished ? { datePublished } : {}),
        ...(dateModified ? { dateModified } : {}),
        author: author
          ? Array.isArray(author)
            ? author.map(authorNode)
            : authorNode(author)
          : {
              '@type': 'Organization',
              '@id': organizationId,
              name: siteName,
              url: siteUrl,
            },
        publisher: {
          '@type': 'Organization',
          '@id': organizationId,
          name: siteName,
          url: siteUrl,
          ...(siteLogo ? { logo: siteLogo } : {}),
        },
        isPartOf: { '@id': websiteId },
      });
      break;
    case 'collection':
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'es-ES',
        isPartOf: { '@id': websiteId },
        ...(isHome ? { about: { '@id': organizationId } } : {}),
        publisher: { '@id': organizationId },
        ...(collectionItems?.length
          ? { mainEntity: itemListNode(collectionItems, pagination) }
          : {}),
      });
      break;
    default:
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'es-ES',
        isPartOf: { '@id': websiteId },
        ...(isHome ? { about: { '@id': organizationId } } : {}),
        publisher: { '@id': organizationId },
      });
      break;
  }

  if (breadcrumbs?.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) =>
        breadcrumbItemNode(item, index + 1, index === breadcrumbs.length - 1 ? url : undefined),
      ),
    });
  }

  return schema;
};

export default getSchema;

import type { SchemaAuthor, SchemaInput } from '../types';

const authorNode = (author: SchemaAuthor) => ({
  '@type': author.type ?? 'Person',
  name: author.name,
  ...(author.url ? { url: author.url } : {}),
});

/**
 * Genera el JSON-LD de la página.
 * En la home incluye `Organization`, `WebSite` y `WebPage` con `about`.
 * El resto emite `Article` o `WebPage` y referencia esos `@id`.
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
}: SchemaInput) => {
  const siteId = siteUrl.replace(/\/$/, '');
  const organizationId = `${siteId}/#organization`;
  const websiteId = `${siteId}/#website`;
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
        datePublished: date,
        dateModified: lastmod,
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

  return schema;
};

export default getSchema;

import type { SchemaInput } from '../types';

const getSchema = ({
  siteUrl,
  siteName,
  siteDescription,
  type,
  url,
  title,
  description,
  date,
  lastmod,
}: SchemaInput) => {
  const schema: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': siteUrl,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: 'es-ES',
      publisher: {
        '@id': `${siteUrl}#organization`,
      },
    },
  ];

  switch (type) {
    case 'article':
      schema.push({
        '@type': 'Article',
        '@id': `${url}#article`,
        url: url,
        name: title,
        description: description,
        inLanguage: 'es-ES',
        dateCreated: date,
        dateModified: lastmod,
        datePublished: date,
        isPartOf: {
          '@id': `${siteUrl}#website`,
        },
      });
      break;
    default:
      schema.push({
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url: url,
        name: title,
        description: description,
        inLanguage: 'es-ES',
        isPartOf: {
          '@id': `${siteUrl}#website`,
        },
      });
      break;
  }

  return schema;
};

export default getSchema;

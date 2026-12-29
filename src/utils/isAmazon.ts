// AMAZON LINKS:
// https://amzn.to/XXXXXXXX
// https://link.amazon/XXXXXXXX
// https://www.amazon.es/XXXXXXXX
// Cubre amzn.to, link.amazon y amazon.<tld> (con o sin www), paths con guiones/% y query
const AMAZON_PATTERN =
  /^https?:\/\/(?:www\.)?(?:amazon\.[a-z.]{2,6}\/.+|amzn\.to\/[A-Za-z0-9]+|link\.amazon\/[A-Za-z0-9]+)/i;

const AMAZON_LINK_ATTRS = {
  target: '_blank',
  rel: 'noopener noreferrer nofollow sponsored',
} as const;

/**
 * Comprueba si un enlace es de Amazon.
 * @param link - El enlace a comprobar.
 * @returns `true` si el enlace es de Amazon, `false` en caso contrario.
 */
const isAmazonLink = (link: string) => AMAZON_PATTERN.test(link);

/**
 * Devuelve los atributos de un enlace Amazon, o un objeto vacío si no lo es.
 * @param link - El enlace a comprobar.
 */
const getAmazonLinkAttrs = (link: string) => (isAmazonLink(link) ? AMAZON_LINK_ATTRS : {});

/**
 * Combina atributos de tracking con los de Amazon.
 * Amazon va al final para conservar `target` y `rel`.
 * @param link - El enlace de destino.
 * @param attrs - Atributos extra (tracking, `data-*`, etc.).
 */
const getLinkAttrs = (link: string, attrs: Record<string, string> = {}) => ({
  ...attrs,
  ...getAmazonLinkAttrs(link),
});

export { isAmazonLink, getAmazonLinkAttrs, getLinkAttrs };

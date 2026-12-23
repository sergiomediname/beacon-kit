// AMAZON LINKS:
// https://amzn.to/XXXXXXXX
// https://www.amazon.es/XXXXXXXX
// Cubre amzn.to y amazon.<tld> (con o sin www), paths con guiones/% y query
const AMAZON_PATTERN = /^https?:\/\/(?:www\.)?(?:amazon\.[a-z.]{2,6}\/.+|amzn\.to\/[A-Za-z0-9]+)/i;

/**
 * Comprueba si un enlace es de Amazon.
 * @param link - El enlace a comprobar.
 * @returns `true` si el enlace es de Amazon, `false` en caso contrario.
 */
const isAmazonLink = (link: string) => AMAZON_PATTERN.test(link);

export { isAmazonLink };

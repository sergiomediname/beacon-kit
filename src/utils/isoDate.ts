import type { MetaDate } from '../types';

/**
 * Convierte una fecha a ISO 8601 (`toISOString`, UTC con `Z`).
 * Acepta `string` parseable o `Date`. Devuelve `undefined` si falta o no es válida.
 * Lo usan `DefaultLayout` (`article:*`) y `getSchema` (`datePublished` / `dateModified`).
 */
const toIsoDate = (value: MetaDate | undefined): string | undefined => {
  if (value instanceof Date) {
    return Number.isNaN(value.valueOf()) ? undefined : value.toISOString();
  }

  if (typeof value !== 'string' || value.trim() === '') return undefined;

  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? undefined : parsed.toISOString();
};

export default toIsoDate;

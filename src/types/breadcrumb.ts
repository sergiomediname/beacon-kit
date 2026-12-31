import type { MenuLink } from './menu';

/** Ítem de la miga de pan. */
export interface BreadcrumbItem {
  /** Texto visible del ítem. */
  label: string;
  /**
   * Destino del ítem. Opcional en el último (página actual).
   * Si falta en un ítem intermedio, se renderiza como texto sin enlace.
   * El JSON-LD del layout copia `href` tal cual: para schema, usa URL absoluta.
   * En la última miga, si falta `link`, el schema usa la URL de la página.
   */
  link?: MenuLink;
}

/** Props del componente de migas de pan. */
export interface BreadcrumbProps {
  /** Lista ordenada de migas (raíz → página actual). */
  items: BreadcrumbItem[];
  /** Etiqueta accesible del `<nav>`. Default: `Migas de pan`. */
  ariaLabel?: string;
}

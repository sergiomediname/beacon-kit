/** Enlace de un ítem de menú. */
export interface MenuLink {
  /** URL del enlace. */
  href: string;
  /** Title accesible del enlace. */
  title: string;
}

/** Ítem hoja (sin submenú). */
export interface MenuLeaf {
  /** Texto visible del ítem. */
  label: string;
  /** Destino del ítem. */
  link: MenuLink;
}

/** Ítem del menú (opcionalmente con un nivel de hijos). */
export interface MenuItem {
  /** Texto visible del ítem. */
  label: string;
  /** Destino del ítem. */
  link: MenuLink;
  /** Subítems de un solo nivel (opcional). */
  children?: MenuLeaf[];
}

/** Props del menú de navegación. */
export interface MenuProps {
  /** Lista de ítems del menú. */
  items: MenuItem[];
}

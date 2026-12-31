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

/** Ítem con submenú: el padre puede tener URL o solo abrir los hijos. */
export interface MenuBranch {
  /** Texto visible del ítem. */
  label: string;
  /** Destino del padre. Si falta, el padre se pinta como botón. */
  link?: MenuLink;
  /** Subítems de un solo nivel. */
  children: MenuLeaf[];
}

/** Ítem del menú. Sin `children` exige `link`. Con `children`, `link` es opcional. */
export type MenuItem = MenuLeaf | MenuBranch;

/** Props del menú de navegación. */
export interface MenuProps {
  /** Lista de ítems del menú. */
  items: MenuItem[];
}

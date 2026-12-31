import type { SiteIcon, SiteIconLink } from '../types';

const ICON_MIME: Record<string, string> = {
  svg: 'image/svg+xml',
  png: 'image/png',
  ico: 'image/x-icon',
  webp: 'image/webp',
  gif: 'image/gif',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
};

const resolveIconType = (icon: SiteIcon) => {
  if (icon.type) return icon.type;
  const path = icon.href.split(/[?#]/, 1)[0] ?? '';
  const ext = path.includes('.') ? path.slice(path.lastIndexOf('.') + 1).toLowerCase() : '';
  return ICON_MIME[ext];
};

/**
 * Normaliza `site.icons` a atributos de `<link>`.
 * Omite ítems sin `href`, aplica `rel="icon"` por defecto e infiere el MIME.
 * @param icons - Iconos declarados en el sitio.
 */
const getIconLinks = (icons: SiteIcon[] = []): SiteIconLink[] =>
  icons
    .filter((icon) => Boolean(icon?.href))
    .map((icon) => ({
      rel: icon.rel ?? 'icon',
      href: icon.href,
      sizes: icon.size,
      type: resolveIconType(icon),
    }));

export default getIconLinks;

export const PUBLIC_PATHS = [
  '/',
  '/productos/regular-fit',
  '/productos/boxy-fit',
  '/quienes-somos',
  '/contacto',
]

export function resolvePublicPath(pathname) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return PUBLIC_PATHS.includes(path) || /^\/productos(?:\/|$)/.test(path) ? path : null
}

import { useEffect, useRef, useState } from 'react'
import { BRAND } from '../config/brand'

const primaryLinks = [
  { href: '/', label: 'HOME' },
  { href: '/quienes-somos', label: 'QUIÉNES SOMOS' },
  { href: '/contacto', label: 'CONTACTO' },
]

function NavLink({ href, children, currentPath }) {
  return <a href={href} aria-current={currentPath === href ? 'page' : undefined}>{children}</a>
}

export function SiteHeader({ currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)
  const mobileNavRef = useRef(null)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    mobileNavRef.current?.querySelector('a')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <>
      <header className={`site-header ${scrolled || currentPath !== '/' ? 'site-header--solid' : ''}`}>
        <a className="site-header__brand" href="/" aria-label="EMR, ir a inicio">
          <img src={BRAND.shareLogoUrl} alt="EMR" width="500" height="500" />
        </a>
        <nav className="site-desktop-nav" aria-label="Navegación principal">
          <NavLink href="/" currentPath={currentPath}>HOME</NavLink>
          <details className="site-nav-dropdown">
            <summary aria-current={currentPath.startsWith('/productos/') ? 'page' : undefined}>PRODUCTOS</summary>
            <div className="site-nav-dropdown__panel">
              <NavLink href="/productos/regular-fit" currentPath={currentPath}>REGULAR FIT</NavLink>
              <NavLink href="/productos/boxy-fit" currentPath={currentPath}>BOXY FIT</NavLink>
            </div>
          </details>
          {primaryLinks.slice(1).map(({ href, label }) => <NavLink href={href} currentPath={currentPath} key={href}>{label}</NavLink>)}
        </nav>
        <button
          className={`site-menu-toggle ${menuOpen ? 'site-menu-toggle--open' : ''}`}
          type="button"
          ref={toggleRef}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="site-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        ><span /><span /></button>
      </header>
      {menuOpen && (
        <nav className="site-mobile-menu" id="site-mobile-navigation" ref={mobileNavRef} aria-label="Navegación móvil">
          <span className="site-mobile-menu__eyebrow">ELMACHORENACE / NAVEGACIÓN</span>
          <NavLink href="/" currentPath={currentPath}>HOME</NavLink>
          <span className="site-mobile-menu__group">PRODUCTOS</span>
          <NavLink href="/productos/regular-fit" currentPath={currentPath}>REGULAR FIT</NavLink>
          <NavLink href="/productos/boxy-fit" currentPath={currentPath}>BOXY FIT</NavLink>
          <NavLink href="/quienes-somos" currentPath={currentPath}>QUIÉNES SOMOS</NavLink>
          <NavLink href="/contacto" currentPath={currentPath}>CONTACTO</NavLink>
          <span className="site-mobile-menu__footer">QUIEBRE. RENACER. EVOLUCIÓN.</span>
        </nav>
      )}
    </>
  )
}

import { useEffect } from 'react'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ProductCollectionPage } from './pages/ProductCollectionPage'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import './site.css'

const pageTitles = {
  '/': 'ELMACHORENACE | Viste tu mejor versión',
  '/productos/regular-fit': 'Regular Fit | EMR Essential Tee',
  '/productos/boxy-fit': 'Boxy Fit | EMR Essential Tee',
  '/quienes-somos': 'Quiénes somos | ELMACHORENACE',
  '/contacto': 'Contacto | ELMACHORENACE',
}

export function PublicSite({ path }) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = pageTitles[path]
    return () => { document.title = previousTitle }
  }, [path])

  const page = path === '/'
    ? <HomePage />
    : path === '/productos/regular-fit'
      ? <ProductCollectionPage fit="regular" />
      : path === '/productos/boxy-fit'
        ? <ProductCollectionPage fit="boxy" />
        : path === '/quienes-somos'
          ? <AboutPage />
          : <ContactPage />

  return (
    <div className="emr-site">
      <a className="site-skip-link" href="#site-main">SALTAR AL CONTENIDO</a>
      <SiteHeader currentPath={path} />
      <main id="site-main">{page}</main>
      <SiteFooter />
    </div>
  )
}

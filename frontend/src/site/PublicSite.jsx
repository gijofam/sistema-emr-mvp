import { useEffect } from 'react'
import { PRODUCT_LINES } from './catalog'
import { ProductStoryPage } from './pages/ProductStoryPage'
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
  const fit = Object.keys(PRODUCT_LINES).find(key => {
    const base = PRODUCT_LINES[key].path
    return path === base || path.startsWith(base + '/')
  })
  const line = PRODUCT_LINES[fit]
  const garment = line?.garments.find(item => path === `${line.path}/${item.slug}`)
  const title = garment ? `${garment.name} · ${line.name} | EMR` : pageTitles[path] ?? 'Prenda no encontrada | EMR'
  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    return () => { document.title = previousTitle }
  }, [title])

  let page
  if (path === '/') page = <HomePage />
  else if (path === '/quienes-somos') page = <AboutPage />
  else if (path === '/contacto') page = <ContactPage />
  else if (path === line?.path) page = <ProductCollectionPage fit={fit} />
  else if (garment) page = <ProductStoryPage line={line} garment={garment} />
  else page = (
    <section className="site-page-intro">
      <h1>Prenda no encontrada</h1>
      <div className="site-button-row">
        {(line ? [line] : Object.values(PRODUCT_LINES)).map(item => (
          <a className="site-button" key={item.path} href={item.path}>Ver colección {item.name}</a>
        ))}
      </div>
    </section>
  )

  return (
    <div className="emr-site">
      <a className="site-skip-link" href="#site-main">SALTAR AL CONTENIDO</a>
      <SiteHeader currentPath={path} />
      <main id="site-main">{page}</main>
      <SiteFooter />
    </div>
  )
}

import { GarmentImage } from '../GarmentImage'
import { PRODUCT_LINES } from '../catalog'

export function ProductCollectionPage({ fit }) {
  const line = PRODUCT_LINES[fit]

  return (
    <>
      <section className="site-page-intro site-page-intro--products">
        <p className="site-eyebrow">EMR ESSENTIAL TEE / {line.name}</p>
        <h1>{line.name}</h1>
        <p>{line.intro}</p>
        <span className="site-page-intro__line">QUIEBRE <i>·</i> RENACER <i>·</i> EVOLUCIÓN</span>
      </section>
      <section className="site-product-section" aria-label={`Colección EMR ${line.name}`}>
        <div className="site-product-grid">
          {line.garments.map((garment, index) => {
            return (
              <article className={`site-product site-product--${garment.slug}`} key={garment.slug}>
                <div className="site-product__visual">
                  <span className="site-product__index">0{index + 1} / 03</span>
                  <GarmentImage garment={garment} line={line} lazy />
                  <span className="site-product__color" style={{ '--product-color': garment.color }} aria-label={`Color ${garment.name.toLowerCase()}`} />
                </div>
                <div className="site-product__copy">
                  <p>EMR ESSENTIAL TEE</p>
                  <h2>{garment.name}</h2>
                  <span>{line.name}</span>
                  <ul aria-label="Especificaciones">
                    <li>100% ALGODÓN</li><li>JERSEY 20/1</li><li>220 GSM</li>
                  </ul>
                  <a className="site-button site-button--outline" href={`${line.path}/${garment.slug}`} aria-label={`Descubre su historia, ${garment.name} ${line.name}`}>
                    Descubre su historia <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>
      <section className="site-collection-end">
        <span className="site-eyebrow">VISTE EMR, VISTE TU MEJOR VERSIÓN.</span>
        <a className="site-text-link" href={fit === 'regular' ? PRODUCT_LINES.boxy.path : PRODUCT_LINES.regular.path}>
          CONOCE TAMBIÉN {fit === 'regular' ? 'BOXY FIT' : 'REGULAR FIT'} <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  )
}

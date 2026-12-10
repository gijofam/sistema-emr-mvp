import { useState } from 'react'
import { PRODUCT_LINES } from '../catalog'

export function ProductCollectionPage({ fit }) {
  const line = PRODUCT_LINES[fit]
  const [selected, setSelected] = useState(null)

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
            const open = selected === garment.slug
            const detailId = `detalle-${fit}-${garment.slug}`
            return (
              <article className={`site-product site-product--${garment.slug}`} key={garment.slug}>
                <div className="site-product__visual">
                  <span className="site-product__index">0{index + 1} / 03</span>
                  <img src={garment.image} alt={`Polo ${garment.name} ${line.name} girando; ${line.logoPlacement.toLowerCase()}`} width="309" height="309" loading="lazy" />
                  <span className="site-product__color" style={{ '--product-color': garment.color }} aria-label={`Color ${garment.name.toLowerCase()}`} />
                </div>
                <div className="site-product__copy">
                  <p>EMR ESSENTIAL TEE</p>
                  <h2>{garment.name}</h2>
                  <span>{line.name}</span>
                  <ul aria-label="Especificaciones">
                    <li>100% ALGODÓN</li><li>JERSEY 20/1</li><li>220 GSM</li>
                  </ul>
                  <button type="button" className="site-button site-button--outline" aria-expanded={open} aria-controls={detailId} onClick={() => setSelected(open ? null : garment.slug)}>
                    {open ? 'CERRAR DETALLE' : 'CONOCER ESTA PRENDA'} <span aria-hidden="true">{open ? '−' : '↗'}</span>
                  </button>
                  <div className="site-product__detail" id={detailId} hidden={!open}>
                    <p>{garment.line}</p>
                    <p>{line.detailCopy}</p>
                    <p>{line.logoPlacement}.</p>
                  </div>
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

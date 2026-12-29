import { useCallback, useEffect, useRef, useState } from 'react'
import { PRODUCT_LINES } from '../catalog'
import { BRAND } from '../../config/brand'
import regularTrio from '../../assets/images/polo/hero/trio_regular_sin_fondo.png'
import boxyTrio from '../../assets/images/polo/hero/trio_boxy_sin_fondo.png'
import regularRenacerViews from '../../assets/images/polo/coleccion/renacer_regular_frente_espalda_sin_fondo.png'
import boxyRenacerViews from '../../assets/images/polo/coleccion/renacer_boxy_frente_espalda_sin_fondo.png'

const FITS = ['regular', 'boxy']
const TRIO_PRICE = 'S/109'
const TRIO_IMAGES = { regular: regularTrio, boxy: boxyTrio }
const preparedFits = new Map()

function prepareFit(fit) {
  if (!preparedFits.has(fit)) {
    preparedFits.set(fit, new Promise((resolve) => {
      const image = new Image()
      image.onload = resolve
      image.onerror = resolve
      image.src = TRIO_IMAGES[fit]
    }))
  }
  return preparedFits.get(fit)
}

export function HomePage() {
  const [fit, setFit] = useState('regular')
  const [manualFit, setManualFit] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const transitionRef = useRef(0)
  const autoTimerRef = useRef(null)
  const line = PRODUCT_LINES[fit]
  const message = `Hola, quiero mi TRÍO EMR en corte ${line.name} por ${TRIO_PRICE}. ¿Qué tallas tienen disponibles?`
  const sales = BRAND.whatsappSales
    ? `https://wa.me/${BRAND.whatsappSales}?text=${encodeURIComponent(message)}`
    : '/contacto'

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return undefined
    const timer = window.setTimeout(() => { void prepareFit('boxy') }, 1200)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  useEffect(() => () => { transitionRef.current += 1 }, [])

  const changeFit = useCallback(async (nextFit) => {
    if (nextFit === fit || leaving) return
    window.clearTimeout(autoTimerRef.current)
    const request = ++transitionRef.current
    await prepareFit(nextFit)
    if (request !== transitionRef.current) return
    if (reducedMotion) {
      setFit(nextFit)
      return
    }
    setLeaving(true)
    window.setTimeout(() => {
      if (request !== transitionRef.current) return
      setFit(nextFit)
      setLeaving(false)
    }, 460)
  }, [fit, leaving, reducedMotion])

  useEffect(() => {
    if (reducedMotion || manualFit) return undefined
    autoTimerRef.current = window.setTimeout(() => { void changeFit(fit === 'regular' ? 'boxy' : 'regular') }, 4000)
    return () => window.clearTimeout(autoTimerRef.current)
  }, [changeFit, fit, reducedMotion, manualFit])

  return (
    <>
      <section className="site-hero" aria-labelledby="site-hero-title">
        <div className="site-hero__copy">
          <p className="site-eyebrow">ELMACHORENACE / COLECCIÓN ESENCIAL</p>
          <h1 id="site-hero-title">EMR <span>ESSENTIAL TEE</span></h1>
          <div className="site-hero__fit-switch" role="group" aria-label="Seleccionar corte">
            {FITS.map((option, index) => (
              <button className={option === fit ? 'site-hero__fit site-hero__fit--active' : 'site-hero__fit'} type="button" aria-pressed={option === fit} onClick={() => {
                setManualFit(true)
                transitionRef.current += 1
                setLeaving(false)
                setFit(option)
              }} key={option}>
                <span>0{index + 1}</span> {PRODUCT_LINES[option].name}
              </button>
            ))}
          </div>
          <p className="site-hero__stages">QUIEBRE <span>·</span> RENACER <span>·</span> EVOLUCIÓN</p>
          <p className="site-hero__statement">VISTE EMR, VISTE TU MEJOR VERSIÓN.</p>
        </div>
        <div className={`site-hero__visual ${leaving ? 'site-hero__visual--leaving' : ''}`} aria-label={`Tres polos EMR: Quiebre, Renacer y Evolución, corte ${line.name}`}>
          <div className="site-hero__halo" aria-hidden="true" />
          <img
            className="site-hero__trio"
            src={TRIO_IMAGES[fit]}
            alt={`Tres polos EMR ${line.name}: Quiebre negro, Renacer celeste y Evolución verde militar`}
            width={fit === 'regular' ? 1670 : 1774}
            height={fit === 'regular' ? 941 : 887}
            decoding="async"
            key={fit}
          />
          <span className="site-hero__visual-label">TRES CONCEPTOS. UNA DECISIÓN.</span>
        </div>
        <div className="site-hero__bottom">
          <div className="site-hero__offer"><span>TRÍO EMR</span><strong>{TRIO_PRICE}</strong></div>
          <div className="site-button-row">
            <a className="site-button" href={sales} target="_blank" rel="noopener noreferrer" aria-label={`Quiero mi trío EMR en corte ${line.name} (nueva pestaña)`}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M2 22l1.4-5A10 10 0 1 1 7 20.6Z" />
                <path d="M8 6.5c-.7 0-1.8 1.3-1.8 2.7 0 3.2 5.3 8.4 9 8.4 1.6 0 2.7-1.3 2.7-2.5 0-.4-2.8-1.8-3.2-1.8-.4 0-1.2 1.5-1.6 1.5-1.5-.5-3.4-2.3-4-3.6 0-.4 1.3-1.1 1.3-1.6L9.2 6.8c-.2-.4-.7-.3-1.2-.3Z" />
              </svg>
              QUIERO MI TRÍO EMR <span aria-hidden="true">↗</span>
            </a>
            <a className="site-button site-button--quiet" href="#coleccion">DESCUBRIR COLECCIÓN <span aria-hidden="true">↗</span></a>
          </div>
          <a className="site-text-link" href="/quienes-somos">CONOCER EMR <span aria-hidden="true">↗</span></a>
        </div>
        <span className="site-hero__index" aria-live="polite">{fit === 'regular' ? '01' : '02'} / 02 · {line.name}</span>
      </section>

      <section className="site-intro-section" aria-labelledby="site-intro-title">
        <p className="site-eyebrow">LA IDEA DETRÁS DE EMR</p>
        <h2 id="site-intro-title">Una prenda puede representar <em>algo más.</em></h2>
        <p>EMR habla de las decisiones que tomas cuando nadie está mirando. De lo que superaste. De la persona que eliges construir.</p>
        <a className="site-text-link" href="/quienes-somos">DESCUBRE NUESTRA HISTORIA <span aria-hidden="true">↗</span></a>
      </section>

      <section className="site-collection-section" id="coleccion" aria-labelledby="site-collection-title">
        <div className="site-section-heading">
          <div><p className="site-eyebrow">EMR ESSENTIAL TEE</p><h2 id="site-collection-title">Elige tu corte.</h2></div>
          <p>Dos siluetas. La misma filosofía.</p>
        </div>
        <div className="site-fit-grid">
          {[PRODUCT_LINES.regular, PRODUCT_LINES.boxy].map((line) => (
            <a className="site-fit-panel" href={line.path} key={line.path}>
              <span className="site-fit-panel__number">{line === PRODUCT_LINES.regular ? '01' : '02'} / 02</span>
              <img
                src={line === PRODUCT_LINES.regular ? regularRenacerViews : boxyRenacerViews}
                alt={`Polo EMR Renacer ${line.name}, vistas frontal y posterior`}
                width={line === PRODUCT_LINES.regular ? 1426 : 1521}
                height={line === PRODUCT_LINES.regular ? 1103 : 1034}
                loading="lazy"
                decoding="async"
              />
              <span className="site-fit-panel__bottom"><strong>{line.name}</strong><span>EXPLORAR <span aria-hidden="true">↗</span></span></span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

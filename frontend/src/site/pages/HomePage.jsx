import { useCallback, useEffect, useRef, useState } from 'react'
import { PRODUCT_LINES } from '../catalog'
import regularTrio from '../../assets/images/polo/hero/trio_regular_sin_fondo.png'
import boxyTrio from '../../assets/images/polo/hero/trio_boxy_sin_fondo.png'
import regularRenacerViews from '../../assets/images/polo/coleccion/renacer_regular_frente_espalda_sin_fondo.png'
import boxyRenacerViews from '../../assets/images/polo/coleccion/renacer_boxy_frente_espalda_sin_fondo.png'

const FITS = ['regular', 'boxy']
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
  const [leaving, setLeaving] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const transitionRef = useRef(0)
  const autoTimerRef = useRef(null)
  const line = PRODUCT_LINES[fit]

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
    if (reducedMotion) return undefined
    autoTimerRef.current = window.setTimeout(() => { void changeFit(fit === 'regular' ? 'boxy' : 'regular') }, 4000)
    return () => window.clearTimeout(autoTimerRef.current)
  }, [changeFit, fit, reducedMotion])

  return (
    <>
      <section className="site-hero" aria-labelledby="site-hero-title">
        <div className="site-hero__copy">
          <p className="site-eyebrow">ELMACHORENACE / COLECCIÓN ESENCIAL</p>
          <h1 id="site-hero-title">EMR <span>ESSENTIAL TEE</span></h1>
          <div className="site-hero__fit-switch" role="group" aria-label="Seleccionar corte">
            {FITS.map((option, index) => (
              <button className={option === fit ? 'site-hero__fit site-hero__fit--active' : 'site-hero__fit'} type="button" aria-pressed={option === fit} onClick={() => { void changeFit(option) }} key={option}>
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
          <div className="site-hero__offer"><span>TRÍO EMR</span><strong>S/109</strong></div>
          <div className="site-button-row">
            <a className="site-button" href="#coleccion">DESCUBRIR COLECCIÓN <span aria-hidden="true">↗</span></a>
            <a className="site-button site-button--quiet" href="/quienes-somos">CONOCER EMR <span aria-hidden="true">↗</span></a>
          </div>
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

import { useEffect, useRef } from 'react'

const stages = [
  {
    name: 'QUIEBRE.',
    number: '01',
    copy: ['El momento donde todo parece dejar de salir como imaginabas.', 'Cuando los planes fallan. Cuando parece que estás tocando fondo.'],
  },
  {
    name: 'RENACER.',
    number: '02',
    copy: ['El momento donde decides levantarte.', 'Aunque todavía no tengas todas las respuestas.'],
  },
  {
    name: 'EVOLUCIÓN.',
    number: '03',
    copy: ['Cuando entiendes que convertirte en tu mejor versión no es un destino.', 'Es una decisión que se toma todos los días.'],
  },
]

export function AboutPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll('.site-reveal') || []
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('site-reveal--visible'))
      return undefined
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('site-reveal--visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={pageRef} className="site-about">
      <section className="site-about__opening">
        <p className="site-eyebrow">ELMACHORENACE / NUESTRA HISTORIA</p>
        <h1>EMR NO NACIÓ PARA SER SOLO UNA MARCA DE ROPA.</h1>
        <span className="site-about__scroll">DESCUBRE EL CAMINO <span aria-hidden="true">↓</span></span>
      </section>
      <div className="site-about__stages">
        {stages.map((stage) => (
          <section className={`site-about__stage site-about__stage--${stage.number} site-reveal`} key={stage.name}>
            <span className="site-about__number">{stage.number} / 03</span>
            <div><h2>{stage.name}</h2>{stage.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </section>
        ))}
      </div>
      <section className="site-about__ending site-reveal">
        <span className="site-eyebrow">NUESTRA DECISIÓN</span>
        <h2>VISTE EMR,<br />VISTE TU MEJOR VERSIÓN.</h2>
        <a className="site-button" href="/productos/regular-fit">DESCUBRIR COLECCIÓN <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  )
}

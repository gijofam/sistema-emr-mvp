import { BRAND } from '../../config/brand'
import { GarmentImage } from '../GarmentImage'
import { STORIES } from '../stories'

export function ProductStoryPage({ line, garment }) {
  const index = line.garments.indexOf(garment)
  const next = line.garments[index + 1]
  const story = STORIES[garment.slug]
  const message = `Hola, quiero mi polo ${garment.name} en corte ${line.name}.`
  const sales = BRAND.whatsappSales
    ? `https://wa.me/${BRAND.whatsappSales}?text=${encodeURIComponent(message)}`
    : '/contacto'

  return (
    <article className="story" style={{ '--tone': garment.color }}>
      <a className="site-text-link" href={line.path}>← Colección {line.name}</a>
      <header className="story-hero">
        <div>
          <p className="site-eyebrow">ETAPA 0{index + 1} / 03</p>
          <h1>{garment.name}</h1>
          <p className="site-eyebrow">{story.subtitle}</p>
        </div>
        <figure>
          <GarmentImage garment={garment} line={line} />
          <figcaption className="site-eyebrow">EMR ESSENTIAL TEE · {line.name}</figcaption>
        </figure>
        <p className="story-quote">{story.quote}</p>
      </header>
      <section className="story-row">
        <h2>{story.intro}</h2>
        <div>
          <p>{story.story}</p>
          <p className="story-color">{story.color}</p>
        </div>
      </section>
      <section className="story-row">
        <h2>¿Este polo te representa?</h2>
        <div>
          <ul>{story.signs.map(sign => <li key={sign}>{sign}</li>)}</ul>
          <strong>{story.message}</strong>
        </div>
      </section>
      <section className="story-end">
        <p>{story.reflection}</p>
        <h2>{story.closing}</h2>
        <p>{story.last}</p>
        <a className="site-button" href={sales} target="_blank" rel="noopener noreferrer">
          QUIERO MI POLO {garment.name} <span aria-hidden="true">↗</span>
        </a>
        <p className="story-spec">{line.name} · {line.detailCopy} {line.logoPlacement}.<br />100% ALGODÓN · JERSEY 20/1 · 220 GSM</p>
      </section>
      <nav className="story-next" aria-label="Recorrido de la colección">
        {next ? (
          <a href={`${line.path}/${next.slug}`}>
            <span className="site-eyebrow">Descubre la siguiente etapa:</span>
            <span>{next.name} →</span>
          </a>
        ) : (
          <>
            <p>QUIEBRE. RENACER. EVOLUCIÓN.</p>
            <p className="site-eyebrow">VISTE EMR, VISTE TU MEJOR VERSIÓN.</p>
            <a className="site-text-link" href={line.path}>← Volver a la colección {line.name}</a>
          </>
        )}
      </nav>
    </article>
  )
}

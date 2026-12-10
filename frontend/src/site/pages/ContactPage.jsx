import { BRAND } from '../../config/brand'

const whatsappMessage = 'Hola, quiero información sobre EMR.'

export function ContactPage() {
  const whatsappUrl = BRAND.whatsappSales
    ? `https://wa.me/${BRAND.whatsappSales}?text=${encodeURIComponent(whatsappMessage)}`
    : null

  return (
    <section className="site-contact">
      <p className="site-eyebrow">ELMACHORENACE / CONTACTO</p>
      <h1>CONECTA CON EMR.</h1>
      <p>¿Tienes una consulta sobre EMR, pedidos, colaboraciones o el proyecto?</p>
      <div className="site-contact__links">
        {whatsappUrl
          ? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WHATSAPP <span aria-hidden="true">↗</span></a>
          : <span className="site-contact__pending">WHATSAPP · PENDIENTE DE CONFIGURACIÓN</span>}
        {BRAND.socials.tiktok && <a href={BRAND.socials.tiktok} target="_blank" rel="noopener noreferrer">TIKTOK <span aria-hidden="true">↗</span></a>}
        {BRAND.socials.instagram && <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer">INSTAGRAM <span aria-hidden="true">↗</span></a>}
        {BRAND.socials.facebook && <a href={BRAND.socials.facebook} target="_blank" rel="noopener noreferrer">FACEBOOK <span aria-hidden="true">↗</span></a>}
      </div>
      <span className="site-contact__close">QUIEBRE. RENACER. EVOLUCIÓN.</span>
    </section>
  )
}

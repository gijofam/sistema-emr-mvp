import { BRAND } from '../config/brand'

export function SiteFooter() {
  const whatsappUrl = BRAND.whatsappSales
    ? `https://wa.me/${BRAND.whatsappSales}?text=${encodeURIComponent('Hola, quiero información sobre EMR.')}`
    : null

  return (
    <footer className="site-footer">
      <div className="site-footer__identity">
        <img src={BRAND.shareLogoUrl} alt="EMR" width="500" height="500" loading="lazy" />
        <p>VISTE EMR, VISTE TU MEJOR VERSIÓN.</p>
        <span>QUIEBRE · RENACER · EVOLUCIÓN</span>
      </div>
      <nav aria-label="Enlaces del pie de página">
        <a href="/">HOME</a>
        <a href="/productos/regular-fit">REGULAR FIT</a>
        <a href="/productos/boxy-fit">BOXY FIT</a>
        <a href="/quienes-somos">QUIÉNES SOMOS</a>
        <a href="/contacto">CONTACTO</a>
      </nav>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} ELMACHORENACE</span>
        <div>
          {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WHATSAPP</a>}
          {BRAND.socials.tiktok && <a href={BRAND.socials.tiktok} target="_blank" rel="noopener noreferrer">TIKTOK</a>}
          {BRAND.socials.instagram && <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer">INSTAGRAM</a>}
          {BRAND.socials.facebook && <a href={BRAND.socials.facebook} target="_blank" rel="noopener noreferrer">FACEBOOK</a>}
        </div>
      </div>
    </footer>
  )
}

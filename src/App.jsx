import { useEffect } from 'react'
import { FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6'

const logoImage = '/images/logo.jpeg'
const restaurantImage = '/images/resto.jpeg'
const tiktokPreviewImage = '/images/plato.jpeg'
const mapsLink = 'https://www.google.com/maps?q=Av.+Hipólito+Yrigoyen+802,+Buenos+Aires'
const tiktokVideoLink =
  'https://www.tiktok.com/@inti.cocinaperuana/video/7524136158029204742?is_from_webapp=1&sender_device=pc&web_id=7513349647273149958'

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('isVisible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="page">
      <section className="card fadeIn">
        <div className="logoWrap">
          <div className="logoCircle">
            <img src={logoImage} alt="Logo de INTI Cocina Peruana" />
          </div>
        </div>

        <h1>INTI COCINA PERUANA 🌞</h1>

        <p className="lead">
          Sabores auténticos del Perú en Argentina ✨<br />
          Ceviches frescos, lomo saltado y el verdadero sabor criollo en cada plato.
        </p>

        <a className="cta" href="#visitanos">
          📍 Ven y vive la experiencia INTI
        </a>

        <article className="location reveal" id="visitanos">
          <div className="imageFrame">
            <img src={restaurantImage} alt="Frente de INTI Cocina Peruana" />
          </div>

          <div className="locationText">
            <h2>Encuéntranos fácilmente</h2>
            <p className="locationIntro">Te esperamos para vivir el verdadero sabor peruano 🇵🇪</p>
            <p className="locationAddress">📍 Av. Hipólito Yrigoyen 802, Congreso, Buenos Aires</p>
            <p className="locationHours">🕒 Abierto de 12pm a 11pm</p>
            <a
              className="locationCta"
              href={mapsLink}
              target="_blank"
              rel="noreferrer"
            >
              🔘 Cómo llegar
            </a>
          </div>
        </article>

        <div className="quickLinks reveal revealDelay1" aria-label="Acciones rápidas">
          <a
            className="quickButton quickButtonPrimary"
            href="https://wa.me/5491132034025?text=Hola%2C%20quiero%20reservar%20una%20mesa%20en%20INTI%20Cocina%20Peruana"
            target="_blank"
            rel="noreferrer"
          >
            <span className="quickIcon" aria-hidden="true">
              📅
            </span>
            <span>Hacer una Reserva</span>
          </a>

          <a
            className="quickButton"
            href="https://drive.google.com/file/d/1LCQ_aEUwpfZT2NWyYHFFMXzHvtU-I7b3/view"
            target="_blank"
            rel="noreferrer"
          >
            <span className="quickIcon" aria-hidden="true">
              🍽️
            </span>
            <span>Ver Nuestro Menú Completo</span>
          </a>

          <a
            className="quickButton"
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="quickIcon" aria-hidden="true">
              📍
            </span>
            <span>Visítanos</span>
          </a>
        </div>

        <nav className="socialLinks reveal revealDelay2" aria-label="Redes sociales">
          <a href="https://wa.me/5491132034025" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <FaWhatsapp />
          </a>
          <a
            href="https://www.instagram.com/inti.cocinaperuana"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.tiktok.com/@inti.cocinaperuana"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <FaTiktok />
          </a>
        </nav>

        <section className="socialProof reveal revealDelay2" aria-label="Prueba social">
          <p className="socialProofStars">⭐⭐⭐⭐⭐</p>
          <p className="socialProofText">+100 clientes satisfechos • 4.9 ⭐ en Google Maps</p>
        </section>

        <div className="sectionDivider" aria-hidden="true" />

        <section className="tiktokSection reveal" aria-label="Video destacado de TikTok">
          <a className="tiktokCard" href={tiktokVideoLink} target="_blank" rel="noreferrer" aria-label="Ver TikTok de INTI Cocina Peruana">
            <img src={tiktokPreviewImage} alt="Vista previa del TikTok de INTI Cocina Peruana" />
            <div className="tiktokOverlay">
              <FaTiktok />
              <p>Mira nuestro TikTok destacado</p>
              <span>Ver en TikTok</span>
            </div>
          </a>
        </section>
      </section>
    </main>
  )
}

import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'About Us — Aashiyana Lights',
  description:
    'Since 1995, Aashiyana Lights has curated luxury lighting for homes and projects across Lahore — Beadon Road, DHA, and College Road.',
};

export default function AboutPage() {
  return (
    <main className="inner-page">
      <PageHero
        image="/assets/images/about-showroom.jpg"
        label="Our Story"
        title="Crafting light since"
        titleEm="1995"
        text="A trusted Lahore name for chandeliers, pendants, and complete interior lighting — chosen for quality, finish, and how it feels in a real room."
      />

      <section className="section page-split">
        <div className="container">
          <div className="page-split__grid">
            <div className="page-split__media">
              <img src="/assets/images/about-secondary.jpg" alt="Living space with designer lighting" />
            </div>
            <div className="page-split__copy">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">
                Light that feels <em>lived-in</em>
              </h2>
              <p>
                Aashiyana Lights began with a simple idea: people should see fixtures switched on before they buy.
                Today our three Lahore showrooms still follow that rule — crystal, brass, glass, and LED lines displayed
                in room-style settings.
              </p>
              <p>
                From villa dining halls to kitchens, corridors, gardens, and commercial lobbies, we help match size,
                finish, and brightness to the space you actually have.
              </p>
              <ul className="page-checks">
                <li>
                  <span className="list-check" aria-hidden="true" />
                  Family business with 30+ years of experience
                </li>
                <li>
                  <span className="list-check" aria-hidden="true" />
                  Three showrooms across Lahore
                </li>
                <li>
                  <span className="list-check" aria-hidden="true" />
                  Guidance on drop length, wiring, and dimming
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section page-split page-split--alt">
        <div className="container">
          <div className="page-split__grid page-split__grid--reverse">
            <div className="page-split__media">
              <img src="/assets/images/showroom-interior.jpg" alt="Showroom lighting displays" />
            </div>
            <div className="page-split__copy">
              <span className="section-label">How We Work</span>
              <h2 className="section-title">
                Visit first — then <em>decide</em>
              </h2>
              <p>
                Bring room photos or rough measurements. Our floor team will shortlist pieces from the collection that
                fit your ceiling height and style — without pressure to buy on the same day.
              </p>
              <div className="hero-cta">
                <Link href="/showrooms" className="btn btn-primary">
                  Our Showrooms
                </Link>
                <Link href="/contact" className="btn btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
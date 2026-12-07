import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { showrooms } from '@/lib/showrooms';

export const metadata = {
  title: 'Showrooms - Aashiyana Lights',
  description:
    'Visit Aashiyana Lights in Lahore: Beadon Road, DHA Lahore Cantt, and College Road. Open Monday to Saturday, 9 AM - 8 PM.',
};

export default function ShowroomsPage() {
  return (
    <main className="inner-page">
      <PageHero
        image="/assets/images/about-showroom.jpg"
        label="Visit Us"
        title="Lahore"
        titleEm="Showrooms"
        text="See chandeliers, pendants, and outdoor lighting switched on - then pick finish and size with our team on the floor."
      />

      <section className="section">
        <div className="container">
          <p className="section-lead page-hours">
            <i className="fa-regular fa-clock" aria-hidden="true" />
            Open Monday to Saturday, 9:00 AM - 8:00 PM · Closed Sunday
          </p>

          <div className="page-showroom-list">
            {showrooms.map((loc, index) => (
              <article
                className={`page-showroom${index % 2 === 1 ? ' page-showroom--reverse' : ''}`}
                key={loc.slug}
              >
                <div className="page-showroom__media">
                  <img src={loc.image} alt={loc.imageAlt} loading="lazy" />
                </div>
                <div className="page-showroom__body">
                  <p className="showroom-location__tagline">{loc.tagline}</p>
                  <h2>{loc.name}</h2>
                  <p className="page-showroom__address">{loc.address}</p>
                  <div className="showroom-location__phones">
                    <span className="showroom-location__phones-label">Call</span>
                    <div className="showroom-location__phone-list">
                      {loc.phones.map((phone, idx) => (
                        <span key={phone.label}>
                          {idx > 0 ? <span className="showroom-location__sep">·</span> : null}
                          <a href={phone.href}>{phone.label}</a>
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showroom-location__map"
                  >
                    Get directions
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="col-cta page-cta-block">
            <div className="col-cta__media">
              <img src="/assets/images/hero-slide-3.jpg" alt="Lighting consultation" loading="lazy" />
            </div>
            <div className="col-cta__body">
              <h2>
                Prefer to talk <em>first</em>?
              </h2>
              <p>Share your room size or project type - we will guide you before you visit a branch.</p>
              <div className="col-cta__actions">
                <Link href="/contact" className="btn btn-primary">
                  Contact form
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
                <a href="tel:+924237356088" className="btn btn-outline">
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                  042-37356088
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
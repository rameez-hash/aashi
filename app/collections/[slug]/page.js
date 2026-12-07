import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collections, getCollection } from '@/lib/collections';

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getCollection(slug);
  if (!item) return { title: 'Collection — Aashiyana Lights' };
  return {
    title: `${item.title} — Aashiyana Lights`,
    description: item.intro,
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const item = getCollection(slug);
  if (!item) notFound();

  return (
    <main className="inner-page">
      <section className="col-hero">
        <div className="col-hero__bg">
          <img src={item.hero} alt={item.title} />
        </div>
        <div className="col-hero__shade" />
        <div className="container col-hero__content">
          <Link href="/#categories" className="col-back">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            All Collections
          </Link>
          <div className="col-hero__meta">
            <span className="col-hero__badge">
              <i className="fa-solid fa-layer-group" aria-hidden="true" />
              {item.count}
            </span>
          </div>
          <span className="section-label">{item.label}</span>
          <h1>{item.title}</h1>
          <p>{item.intro}</p>
          <div className="hero-cta">
            <Link href="/#contact" className="btn btn-primary">
              Enquire Now
            </Link>
            <Link href="/#showroom" className="btn btn-outline">
              Visit Showroom
            </Link>
          </div>
        </div>
      </section>

      <section className="section col-intro">
        <div className="container">
          <div className="section-header">
            <span className="section-label">About This Collection</span>
            <h2 className="section-title">
              Curated for <em>Your Space</em>
            </h2>
            <p className="section-lead">{item.body}</p>
          </div>
          <div className="col-points">
            {item.points.map(([icon, title, desc]) => (
              <article className="col-point" key={title}>
                <span className="ui-icon ui-icon--md col-point__icon" aria-hidden="true">
                  <i className={`fa-solid ${icon}`} />
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section col-spotlights">
        <div className="container">
          <div className="section-header">
            <span className="section-label">In Detail</span>
            <h2 className="section-title">
              How We Use <em>{item.title}</em>
            </h2>
            <p className="section-lead">
              Real applications, materials, and layout advice from our showroom team — illustrated with fixtures you can
              see in person across Lahore.
            </p>
          </div>

          <div className="col-spotlight-stack">
            {item.spotlights.map((block, index) => (
              <article
                className={`col-spotlight${index % 2 === 1 ? ' col-spotlight--reverse' : ''}`}
                key={block.title}
              >
                <div className="col-spotlight__media">
                  <img src={block.image} alt={block.title} loading="lazy" />
                </div>
                <div className="col-spotlight__content">
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                  <ul className="col-spotlight__list">
                    {block.bullets.map((text) => (
                      <li key={text}>
                        <span className="col-spotlight__check" aria-hidden="true">
                          <i className="fa-solid fa-check" />
                        </span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section col-gallery-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Gallery</span>
            <h2 className="section-title">
              From Our <em>Showrooms</em>
            </h2>
          </div>
          <div className="col-gallery">
            {item.gallery.map((src) => (
              <div className="col-gallery__item" key={src}>
                <img src={src} alt={item.title} loading="lazy" />
              </div>
            ))}
          </div>

          <article className="col-cta">
            <div className="col-cta__media">
              <img src={item.cardImage} alt={`${item.title} at Aashiyana Lights`} loading="lazy" />
            </div>
            <div className="col-cta__body">
              <h2>
                Need help choosing <em>{item.title.toLowerCase()}</em>?
              </h2>
              <p>
                Tell us your room size, ceiling height, and the look you want — we&apos;ll narrow options from this
                collection and show matching pieces lit on the floor.
              </p>
              <ul className="col-cta__list">
                <li>
                  <span className="col-spotlight__check" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  <span>Compare finishes at Beadon Road, DHA, or College Road</span>
                </li>
                <li>
                  <span className="col-spotlight__check" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  <span>Guidance on size, wiring, and dimming</span>
                </li>
                <li>
                  <span className="col-spotlight__check" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  <span>Delivery arranged from the showroom counter</span>
                </li>
              </ul>
              <div className="col-cta__actions">
                <Link href="/#contact" className="btn btn-primary">
                  Send inquiry
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
                <a href="tel:+924237356088" className="btn btn-outline">
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                  042-37356088
                </a>
              </div>
              <Link href="/#showroom" className="col-cta__showroom">
                <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
                View showroom addresses
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
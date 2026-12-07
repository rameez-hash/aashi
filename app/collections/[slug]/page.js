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
            <i className="fa-solid fa-arrow-left" /> All Collections
          </Link>
          <span className="section-label">{item.label}</span>
          <h1>{item.title}</h1>
          <p>{item.intro}</p>
          <Link href="/#contact" className="btn btn-primary">
            Enquire Now
          </Link>
        </div>
      </section>

      <section className="section col-detail">
        <div className="container">
          <div className="col-detail__grid">
            <div>
              <h2 className="section-title">
                Designed to <em>Illuminate</em>
              </h2>
              <p className="col-body">{item.body}</p>
              <Link href="/#showroom" className="btn btn-outline">
                Visit Showroom
              </Link>
            </div>
            <div className="col-features">
              {item.points.map(([icon, title, desc]) => (
                <div className="col-feature" key={title}>
                  <i className={`fa-solid ${icon}`} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-gallery">
            {item.gallery.map((src) => (
              <div className="col-gallery__item" key={src}>
                <img src={src} alt={item.title} loading="lazy" />
              </div>
            ))}
          </div>
          <div className="col-cta">
            <h2>Looking for the right piece?</h2>
            <p>Our designers can help you choose finish, size, and placement for your project.</p>
            <div className="hero-cta">
              <Link href="/#contact" className="btn btn-primary">
                Send Inquiry
              </Link>
              <a href="tel:+924237356088" className="btn btn-outline">
                Call 042-37356088
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

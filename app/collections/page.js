import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { collections } from '@/lib/collections';

export const metadata = {
  title: 'Collections - Aashiyana Lights',
  description:
    'Browse Aashiyana Lights collections: chandeliers, pendants, lamps, outdoor lighting, wall sconces, and commercial LED.',
};

export default function CollectionsIndexPage() {
  return (
    <main className="inner-page">
      <PageHero
        image="/assets/images/collection-chandelier.jpg"
        label="Product Range"
        title="Our"
        titleEm="Collections"
        text="Six curated lighting lines for homes, gardens, and commercial spaces - see them lit in our Lahore showrooms."
        backHref="/"
        backLabel="Home"
      />

      <section className="section">
        <div className="container">
          <div className="collections-index">
            {collections.map((c) => (
              <Link href={`/collections/${c.slug}`} className="collections-index__card" key={c.slug}>
                <div className="collections-index__media">
                  <img src={c.cardImage} alt={c.title} loading="lazy" />
                </div>
                <div className="collections-index__body">
                  <span className="collections-index__count">{c.count}</span>
                  <h2>{c.title}</h2>
                  <p>{c.cardDesc}</p>
                  <span className="collections-index__link">
                    View collection
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
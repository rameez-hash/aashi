import Link from 'next/link';
import Faq from '@/components/Faq';
import PageHero from '@/components/PageHero';

export const metadata = {
  title: 'FAQ — Aashiyana Lights',
  description:
    'Answers about consultations, delivery, installation, warranty, and visiting Aashiyana Lights showrooms in Lahore.',
};

export default function FaqPage() {
  return (
    <main className="inner-page">
      <PageHero
        image="/assets/images/showroom-interior.jpg"
        label="Help Centre"
        title="Questions"
        titleEm="answered"
        text="Clear answers before you visit — size, delivery, installation, and showroom timings."
      />
      <Faq embedded />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="page-inline-cta">
            <p>Still need help choosing a collection?</p>
            <div className="hero-cta">
              <Link href="/collections" className="btn btn-outline">
                Browse collections
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
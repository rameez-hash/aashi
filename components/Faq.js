'use client';

import { useId, useState } from 'react';
import { faqItems } from '@/lib/faq';

export default function Faq() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="section-header" data-animate="fade-up">
          <span className="section-label">Questions &amp; Answers</span>
          <h2 className="section-title">
            Everything You Need
            <br />
            to <em>Know</em>
          </h2>
          <p className="section-lead">
            From your first showroom visit to delivery and after-sales support — clear answers about how Aashiyana
            Lights works with homeowners, designers, and commercial clients across Pakistan.
          </p>
        </div>

        <div className="faq-highlights" data-animate="fade-up">
          <article className="faq-highlight">
            <span className="faq-highlight__icon" aria-hidden="true">
              <i className="fa-solid fa-store" />
            </span>
            <h3>Three Lahore showrooms</h3>
            <p>Beadon Road, DHA, and College Road — walk in and compare fixtures in real room settings.</p>
          </article>
          <article className="faq-highlight">
            <span className="faq-highlight__icon" aria-hidden="true">
              <i className="fa-solid fa-lightbulb" />
            </span>
            <h3>Design-led guidance</h3>
            <p>Consultation for homes, retail, hospitality, and offices — scale, tone, and placement explained clearly.</p>
          </article>
          <article className="faq-highlight">
            <span className="faq-highlight__icon" aria-hidden="true">
              <i className="fa-solid fa-truck" />
            </span>
            <h3>Lahore &amp; nationwide</h3>
            <p>Local service every day; courier and project dispatch arranged for other cities when you order.</p>
          </article>
        </div>

        <div className="faq-list-wrap" data-animate="fade-up">
          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-btn-${index}`;

              return (
                <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
                  <h3 className="faq-item__question">
                    <button
                      type="button"
                      id={buttonId}
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span>{item.q}</span>
                      <i className="fa-solid fa-chevron-down" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="faq-item__panel"
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                  >
                    <p>{item.a}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="faq-footer" data-animate="fade-up">
          <p>
            Still have a question about a specific collection or project? Our team is happy to help — reach out by phone,
            email, or the form below.
          </p>
          <div className="faq-footer__actions">
            <a href="#contact" className="btn btn-primary">
              Contact Us
            </a>
            <a href="#showroom" className="btn btn-outline">
              View Showrooms
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
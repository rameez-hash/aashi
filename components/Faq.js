'use client';

import { useId, useState } from 'react';
import { faqItems } from '@/lib/faq';

export default function Faq() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-intro" data-animate="fade-right">
            <span className="section-label">Questions</span>
            <h2 className="section-title">
              Lighting <em>FAQ</em>
            </h2>
            <p>
              Quick answers about consultations, delivery, and visiting our showrooms. For anything else,{' '}
              <a href="#contact">send us a message</a>.
            </p>
            <a href="#contact" className="btn btn-outline faq-intro__cta">
              Ask Our Team
            </a>
          </div>
          <div className="faq-list" data-animate="fade-left">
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
      </div>
    </section>
  );
}
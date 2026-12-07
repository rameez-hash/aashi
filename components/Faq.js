'use client';

import { useId, useState } from 'react';
import { faqItems } from '@/lib/faq';

const faqs = faqItems.slice(0, 7);

export default function Faq() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="faq-layout" data-animate="fade-up">
          <aside className="faq-visual">
            <div className="faq-visual__img">
              <img
                src="/assets/images/showroom-interior.jpg"
                alt="Lighting fixtures displayed in Aashiyana showroom"
                loading="lazy"
              />
            </div>
            <div className="faq-visual__panel">
              <span className="section-label">Need a quick answer?</span>
              <h2 className="section-title">
                Common <em>questions</em>
              </h2>
              <p>
                Size, delivery, installation, and showroom visits — answered clearly. Prefer talking to someone? Call
                or visit any Lahore branch.
              </p>
              <ul className="faq-visual__facts">
                <li>
                  <span className="ui-icon ui-icon--xs" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  Three showrooms open Mon–Sat
                </li>
                <li>
                  <span className="ui-icon ui-icon--xs" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  Free in-store lighting advice
                </li>
                <li>
                  <span className="ui-icon ui-icon--xs" aria-hidden="true">
                    <i className="fa-solid fa-check" />
                  </span>
                  Delivery arranged from the counter
                </li>
              </ul>
              <a href="tel:+924237356088" className="faq-visual__call">
                <i className="fa-solid fa-phone" aria-hidden="true" />
                042-37356088
              </a>
            </div>
          </aside>

          <div className="faq-accordion">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-btn-${index}`;

              return (
                <article className={`faq-row${isOpen ? ' is-open' : ''}`} key={item.q}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="faq-row__btn"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span className="faq-row__num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="faq-row__q">{item.q}</span>
                      <i className="fa-solid fa-plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="faq-row__a"
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                  >
                    <p>{item.a}</p>
                  </div>
                </article>
              );
            })}
            <a href="#contact" className="faq-more">
              Still stuck? Send a message
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
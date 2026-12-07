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
            Help Before You <em>Visit</em>
          </h2>
        </div>

        <div className="faq-split" data-animate="fade-up">
          <aside className="faq-aside">
            <div className="faq-aside__media">
              <img
                src="/assets/images/about-showroom.jpg"
                alt="Chandeliers and pendants on display at Aashiyana Lights"
                loading="lazy"
              />
            </div>
            <div className="faq-aside__body">
              <h3>Visit a showroom — or ask here first</h3>
              <p>
                Not sure about size, wiring, or delivery? Read the questions on the right, or message us with a photo of
                your room. We answer in plain language — no lighting jargon.
              </p>
              <ul className="faq-aside__points">
                <li>
                  <span className="ui-icon ui-icon--sm" aria-hidden="true">
                    <i className="fa-solid fa-store" />
                  </span>
                  <span>Beadon Road · DHA · College Road</span>
                </li>
                <li>
                  <span className="ui-icon ui-icon--sm" aria-hidden="true">
                    <i className="fa-solid fa-phone" />
                  </span>
                  <a href="tel:+924237356088">042-37356088</a>
                </li>
                <li>
                  <span className="ui-icon ui-icon--sm" aria-hidden="true">
                    <i className="fa-regular fa-clock" />
                  </span>
                  <span>Mon – Sat, 9:00 AM – 8:00 PM</span>
                </li>
              </ul>
              <div className="faq-aside__actions">
                <a href="#contact" className="btn btn-primary btn-sm">
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                  Contact form
                </a>
                <a href="#showroom" className="btn btn-outline btn-sm">
                  <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
                  Showrooms
                </a>
              </div>
            </div>
          </aside>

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
                      <span className="faq-item__trigger-text">
                        <span className="ui-icon ui-icon--xs" aria-hidden="true">
                          <i className="fa-solid fa-circle-question" />
                        </span>
                        {item.q}
                      </span>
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
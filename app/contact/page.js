'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import InterestSelect from '@/components/InterestSelect';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact - Aashiyana Lights';
  }, []);

  return (
    <main className="inner-page">
      <section className="col-hero page-hero">
        <div className="col-hero__bg">
          <img src="/assets/images/hero-slide-1.jpg" alt="" />
        </div>
        <div className="col-hero__shade" />
        <div className="container col-hero__content">
          <Link href="/" className="col-back">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            Home
          </Link>
          <span className="section-label">Get In Touch</span>
          <h1>
            Let&apos;s light up your <em>space</em>
          </h1>
          <p>Visit a showroom or send a short enquiry - we typically reply within one business day.</p>
        </div>
      </section>

      <section className="section contact-cta">
        <div className="contact-cta__glow" aria-hidden="true" />
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="page-contact-photo">
                <img src="/assets/images/about-showroom.jpg" alt="Aashiyana Lights showroom" loading="lazy" />
              </div>
              <p className="contact-lead">
                Call Beadon Road, walk into DHA, or message us with room photos - whatever is easiest for you.
              </p>
              <div className="contact-details">
                <a href="tel:+924237356088" className="contact-card">
                  <span className="ui-icon ui-icon--md contact-card__icon" aria-hidden="true">
                    <i className="fa-solid fa-phone" />
                  </span>
                  <div>
                    <strong>Call Us</strong>
                    <span className="contact-card__value">042-37356088</span>
                  </div>
                </a>
                <a href="mailto:info@aashiyanainterior.com" className="contact-card">
                  <span className="ui-icon ui-icon--md contact-card__icon" aria-hidden="true">
                    <i className="fa-regular fa-envelope" />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <span className="contact-card__value">info@aashiyanainterior.com</span>
                  </div>
                </a>
                <div className="contact-card contact-card--static">
                  <span className="ui-icon ui-icon--md contact-card__icon" aria-hidden="true">
                    <i className="fa-regular fa-clock" />
                  </span>
                  <div>
                    <strong>Hours</strong>
                    <span className="contact-card__value">Mon - Sat: 9:00 AM - 8:00 PM</span>
                  </div>
                </div>
              </div>
              <p className="contact-footnote">
                Prefer to visit?{' '}
                <Link href="/showrooms" className="contact-footnote__link">
                  View showroom addresses
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </p>
            </div>

            <div className="contact-form-wrap">
              <form
                className="contact-form"
                id="contactForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const btn = form.querySelector('button[type="submit"]');
                  const original = btn.innerHTML;
                  btn.innerHTML = 'Sending...';
                  btn.disabled = true;
                  setTimeout(() => {
                    btn.innerHTML = '✓ Inquiry Sent!';
                    setTimeout(() => {
                      form.reset();
                      btn.innerHTML = original;
                      btn.disabled = false;
                    }, 3000);
                  }, 1200);
                }}
              >
                <div className="contact-form__head">
                  <h3>Request a Consultation</h3>
                  <p>Share a few details and we&apos;ll get back to you shortly.</p>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name
                    </label>
                    <input type="text" id="name" name="name" placeholder="e.g. Ahmed Khan" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input type="tel" id="phone" name="phone" placeholder="03xx xxxxxxx" required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address <span className="form-optional">(optional)</span>
                  </label>
                  <input type="email" id="email" name="email" placeholder="you@email.com" />
                </div>
                <div className="form-group">
                  <span className="form-label" id="interest-label">
                    Interest
                  </span>
                  <InterestSelect />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Your Project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Room size, style, timeline, or any questions..."
                    rows={4}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full contact-form__submit">
                  Send Inquiry
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </button>
                <p className="contact-form__note">
                  <span className="list-check" aria-hidden="true" /> We typically reply within one business day.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
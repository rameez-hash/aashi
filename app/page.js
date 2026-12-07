import Link from 'next/link';
import { collections } from '@/lib/collections';

const marqueeItems = [
  'Chandeliers',
  'Pendant Lights',
  'Wall Sconces',
  'LED Solutions',
  'Garden Lights',
  'Ceiling Lights',
  'Table Lamps',
  'Floor Lamps',
  'Spot Lights',
  'Commercial Lighting',
];

export default function HomePage() {
  const marquee = [...marqueeItems, ...marqueeItems];

  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="hero-strip">
            <div className="hero-strip-track">
              {[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (
                <img
                  key={`${n}-${i}`}
                  src={`/assets/images/hero-slide-${n}.jpg`}
                  alt=""
                  aria-hidden={i > 3 ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
          <div className="hero-overlay" />
          <div className="hero-shade" />
        </div>
        <div className="hero-content">
          <img
            src="/assets/images/logo.png"
            alt="Aashiyana Lights & Accessories"
            className="hero-logo"
            data-animate="fade-down"
          />
          <h1 data-animate="fade-up" data-delay="100">
            Illuminate Your <span className="accent">Space</span>
          </h1>
          <p className="hero-sub" data-animate="fade-up" data-delay="200">
            Luxury chandeliers, designer pendants, and bespoke interior lighting crafted to transform every room.
          </p>
          <div className="hero-cta" data-animate="fade-up" data-delay="400">
            <a href="#categories" className="btn btn-primary">
              Explore Collections
            </a>
            <a href="#showroom" className="btn btn-outline">
              Visit Showroom
            </a>
          </div>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          {marquee.map((item, i) => (
            <span key={`${item}-${i}`}>
              <img src="/assets/images/logo.png" alt="" className="marquee-logo" /> {item}
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="section about">
        <div className="container">
          <div className="about-grid">
            <div className="about-visuals" data-animate="fade-right">
              <div className="about-image about-image--main">
                <img src="/assets/images/about-showroom.jpg" alt="Luxury lighting showroom" />
              </div>
              <div className="about-image about-image--side">
                <img src="/assets/images/about-secondary.jpg" alt="Modern living room lighting" />
              </div>
              <div className="experience-badge">
                <span className="exp-number">30+</span>
                <span className="exp-text">
                  Years of
                  <br />
                  Excellence
                </span>
              </div>
            </div>
            <div className="about-content" data-animate="fade-left">
              <span className="section-label">Our Legacy</span>
              <h2 className="section-title">
                Crafting Light,
                <br />
                Creating <em>Ambiance</em>
              </h2>
              <p>
                Since 1995, <strong>Aashiyana Lights</strong> has been a trusted name in luxury lighting and interior
                solutions. From opulent crystal chandeliers to minimal contemporary pendants, we curate collections that
                transform spaces into experiences.
              </p>
              <p>
                With three flagship showrooms — Beadon Road, DHA, and College Road — we bring world-class lighting
                designs to your doorstep.
              </p>
              <ul className="about-highlights">
                <li>
                  <i className="fa-solid fa-check" /> Designer chandeliers &amp; pendants
                </li>
                <li>
                  <i className="fa-solid fa-check" /> Expert lighting consultation
                </li>
                <li>
                  <i className="fa-solid fa-check" /> Premium quality assurance
                </li>
              </ul>
              <div className="about-promise">
                <i className="fa-solid fa-quote-left" />
                <p>
                  Every fixture is chosen to feel timeless — warm in the evening, elegant by day, and perfectly balanced
                  for your space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="section categories">
        <div className="container">
          <div className="section-header" data-animate="fade-up">
            <span className="section-label">Our Collections</span>
            <h2 className="section-title">
              Curated Lighting
              <br />
              for Every <em>Space</em>
            </h2>
          </div>
          <div className="categories-grid">
            {collections.map((c, i) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className={`cat-card${c.large ? ' cat-card--large' : ''}${c.wide ? ' cat-card--wide' : ''}`}
                data-animate="fade-up"
                data-delay={String((i % 3) * 100)}
              >
                <div className="cat-card__image">
                  <img src={c.cardImage} alt={c.title} loading="lazy" />
                </div>
                <div className="cat-card__overlay">
                  <span className="cat-card__count">{c.count}</span>
                  <h3 className="cat-card__title">{c.title}</h3>
                  <p className="cat-card__desc">{c.cardDesc}</p>
                  <span className="cat-card__link">View Collection →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section video-showcase" id="experience">
        <div className="container">
          <div className="video-split">
            <div className="video-split__media" data-animate="fade-right">
              <div className="video-frame">
                <video
                  className="showcase-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/assets/images/about-showroom.jpg"
                >
                  <source src="/assets/videos/showroom-reel.mp4" type="video/mp4" />
                </video>
                <span className="video-caption">Living Room Setting</span>
              </div>
            </div>
            <div className="video-split__content" data-animate="fade-left">
              <span className="section-label">Showroom Experience</span>
              <h2 className="section-title">
                Step inside a space
                <br />
                shaped by <em>light</em>
              </h2>
              <p className="video-lead">
                Soft chandeliers, warm floor lamps, and layered wall glow — styled together the way a real home should
                feel. Walk through our showroom and see every fixture come alive in a complete living setting.
              </p>
              <ul className="video-points">
                <li>Crystal chandelier centrepieces that set the mood</li>
                <li>Floor and table lamps for soft evening comfort</li>
                <li>Full-room styling so you can choose with confidence</li>
              </ul>
              <div className="hero-cta video-cta">
                <a href="#showroom" className="btn btn-primary">
                  Visit Showroom
                </a>
                <a href="#contact" className="btn btn-outline">
                  Book a Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="showroom" className="section showroom">
        <div className="container">
          <div className="section-header" data-animate="fade-up">
            <span className="section-label">Visit Us</span>
            <h2 className="section-title">
              Our Flagship
              <br />
              <em>Showrooms</em>
            </h2>
          </div>
          <div className="showroom-grid">
            <article className="showroom-card" data-animate="fade-up">
              <div className="showroom-card__top">
                <span className="showroom-card__num">01</span>
                <span className="showroom-card__tag">
                  <i className="fa-solid fa-store" /> Flagship
                </span>
              </div>
              <h3>Beadon Road</h3>
              <ul className="showroom-meta">
                <li>
                  <i className="fa-solid fa-location-dot" />
                  <span>2-A Beadon Road, Lahore</span>
                </li>
                <li>
                  <i className="fa-solid fa-phone" />
                  <span>
                    <a href="tel:+924237356088">042-37356088</a>, <a href="tel:+924237210999">042-37210999</a>,{' '}
                    <a href="tel:+924237113524">0423-7113524</a>
                  </span>
                </li>
                <li>
                  <i className="fa-regular fa-clock" />
                  <span>
                    Mon – Sat: 9:00 AM – 8:00 PM
                    <br />
                    Sunday: Closed
                  </span>
                </li>
              </ul>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Aashiyana+Lights+2-A+Beadon+Road+Lahore"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                Get Directions <i className="fa-solid fa-arrow-right" />
              </a>
            </article>

            <article className="showroom-card" data-animate="fade-up" data-delay="150">
              <div className="showroom-card__top">
                <span className="showroom-card__num">02</span>
                <span className="showroom-card__tag">
                  <i className="fa-solid fa-store" /> Showroom
                </span>
              </div>
              <h3>DHA Lahore Cantt</h3>
              <ul className="showroom-meta">
                <li>
                  <i className="fa-solid fa-location-dot" />
                  <span>Main Boulevard, DHA Lahore Cantt</span>
                </li>
                <li>
                  <i className="fa-solid fa-phone" />
                  <span>
                    <a href="tel:+924236666650">042-36666650</a> – <a href="tel:+924236666651">51</a>
                  </span>
                </li>
                <li>
                  <i className="fa-regular fa-clock" />
                  <span>
                    Mon – Sat: 9:00 AM – 8:00 PM
                    <br />
                    Sunday: Closed
                  </span>
                </li>
              </ul>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Aashiyana+Lights+Main+Boulevard+DHA+Lahore+Cantt"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                Get Directions <i className="fa-solid fa-arrow-right" />
              </a>
            </article>

            <article className="showroom-card" data-animate="fade-up" data-delay="300">
              <div className="showroom-card__top">
                <span className="showroom-card__num">03</span>
                <span className="showroom-card__tag">
                  <i className="fa-solid fa-store" /> Showroom
                </span>
              </div>
              <h3>College Road</h3>
              <ul className="showroom-meta">
                <li>
                  <i className="fa-solid fa-location-dot" />
                  <span>13-C1, College Road, Lahore</span>
                </li>
                <li>
                  <i className="fa-solid fa-phone" />
                  <span>
                    <a href="tel:+924235242002">042-35242002</a>
                  </span>
                </li>
                <li>
                  <i className="fa-regular fa-clock" />
                  <span>
                    Mon – Sat: 9:00 AM – 8:00 PM
                    <br />
                    Sunday: Closed
                  </span>
                </li>
              </ul>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Aashiyana+Lights+13-C1+College+Road+Lahore"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                Get Directions <i className="fa-solid fa-arrow-right" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-header" data-animate="fade-up">
            <span className="section-label">Client Love</span>
            <h2 className="section-title">
              What Our Clients <em>Say</em>
            </h2>
          </div>
          <div className="testimonials-track">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>
                &quot;Aashiyana transformed our entire villa with their breathtaking chandelier collection. The quality
                and craftsmanship is unmatched.&quot;
              </p>
              <div className="testimonial-author">
                <strong>Ahmed R.</strong>
                <span>DHA Phase 6, Lahore</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>
                &quot;From consultation to installation, the entire experience was flawless. Our restaurant lighting has
                become a talking point among our guests.&quot;
              </p>
              <div className="testimonial-author">
                <strong>Sara K.</strong>
                <span>Gulberg, Lahore</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>
                &quot;We furnished our entire home with garden lights and interior pendants from Aashiyana. 30 years of
                trust — there is no better option.&quot;
              </p>
              <div className="testimonial-author">
                <strong>Usman T.</strong>
                <span>Bahria Town, Lahore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-cta">
        <div className="contact-cta__glow" aria-hidden="true" />
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info" data-animate="fade-right">
              <span className="section-label">Get In Touch</span>
              <h2 className="section-title">
                Let&apos;s Light Up
                <br />
                Your <em>Space</em>
              </h2>
              <p className="contact-lead">
                Visit any of our three showrooms or reach out for a free consultation. Our lighting designers are ready
                to help you create the perfect ambiance.
              </p>
              <div className="contact-details">
                <a href="tel:+924237356088" className="contact-card">
                  <span className="contact-card__icon" aria-hidden="true">
                    <i className="fa-solid fa-phone" />
                  </span>
                  <div>
                    <strong>Call Us</strong>
                    <span className="contact-card__value">042-37356088</span>
                  </div>
                </a>
                <a href="mailto:info@aashiyanainterior.com" className="contact-card">
                  <span className="contact-card__icon" aria-hidden="true">
                    <i className="fa-solid fa-envelope" />
                  </span>
                  <div>
                    <strong>Email</strong>
                    <span className="contact-card__value">info@aashiyanainterior.com</span>
                  </div>
                </a>
                <div className="contact-card contact-card--static">
                  <span className="contact-card__icon" aria-hidden="true">
                    <i className="fa-regular fa-clock" />
                  </span>
                  <div>
                    <strong>Hours</strong>
                    <span className="contact-card__value">Mon – Sat: 9:00 AM – 8:00 PM</span>
                  </div>
                </div>
              </div>
              <p className="contact-footnote">
                Prefer to visit in person?{' '}
                <a href="#showroom" className="contact-footnote__link">
                  Find a showroom near you
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="contact-form-wrap" data-animate="fade-left">
              <form className="contact-form" id="contactForm">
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
                  <label htmlFor="interest" className="form-label">
                    Interest
                  </label>
                  <select id="interest" name="interest" defaultValue="">
                    <option value="" disabled>
                      What are you looking for?
                    </option>
                    <option value="chandeliers">Chandeliers</option>
                    <option value="pendants">Pendant Lights</option>
                    <option value="wall">Wall Sconces</option>
                    <option value="outdoor">Outdoor / Garden</option>
                    <option value="commercial">Commercial / LED</option>
                    <option value="lamps">Table / Floor Lamps</option>
                    <option value="consultation">Home Consultation</option>
                    <option value="other">Other</option>
                  </select>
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
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" /> We typically reply within one business day.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

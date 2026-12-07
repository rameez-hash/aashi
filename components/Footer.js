import Link from 'next/link';
import { collections } from '@/lib/collections';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <img src="/assets/images/logo.png" alt="Aashiyana Lights & Accessories" className="logo-img" />
            </Link>
            <p>Illuminating homes with world-class lighting solutions since 1995.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/#home">Home</Link>
              </li>
              <li>
                <Link href="/#about">About Us</Link>
              </li>
              <li>
                <Link href="/#categories">Collections</Link>
              </li>
              <li>
                <Link href="/#showroom">Showrooms</Link>
              </li>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Collections</h4>
            <ul>
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}`}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <i className="fa-solid fa-location-dot" /> 2-A Beadon Road, Lahore
              </li>
              <li>
                <i className="fa-solid fa-location-dot" /> Main Boulevard, DHA Lahore Cantt
              </li>
              <li>
                <i className="fa-solid fa-location-dot" /> 13-C1, College Road, Lahore
              </li>
              <li>
                <i className="fa-solid fa-phone" /> <a href="tel:+924237356088">042-37356088</a>
              </li>
              <li>
                <i className="fa-solid fa-envelope" />{' '}
                <a href="mailto:info@aashiyanainterior.com">info@aashiyanainterior.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Aashiyana Lights &amp; Accessories. All Rights Reserved.</p>
          <p>Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}

'use client';

import Link from 'next/link';
import { collections } from '@/lib/collections';

export default function Header({ solid = false }) {
  return (
    <header id="main-header" className={solid ? 'scrolled' : undefined}>
      <nav className="nav-container">
        <Link href="/" className="logo">
          <img src="/assets/images/logo.png" alt="Aashiyana Lights & Accessories" className="logo-img" />
        </Link>

        <ul className="nav-links" id="navLinks">
          <li>
            <Link href="/#home" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link href="/#about" className="nav-link">
              About
            </Link>
          </li>
          <li className="nav-item has-dropdown">
            <Link href="/#categories" className="nav-link">
              Product <i className="fa-solid fa-chevron-down nav-caret" />
            </Link>
            <ul className="dropdown-menu">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}`} className="dropdown-link">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          <li>
            <Link href="/#showroom" className="nav-link">
              Showroom
            </Link>
          </li>
          <li>
            <Link href="/#faq" className="nav-link">
              FAQ
            </Link>
          </li>
          <li>
            <Link href="/#contact" className="nav-link">
              Contact
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <a href="tel:+924237356088" className="nav-phone">
            <i className="fa-solid fa-phone" />
            <span>042-37356088</span>
          </a>
          <button className="hamburger" id="hamburger" aria-label="Toggle menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

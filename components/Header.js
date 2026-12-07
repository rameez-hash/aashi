'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { collections } from '@/lib/collections';

export default function Header({ solid = false }) {
  const pathname = usePathname();
  const dropdownRef = useRef(null);
  const [menuLocked, setMenuLocked] = useState(false);

  useEffect(() => {
    setMenuLocked(false);
    document.getElementById('navLinks')?.classList.remove('open');
    document.getElementById('hamburger')?.classList.remove('active');
    document.body.style.overflow = '';
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [pathname]);

  const lockDropdown = () => {
    setMenuLocked(true);
    dropdownRef.current?.classList.remove('open');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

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
          <li
            ref={dropdownRef}
            className={`nav-item has-dropdown${menuLocked ? ' is-closed' : ''}`}
            onMouseLeave={() => setMenuLocked(false)}
          >
            <Link href="/#categories" className="nav-link">
              Product <i className="fa-solid fa-chevron-down nav-caret" />
            </Link>
            <ul className="dropdown-menu">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="dropdown-link"
                    onClick={lockDropdown}
                  >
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
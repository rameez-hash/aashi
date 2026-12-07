'use client';

import { useEffect } from 'react';

export default function SiteEffects() {
  useEffect(() => {
    const preloader = document.getElementById('preloader');
    const hide = () => preloader?.classList.add('hidden');
    const t1 = setTimeout(hide, 600);
    const t2 = setTimeout(hide, 3000);

    const header = document.getElementById('main-header');
    const backToTop = document.getElementById('backToTop');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    const onScroll = () => {
      header?.classList.toggle('scrolled', window.scrollY > 60);
      backToTop?.classList.toggle('visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const toggleMenu = () => {
      hamburger?.classList.toggle('active');
      navLinks?.classList.toggle('open');
      document.body.style.overflow = navLinks?.classList.contains('open') ? 'hidden' : '';
    };
    hamburger?.addEventListener('click', toggleMenu);

    navLinks?.querySelectorAll('.has-dropdown > .nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          link.parentElement.classList.toggle('open');
        }
      });
    });

    const closeNav = (e) => {
      const link = e.currentTarget;
      if (link.closest('.has-dropdown') && link.classList.contains('nav-link') && window.innerWidth <= 768) {
        return;
      }
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('open');
      document.body.style.overflow = '';
      navLinks?.querySelectorAll('.has-dropdown').forEach((item) => item.classList.remove('open'));
    };
    navLinks?.querySelectorAll('.nav-link, .dropdown-link').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    const animatedEls = document.querySelectorAll('[data-animate]');
    const observerAnim = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add('animated'), parseInt(delay, 10));
            observerAnim.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    animatedEls.forEach((el) => observerAnim.observe(el));

    backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const form = document.getElementById('contactForm');
    const onSubmit = (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Inquiry Sent!';
        setTimeout(() => {
          form.reset();
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }, 1200);
    };
    form?.addEventListener('submit', onSubmit);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('scroll', onScroll);
      hamburger?.removeEventListener('click', toggleMenu);
      form?.removeEventListener('submit', onSubmit);
      observerAnim.disconnect();
    };
  }, []);

  return null;
}

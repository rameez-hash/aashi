/* ═══════════════════════════════════════════════════════════
   AASHIYANA LIGHTS — Interactive JavaScript
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Preloader ─────────────────────────────────────── */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  });
  // Fallback: hide after 3s even if load event fires early
  setTimeout(() => preloader.classList.add('hidden'), 3000);

  /* ── Sticky Header ─────────────────────────────────── */
  const header = document.getElementById('main-header');
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ── Mobile Nav Toggle ─────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Dropdown toggle (mobile) + close nav on link click
  navLinks.querySelectorAll('.has-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  navLinks.querySelectorAll('.nav-link, .dropdown-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.closest('.has-dropdown') && link.classList.contains('nav-link') && window.innerWidth <= 768) {
        return;
      }
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
      navLinks.querySelectorAll('.has-dropdown').forEach(item => item.classList.remove('open'));
    });
  });

  /* ── Active Nav on Scroll ──────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinkEls.forEach(link => {
          link.classList.toggle('active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });

  sections.forEach(section => observerNav.observe(section));

  /* ── Scroll Animations ─────────────────────────────── */
  const animatedEls = document.querySelectorAll('[data-animate]');

  const observerAnim = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, parseInt(delay));
        observerAnim.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedEls.forEach(el => observerAnim.observe(el));

  /* ── Counter Animation ─────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');

  const observerCount = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();

        const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const value = Math.round(easeOutQuart(progress) * target);
          el.textContent = value.toLocaleString();
          if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
        observerCount.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observerCount.observe(c));

  /* ── Back to Top ───────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Smooth Scroll for Anchor Links ────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = header.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Contact Form Handler ──────────────────────────── */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate submission (replace with real endpoint)
    setTimeout(() => {
      btn.textContent = '✓ Inquiry Sent!';
      btn.style.background = '#25D366';

      setTimeout(() => {
        form.reset();
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });

  /* ── Parallax on Hero (desktop only) ───────────────── */
  if (window.matchMedia('(min-width: 769px)').matches) {
    const heroBg = document.querySelector('.hero-bg img');
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(${1.05 + scrolled * 0.0002}) translateY(${scrolled * 0.15}px)`;
      }
    }, { passive: true });
  }

});

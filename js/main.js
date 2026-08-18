// Nav solid state: IntersectionObserver on a top sentinel, never a scroll listener.
const navSentinel = document.getElementById('nav-sentinel');
const nav = document.getElementById('nav');
if (navSentinel && nav) {
  const navObserver = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('solid', !entry.isIntersecting);
    },
    { rootMargin: '-1px 0px 0px 0px', threshold: 0 }
  );
  navObserver.observe(navSentinel);
}

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const burger = document.getElementById('burger');
if (menuToggle && mobileMenu && burger) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal via IntersectionObserver (no scroll listeners)
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Lightweight magnetic hover on the primary CTA, transform-only, bounded to one element
const magnetic = document.querySelectorAll('[data-magnetic]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  magnetic.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.12}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// Contact form: no backend on this static site, so submissions go straight to
// Web3Forms, which relays them to sahanags.2010@gmail.com. This actually
// delivers the email regardless of whether the visitor has a local mail
// client configured, unlike a mailto: link.
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    const submitButton = form.querySelector('button[type="submit"]');
    const requiredFields = form.querySelectorAll('[required]');
    let valid = true;
    requiredFields.forEach((field) => {
      if (!field.value.trim()) valid = false;
    });
    if (!valid) {
      status.textContent = 'Please fill in every field before sending.';
      status.style.color = '#c98a6b';
      return;
    }
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    submitButton.disabled = true;
    status.textContent = 'Sending...';
    status.style.color = '';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: form.access_key.value,
          botcheck: form.botcheck.checked,
          name,
          email,
          message,
          subject: `Portfolio contact from ${name}`,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed');
      }
      status.textContent = "Thanks, I'll get back to you within two business days.";
      status.style.color = '#90aaf0';
      form.reset();
    } catch (err) {
      status.textContent = 'Something went wrong. Please email sahanags.2010@gmail.com directly.';
      status.style.color = '#c98a6b';
    } finally {
      submitButton.disabled = false;
    }
  });
}

// Click-to-play video posters: swap a poster image for the real embed on click, not on load.
// An <iframe> is a replaced element, so `h-full` never reliably resolves against an
// `aspect-video` ancestor (percentage heights on replaced elements fall back to the
// intrinsic ~150px default in every browser tested). Reading the container's rendered
// height at click time and setting it explicitly in pixels sidesteps that entirely; width
// stays responsive via the `w-full` class.
document.querySelectorAll('.video-poster').forEach((el) => {
  const activate = () => {
    const src = el.getAttribute('data-video-src');
    if (!src) return;
    const height = el.getBoundingClientRect().height;
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.className = 'w-full';
    iframe.style.height = `${height}px`;
    iframe.style.display = 'block';
    iframe.setAttribute('allow', 'autoplay');
    iframe.setAttribute('title', el.getAttribute('data-video-title') || 'Video');
    el.replaceChildren(iframe);
    el.style.backgroundImage = 'none';
    el.classList.remove('cursor-pointer', 'group');
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
  };
  el.addEventListener('click', activate);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate();
    }
  });
});

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

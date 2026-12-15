/* ==========================================================================
   FATHIMANUZRA — Portfolio Interactive Script
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initYear();
    initNavbar();
    initMobileMenu();
    initTypingEffect();
    initScrollReveal();
    initActiveNavHighlight();
    initSkillFilter();
    initBackToTop();
    initPlaceholderFeedback();
    initCopyButtons();
    initContactForm();
    initAmbientParticles();
  });

  /* -------------------- 1. PRELOADER -------------------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hidePreloader = () => {
      preloader.classList.add('hidden');
    };

    window.addEventListener('load', () => {
      setTimeout(hidePreloader, 220);
    });

    // Fallback safeguard so content is never blocked
    setTimeout(hidePreloader, 1200);
  }

  /* -------------------- 2. DYNAMIC COPYRIGHT YEAR -------------------- */
  function initYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -------------------- 3. STICKY NAVBAR SCROLL STATE -------------------- */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------------------- 4. MOBILE HAMBURGER MENU -------------------- */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    const closeMenu = () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) &&
        !hamburger.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  /* -------------------- 5. HERO TYPING ANIMATION -------------------- */
  function initTypingEffect() {
    const typedEl = document.getElementById('typed-text');
    if (!typedEl) return;

    const phrases = [
      'Aspiring Software Developer',
      'IT Student',
      'Web Development Enthusiast',
      'Technology Explorer'
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      typedEl.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 380);
          return;
        }
        setTimeout(tick, 42);
      } else {
        charIndex += 1;
        typedEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex >= currentPhrase.length) {
          isDeleting = true;
          setTimeout(tick, 1850);
          return;
        }
        setTimeout(tick, 75);
      }
    };

    setTimeout(tick, 1800);
  }

  /* -------------------- 6. SCROLL REVEAL ANIMATIONS -------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* -------------------- 7. ACTIVE SECTION HIGHLIGHTING -------------------- */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    };

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -50% 0px',
        threshold: 0.01
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* -------------------- 8. TECHNICAL SKILLS FILTER -------------------- */
  function initSkillFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillBlocks = document.querySelectorAll('.skill-category-block');
    if (!filterButtons.length || !skillBlocks.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-selected', String(isCurrent));
        });

        skillBlocks.forEach((block) => {
          const matches = selected === 'all' || block.dataset.category === selected;
          block.classList.toggle('is-hidden', !matches);
          if (matches) {
            block.classList.add('revealed');
          }
        });
      });
    });
  }

  /* -------------------- 9. BACK TO TOP BUTTON -------------------- */
  function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    const toggleVisibility = () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 420);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------------------- 10. TOAST & PLACEHOLDER LINK HANDLER -------------------- */
  function showToast(title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';

    const strong = document.createElement('strong');
    strong.textContent = title;
    const text = document.createElement('span');
    text.textContent = message;

    toast.appendChild(strong);
    toast.appendChild(text);
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  function initPlaceholderFeedback() {
    const placeholderLinks = document.querySelectorAll('[data-placeholder-label]');
    placeholderLinks.forEach((el) => {
      el.addEventListener('click', (event) => {
        const href = el.getAttribute('href') || '';
        // Only intercept if still pointing to an internal section placeholder
        if (href.startsWith('#')) {
          event.preventDefault();
          const label = el.dataset.placeholderLabel || 'Editable Link';
          const note = el.dataset.placeholderNote || 'Update this placeholder link in index.html.';
          showToast(label + ' (Placeholder)', note);
        }
      });
    });
  }

  /* -------------------- 11. COPY CONTACT INFO -------------------- */
  function initCopyButtons() {
    const copyButtons = document.querySelectorAll('[data-copy]');
    copyButtons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          const original = btn.textContent;
          btn.textContent = 'Copied!';
          showToast('Copied to Clipboard', value);
          setTimeout(() => {
            btn.textContent = original;
          }, 1800);
        } catch {
          showToast('Copy Unavailable', 'Please copy the email address manually.');
        }
      });
    });
  }

  /* -------------------- 12. STATIC-COMPATIBLE CONTACT FORM -------------------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    if (!form || !statusBox || !submitBtn) return;

    const showStatus = (type, htmlMessage) => {
      statusBox.className = 'form-status ' + type;
      statusBox.innerHTML = htmlMessage;
      statusBox.hidden = false;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = form.querySelector('#contact-name').value.trim();
      const email = form.querySelector('#contact-email').value.trim();
      const subject = form.querySelector('#contact-subject').value.trim();
      const message = form.querySelector('#contact-message').value.trim();

      if (!name || !email || !subject || !message) {
        showStatus('error', 'Please fill in all fields (Name, Email, Subject, and Message) before sending.');
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        showStatus('error', 'Please enter a valid email address.');
        return;
      }

      const endpoint = (form.dataset.formEndpoint || form.getAttribute('action') || '').trim();
      const isPlaceholderEndpoint = !endpoint || endpoint.includes('YOUR_FORM_ID');

      // Honest handling: do NOT pretend a message was delivered if form service isn't configured yet
      if (isPlaceholderEndpoint) {
        const mailtoSubject = encodeURIComponent('[Portfolio] ' + subject);
        const mailtoBody = encodeURIComponent(
          `Hi Fathima Nuzra,\n\nFrom: ${name} (${email})\n\n${message}`
        );
        const placeholderEmail =
          document.getElementById('email-placeholder-link')?.textContent?.trim() ||
          'fathimanuzra.placeholder@example.com';

        showStatus(
          'info',
          `<strong>Form Endpoint Not Configured Yet:</strong> This static form is ready for Formspree, Web3Forms, or Netlify Forms, so no message was sent automatically. Replace <code>YOUR_FORM_ID</code> in <code>index.html</code> to enable live submissions, or <a href="mailto:${placeholderEmail}?subject=${mailtoSubject}&body=${mailtoBody}">open your email app</a> to send this message directly.`
        );
        return;
      }

      submitBtn.disabled = true;
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.textContent = 'Sending...';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });

        if (response.ok) {
          showStatus('success', 'Thank you, ' + escapeHtml(name) + '! Your message has been sent successfully.');
          form.reset();
        } else {
          showStatus('error', 'Unable to send message right now. Please verify your form endpoint or reach out via email.');
        }
      } catch {
        showStatus('error', 'Network error while sending message. Please check your connection or use the email link.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* -------------------- 13. LIGHTWEIGHT AMBIENT PARTICLES -------------------- */
  function initAmbientParticles() {
    const canvas = document.getElementById('bg-particles');
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationId = null;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.max(18, Math.floor(width / 32)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.7 + 0.6,
        alpha: Math.random() * 0.45 + 0.2
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - distSq / 15000) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        draw();
      }
    });
  }
})();

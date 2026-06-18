// Site-wide interactions: sticky navbar, mobile menu, scroll animations (AOS),
// sliders (Swiper), animated counters, FAQ accordion and the contact form.

document.addEventListener('DOMContentLoaded', () => {
  const WA_PHONE = '919821008139';

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80, disable: reduceMotion });
  }

  // Sticky navbar shadow on scroll
  const navbar = document.querySelector('[data-navbar]');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('nav-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile slide-in menu
  const menuToggles = document.querySelectorAll('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const menuBackdrop = document.querySelector('[data-menu-backdrop]');
  const setExpanded = (state) => menuToggles.forEach((b) => b.setAttribute('aria-expanded', String(state)));
  const closeMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.add('translate-x-full');
    menuBackdrop?.classList.add('opacity-0', 'pointer-events-none');
    setExpanded(false);
    document.body.classList.remove('overflow-hidden');
  };
  const openMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('translate-x-full');
    menuBackdrop?.classList.remove('opacity-0', 'pointer-events-none');
    setExpanded(true);
    document.body.classList.add('overflow-hidden');
  };
  menuToggles.forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    open ? closeMenu() : openMenu();
  }));
  menuBackdrop?.addEventListener('click', closeMenu);
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // Sliders
  if (window.Swiper) {
    if (document.querySelector('.services-swiper')) {
      new Swiper('.services-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        grabCursor: true,
        autoplay: { delay: 4200, disableOnInteraction: false },
        pagination: { el: '.services-swiper .swiper-pagination', clickable: true },
        navigation: { nextEl: '.services-next', prevEl: '.services-prev' },
        breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      });
    }
    if (document.querySelector('.testimonials-swiper')) {
      new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        grabCursor: true,
        loop: true,
        autoplay: { delay: 5200, disableOnInteraction: false },
        pagination: { el: '.testimonials-swiper .swiper-pagination', clickable: true },
        breakpoints: { 768: { slidesPerView: 2 } },
      });
    }
  }

  // Animated number counters
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const runCounter = (el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window && !reduceMotion) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach((c) => io.observe(c));
    } else {
      counters.forEach((c) => { c.textContent = c.getAttribute('data-counter') + (c.getAttribute('data-suffix') || ''); });
    }
  }

  // FAQ accordion
  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const trigger = item.querySelector('[data-faq-trigger]');
    const panel = item.querySelector('[data-faq-panel]');
    const icon = item.querySelector('[data-faq-icon]');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('[data-faq-item]').forEach((other) => {
        if (other === item) return;
        other.querySelector('[data-faq-trigger]')?.setAttribute('aria-expanded', 'false');
        const op = other.querySelector('[data-faq-panel]');
        if (op) op.style.maxHeight = null;
        other.querySelector('[data-faq-icon]')?.classList.remove('rotate-180');
      });
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
      icon?.classList.toggle('rotate-180', !isOpen);
    });
  });

  const openWhatsApp = (url) => {
    const isMobile = /Android|iPhone|iPad|iPod|Mobile|WhatsApp/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
      return;
    }
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = url;
  };

  // Contact enquiry form -> WhatsApp
  const enquiryForm = document.querySelector('[data-enquiry-form]');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = new FormData(enquiryForm);
      const status = enquiryForm.querySelector('[data-form-status]');
      const name = String(form.get('name') || '').trim();
      const phone = String(form.get('phone') || '').trim();
      const interest = String(form.get('interest') || '').trim();
      const message = String(form.get('message') || '').trim();
      const consent = form.get('consent');

      const setStatus = (text, isError) => {
        if (!status) return;
        status.textContent = text;
        status.classList.toggle('text-red-600', Boolean(isError));
        status.classList.toggle('text-teal', !isError);
      };

      if (!name || !phone || !interest || !consent) {
        setStatus('Please complete the required fields and provide consent.', true);
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 10) {
        setStatus('Please enter a valid 10-digit phone number.', true);
        enquiryForm.querySelector('#phone')?.focus();
        return;
      }

      const text = [
        'Hello Ramjanm Investment & Consultancy,',
        `My name is ${name}.`,
        `Phone: ${phone}`,
        `I would like guidance about: ${interest}.`,
        message ? `Message: ${message}` : '',
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
      setStatus('Opening WhatsApp so you can review and send your enquiry.', false);
      openWhatsApp(waUrl);
    });
  }
});

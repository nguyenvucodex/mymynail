document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const bookingForm = document.querySelector('.booking-form');
  const faqItems = document.querySelectorAll('.faq-item');
  const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  const zaloPhone = '0909123456';

  document.body.classList.add('is-ready');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }


  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');

    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((otherItem) => {
        otherItem.classList.remove('is-open');
        otherItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(bookingForm);
      const name = String(formData.get('name') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const date = String(formData.get('date') || '').trim();
      const formattedDate = date ? new Date(`${date}T00:00:00`).toLocaleDateString('vi-VN') : 'Chưa chọn ngày';

      const message = [
        'Xin chào Mymy Nail, mình muốn đặt lịch làm nail.',
        `Họ tên: ${name || 'Chưa nhập'}`,
        `Số điện thoại: ${phone || 'Chưa nhập'}`,
        `Dịch vụ: ${service || 'Chưa chọn'}`,
        `Ngày mong muốn: ${formattedDate}`,
        'Mymy Nail tư vấn giúp mình khung giờ phù hợp nhé.'
      ].join('\n');

      try {
        await navigator.clipboard?.writeText(message);
      } catch (error) {
        // Some browsers block clipboard access; the Zalo link still opens below.
      }

      const zaloUrl = `https://zalo.me/${zaloPhone}?text=${encodeURIComponent(message)}`;
      window.open(zaloUrl, '_blank', 'noopener,noreferrer');
    });
  }

  const revealItems = document.querySelectorAll(
    '.section-heading, .service-card, .price-card, .gallery-item, .review-card, .staff-card, .faq-item, .booking-panel, .footer-main > *'
  );

  revealItems.forEach((item, index) => {
    item.classList.add('reveal-on-scroll');
    item.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = () => {
    const scrollPosition = window.scrollY + 140;
    let currentId = 'home';

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPosition) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  let ticking = false;
  const handleScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header?.classList.toggle('is-scrolled', window.scrollY > 24);
      document.documentElement.style.setProperty('--scroll-y', String(window.scrollY));
      setActiveLink();
      ticking = false;
    });
  };

  setActiveLink();
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});





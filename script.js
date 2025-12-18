// =========================
// Paposta Store - script.js
// =========================

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------
  // ✅ القائمة الجانبية للجوال
  // -------------------------
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      menuToggle.classList.toggle('open');

      const lines = menuToggle.querySelectorAll('.menu-line');
      if (menuToggle.classList.contains('open')) {
        lines[0].style.transform = 'translateY(6px) rotate(45deg)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'translateY(-6px) rotate(-45deg)';
      } else {
        lines[0].style.transform = '';
        lines[1].style.opacity = '';
        lines[2].style.transform = '';
      }
    });

    mobileNav.addEventListener('click', (e) => {
      if (e.target.classList.contains('mobile-nav-link')) {
        mobileNav.classList.remove('open');
        menuToggle.classList.remove('open');

        const lines = menuToggle.querySelectorAll('.menu-line');
        lines[0].style.transform = '';
        lines[1].style.opacity = '';
        lines[2].style.transform = '';
      }
    });
  }

  // -------------------------
  // ✅ سلايدر آراء العملاء
  // -------------------------
  const testimonialCards = Array.from(
    document.querySelectorAll('.testimonial-card')
  );
  const dots = Array.from(document.querySelectorAll('.slider-dot'));
  const prevBtn = document.querySelector('.slider-btn-prev');
  const nextBtn = document.querySelector('.slider-btn-next');

  let currentSlide = 0;
  let autoPlayInterval = null;
  const AUTO_PLAY_DELAY = 6000;

  function showSlide(index) {
    if (!testimonialCards.length) return;

    if (index < 0) index = testimonialCards.length - 1;
    if (index >= testimonialCards.length) index = 0;

    testimonialCards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    currentSlide = index;
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlideFn() {
    showSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  }

  if (testimonialCards.length) {
    showSlide(0);
    startAutoPlay();

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlideFn();
        startAutoPlay();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showSlide(i);
        startAutoPlay();
      });
    });

    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
      slider.addEventListener('mouseenter', stopAutoPlay);
      slider.addEventListener('mouseleave', startAutoPlay);
    }
  }

  // -------------------------
  // ✅ نموذج الاشتراك
  // -------------------------
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const messageEl = document.getElementById('newsletter-message');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = emailInput.value.trim();

      if (!email) {
        messageEl.textContent = 'يرجى إدخال بريدك الإلكتروني.';
        messageEl.className = 'form-message error';
        return;
      }

      if (!isValidEmail(email)) {
        messageEl.textContent = 'البريد الإلكتروني غير صالح.';
        messageEl.className = 'form-message error';
        return;
      }

      messageEl.textContent = 'تم الاشتراك بنجاح! شكرًا لانضمامك.';
      messageEl.className = 'form-message success';
      newsletterForm.reset();

      setTimeout(() => {
        messageEl.textContent = '';
        messageEl.className = 'form-message';
      }, 4000);
    });
  }

  // -------------------------
  // ✅ تحديث سنة الفوتر تلقائيًا
  // -------------------------
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // -------------------------
  // ✅ التمرير السلس للروابط الداخلية
  // -------------------------
  const internalLinks = document.querySelectorAll(
    'a[href^="#"]:not([href="#"])'
  );

  internalLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        e.preventDefault();
        const offsetTop = targetEl.offsetTop - 80;

        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      }
    });
  });
});

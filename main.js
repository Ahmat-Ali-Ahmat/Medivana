/* ============================================
   MEDIVANA GLOBAL — MAIN JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky header ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.classList.toggle('active', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-copy, .about-visual, .treatment-card, .why-item, .hospital-card, .journey-step, .contact-card, .partnership-grid > div'
  );
  revealTargets.forEach(el => el.classList.add('sr'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), (i % 4) * 90);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => io.observe(el));

  /* ---------- Hospitals carousel ---------- */
  const track = document.getElementById('hospitalsTrack');
  const prevBtn = document.getElementById('hospPrev');
  const nextBtn = document.getElementById('hospNext');

  if (track) {
    let position = 0;

    const getStep = () => {
      const card = track.querySelector('.hospital-card');
      if (!card) return 300;
      const style = window.getComputedStyle(track);
      const gap = parseInt(style.columnGap || style.gap || '24', 10);
      return card.offsetWidth + gap;
    };

    const getMaxScroll = () => {
      return Math.max(0, track.scrollWidth - track.parentElement.offsetWidth);
    };

    const updateTrack = () => {
      const max = getMaxScroll();
      if (position > 0) position = 0;
      if (position < -max) position = -max;
      track.style.transform = `translateX(${position}px)`;
    };

    nextBtn.addEventListener('click', () => {
      position -= getStep();
      updateTrack();
    });

    prevBtn.addEventListener('click', () => {
      position += getStep();
      updateTrack();
    });

    window.addEventListener('resize', updateTrack);
  }

  /* ---------- Testimonials slider ---------- */
  const testiTrack = document.getElementById('testiTrack');
  const testiDotsWrap = document.getElementById('testiDots');

  if (testiTrack) {
    const slides = testiTrack.querySelectorAll('.testimonial-card');
    let current = 0;
    let autoTimer;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      testiDotsWrap.appendChild(dot);
    });

    const dots = testiDotsWrap.querySelectorAll('button');

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      testiTrack.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
      resetAuto();
    }

    function resetAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), 6000);
    }

    resetAuto();
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

});

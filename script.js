// Появление карточек + плавающие сердечки по клику + логика карусели

document.addEventListener('DOMContentLoaded', () => {
  /* ── 1. Анимация появления элементов ── */
  const appear = document.querySelectorAll(
    '.card, .title, .subtitle, .btn, .carousel, .carousel-caption'
  );
  appear.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, 120 * i);
  });

  /* ── 2. Карусель (если она есть на странице) ── */
  const track = document.querySelector('.carousel-track');
  if (track) {
    const images = track.querySelectorAll('.carousel-img');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const dotsWrap = document.getElementById('dots');
    let current = 0;
    const total = images.length;

    // Создаём точки
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
    const dots = dotsWrap.querySelectorAll('.dot');

    function show(index) {
      images.forEach((img, i) => img.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
      current = index;
    }

    function goTo(index) {
      show((index + total) % total);
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // Стрелки клавиатуры
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    // Свайпы на телефоне
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        diff < 0 ? next() : prev();
      }
    });

    // Автопрокрутка раз в 5 секунд
    let auto = setInterval(next, 5000);
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(auto));
    carousel.addEventListener('mouseleave', () => { auto = setInterval(next, 5000); });
  }

  /* ── 3. Сердечко по клику в пустом месте ── */
  document.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('.card') ||
        e.target.closest('.carousel') || e.target.closest('.btn')) return;

    const heart = document.createElement('div');
    heart.textContent = '💜';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = '28px';
    heart.style.zIndex = 9999;
    heart.style.transition = 'transform 1s ease, opacity 1s ease';
    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = 'translate(-50%, -100px) scale(1.8)';
      heart.style.opacity = 0;
    });

    setTimeout(() => heart.remove(), 1100);
  });
    /* ── 4. Конверт (только если он есть на странице) ── */
  const envelope = document.getElementById('envelope');
  if (envelope) {
    const hint = document.getElementById('envelopeHint');
    envelope.addEventListener('click', () => {
      envelope.classList.toggle('open');
      if (hint) hint.classList.toggle('hidden', envelope.classList.contains('open'));
    });
  }
});
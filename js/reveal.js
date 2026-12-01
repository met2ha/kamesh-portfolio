KM.reveal = {
  init() {
    this.nav = KM.$('#nav');
    this.links = KM.$$('#navLinks a');
    this.lastY = scrollY;
    this.velocity = 0;

    this.links.forEach((a) => {
      const span = a.firstElementChild;
      span.dataset.text = span.textContent;
    });

    KM.$$('[data-reveal-words]').forEach((el) => KM.splitWords(el, 0.012));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        if (entry.target.dataset.count) this.count(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    KM.$$('.fade, [data-reveal-words], .card, [data-count]').forEach((el) => {
      if (!el.closest('.hero')) io.observe(el);
    });

    this.ticker();
    this.menu();
    addEventListener('scroll', () => this.onScroll(), { passive: true });
    this.onScroll();
  },

  onScroll() {
    const y = scrollY;
    this.nav.classList.toggle('is-solid', y > 40);
    if (Math.abs(y - this.lastY) > 4) {
      this.nav.classList.toggle('is-hidden', y > this.lastY && y > 500 && !this.nav.classList.contains('is-open'));
    }
    this.velocity = y - this.lastY;
    this.lastY = y;

    const mid = innerHeight * 0.45;
    this.links.forEach((a) => {
      const section = KM.$(a.getAttribute('href'));
      const r = section.getBoundingClientRect();
      a.classList.toggle('is-active', r.top < mid && r.bottom > mid);
    });
  },

  count(el) {
    const end = Number(el.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const t = KM.clamp((now - start) / 1200, 0, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  ticker() {
    const track = KM.$('[data-ticker]');
    track.innerHTML += track.innerHTML;
    let offset = 0;
    let speed = 0;
    KM.onFrame(() => {
      speed = KM.lerp(speed, 0.5 + Math.abs(this.velocity) * 0.3, 0.06);
      offset = (offset + speed) % (track.scrollWidth / 2);
      track.style.transform = `translateX(${-offset}px)`;
    });
  },

  menu() {
    KM.$('#navToggle').addEventListener('click', () => this.nav.classList.toggle('is-open'));
    this.links.forEach((a) => a.addEventListener('click', () => this.nav.classList.remove('is-open')));
  },
};

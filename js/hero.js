KM.hero = {
  init() {
    this.title = KM.$('.hero__title');
    KM.splitWords(this.title, 0.05);
    this.apps = KM.$$('[data-app]');
    this.tags = KM.$$('[data-app-label]');
    this.phone = KM.$('#heroPhone');
    this.index = 0;

    this.tags.forEach((tag) => {
      tag.addEventListener('click', () => this.show(Number(tag.dataset.appLabel), true));
    });
    this.show(0);
    this.tilt();
    this.clock();
  },

  reveal() {
    this.title.classList.add('is-in');
    KM.$$('.hero .fade').forEach((el, i) => setTimeout(() => el.classList.add('is-in'), 500 + i * 140));
    this.timer = setInterval(() => this.show(this.index + 1), 3200);
  },

  show(i, manual = false) {
    this.index = (i + this.apps.length) % this.apps.length;
    this.apps.forEach((a, n) => a.classList.toggle('is-active', n === this.index));
    this.tags.forEach((t, n) => t.classList.toggle('is-active', n === this.index));
    if (manual && this.timer) {
      clearInterval(this.timer);
      this.timer = setInterval(() => this.show(this.index + 1), 3200);
    }
  },

  tilt() {
    if (KM.isTouch || KM.reduceMotion) return;
    const visual = KM.$('.hero__visual');
    visual.addEventListener('pointermove', (e) => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      this.phone.style.transform = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    });
    visual.addEventListener('pointerleave', () => { this.phone.style.transform = ''; });
  },

  clock() {
    const el = KM.$('#clock');
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const tick = () => { el.textContent = format.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  },
};

KM.journey = {
  duration: 6000,

  init() {
    this.items = KM.$$('.chapter');
    this.bars = KM.$('#chapBars');
    this.now = KM.$('#chapNow');
    this.index = 0;
    this.elapsed = 0;
    this.visible = false;

    KM.$('#chapTotal').textContent = String(this.items.length).padStart(2, '0');
    this.bars.innerHTML = this.items.map((_, i) => `<button aria-label="Chapter ${i + 1}"><i></i></button>`).join('');
    this.barEls = KM.$$('button', this.bars);
    this.barEls.forEach((b, i) => b.addEventListener('click', () => this.go(i)));

    KM.$('#chapPrev').addEventListener('click', () => this.go(this.index - 1));
    KM.$('#chapNext').addEventListener('click', () => this.go(this.index + 1));

    const box = KM.$('#chapters');
    box.addEventListener('pointerenter', () => { this.paused = true; });
    box.addEventListener('pointerleave', () => { this.paused = false; });
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; }, { threshold: 0.4 }).observe(box);

    let last = performance.now();
    KM.onFrame((time) => {
      const dt = time - last;
      last = time;
      if (this.paused || !this.visible) return;
      this.elapsed += dt;
      this.barEls[this.index].firstChild.style.width = `${Math.min(100, (this.elapsed / this.duration) * 100)}%`;
      if (this.elapsed >= this.duration) this.go(this.index + 1);
    });

    this.go(0);
  },

  go(i) {
    this.index = (i + this.items.length) % this.items.length;
    this.elapsed = 0;
    this.items.forEach((el, n) => el.classList.toggle('is-active', n === this.index));
    this.barEls.forEach((b, n) => { b.firstChild.style.width = n < this.index ? '100%' : '0%'; });
    this.now.textContent = String(this.index + 1).padStart(2, '0');
  },
};

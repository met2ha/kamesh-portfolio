KM.work = {
  init() {
    this.cards = KM.$$('.card');
    this.modal = KM.$('#modal');

    KM.$$('#filters button').forEach((btn) => {
      btn.addEventListener('click', () => this.filter(btn));
    });

    this.cards.forEach((card) => {
      card.addEventListener('click', () => this.open(Number(card.dataset.project)));
    });

    KM.$('#modalClose').addEventListener('click', () => this.close());
    this.modal.addEventListener('click', (e) => { if (e.target === this.modal) this.close(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
  },

  filter(btn) {
    KM.$$('#filters button').forEach((b) => b.classList.toggle('is-active', b === btn));
    const type = btn.dataset.filter;
    this.cards.forEach((card) => {
      card.classList.toggle('is-hidden', type !== 'all' && card.dataset.type !== type);
      card.classList.add('is-in');
    });
  },

  open(i) {
    const p = KM.projects[i];
    KM.$('#modalImg').src = KM.$(`.card[data-project="${i}"] img`).src;
    KM.$('#modalImg').alt = p.title;
    KM.$('#modalTag').textContent = p.tag;
    KM.$('#modalTitle').textContent = p.title;
    KM.$('#modalText').textContent = p.text;
    KM.$('#modalList').innerHTML = p.points.map((t) => `<li>${t}</li>`).join('');
    KM.$('#modalStack').innerHTML = p.stack.map((t) => `<span>${t}</span>`).join('');
    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  },
};

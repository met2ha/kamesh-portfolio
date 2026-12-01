KM.contact = {
  init() {
    this.form = KM.$('#contactForm');
    this.note = KM.$('#formNote');
    this.button = KM.$('#fSend');

    KM.$$('[data-copy]').forEach((btn) => btn.addEventListener('click', () => this.copy(btn.dataset.copy)));
    this.form.addEventListener('submit', (e) => this.submit(e));
  },

  async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      KM.toast('Email copied');
    } catch {
      KM.toast(text);
    }
  },

  setNote(message, isError = false) {
    this.note.textContent = message;
    this.note.classList.toggle('is-error', isError);
  },

  async submit(e) {
    e.preventDefault();
    const name = KM.$('#fName').value.trim();
    const email = KM.$('#fEmail').value.trim();
    const message = KM.$('#fMsg').value.trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      this.setNote('Please add your name, a valid email and a message.', true);
      return;
    }
    if (this.form.querySelector('[name="bot-field"]').value) return;

    this.button.disabled = true;
    this.setNote('Sending…');

    try {
      if (!/^https?:$/.test(location.protocol)) throw new Error('preview');
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(this.form)).toString(),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      this.setNote(`Thanks ${name}! Your message has been sent.`);
      KM.toast('Message sent');
      this.form.reset();
    } catch {
      this.setNote('Could not send right now. Please email m.kamesh0504@gmail.com directly.', true);
    } finally {
      this.button.disabled = false;
    }
  },
};

import { useRef, useState } from 'react';
import { toast } from '../lib/toast';

const EMAIL = 'm.kamesh0504@gmail.com';

export default function Contact() {
  const form = useRef(null);
  const [note, setNote] = useState({ text: '', error: false });
  const [sending, setSending] = useState(false);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast('Email copied');
    } catch {
      toast(text);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const f = form.current;
    const name = f.elements.name.value.trim();
    const email = f.elements.email.value.trim();
    const message = f.elements.message.value.trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      setNote({ text: 'Please add your name, a valid email and a message.', error: true });
      return;
    }
    if (f.elements['bot-field'].value) return;

    setSending(true);
    setNote({ text: 'Sending…', error: false });

    try {
      if (!/^https?:$/.test(location.protocol)) throw new Error('preview');
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(f)).toString(),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setNote({ text: `Thanks ${name}! Your message has been sent.`, error: false });
      toast('Message sent');
      f.reset();
    } catch {
      setNote({ text: `Could not send right now. Please email ${EMAIL} directly.`, error: true });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="label label--light"><b>(06)</b> Contact</div>
        <h2 className="contact__title">Let's build your <em>next app.</em></h2>
        <div className="contact__grid">
          <div className="contact__side">
            <button className="contact__mail" data-copy={EMAIL} onClick={() => copy(EMAIL)}>{EMAIL} <span>Copy ↗</span></button>
            <div className="contact__links">
              <a href="https://www.linkedin.com/in/kamesh0504/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="https://github.com/kamesh-m07" target="_blank" rel="noopener">GitHub</a>
              <a href="assets/Kamesh_M_Resume.pdf" download="Kamesh_M_Resume.pdf">Résumé</a>
            </div>
          </div>
          <form className="form" id="contactForm" name="contact" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" noValidate ref={form} onSubmit={submit}>
            <input type="hidden" name="form-name" value="contact" />
            <p className="hp"><label>Leave empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <label className="field"><input type="text" name="name" id="fName" placeholder=" " required /><span>Your name</span></label>
            <label className="field"><input type="email" name="email" id="fEmail" placeholder=" " required /><span>Email</span></label>
            <label className="field"><textarea name="message" id="fMsg" rows="3" placeholder=" " required></textarea><span>Tell me about the role or app</span></label>
            <button type="submit" className="btn btn--accent" id="fSend" disabled={sending}>Send message <span className="btn__arrow">→</span></button>
            <p className={`form__note${note.error ? ' is-error' : ''}`} id="formNote">{note.text}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

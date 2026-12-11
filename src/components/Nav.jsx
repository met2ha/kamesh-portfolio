import { useEffect, useRef, useState } from 'react';
import { scrollState } from '../lib/utils';

const LINKS = [
  ['#about', 'About'],
  ['#work', 'Work'],
  ['#journey', 'Journey'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    let lastY = scrollY;

    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 40);
      if (Math.abs(y - lastY) > 4) {
        setHidden(y > lastY && y > 500 && !openRef.current);
      }
      scrollState.velocity = y - lastY;
      lastY = y;

      const mid = innerHeight * 0.45;
      let current = null;
      LINKS.forEach(([href]) => {
        const section = document.querySelector(href);
        if (!section) return;
        const r = section.getBoundingClientRect();
        if (r.top < mid && r.bottom > mid) current = href;
      });
      setActive(current);
    };

    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const cls = `nav${solid ? ' is-solid' : ''}${hidden ? ' is-hidden' : ''}${open ? ' is-open' : ''}`;

  return (
    <header className={cls} id="nav">
      <div className="container nav__inner">
        <a href="#top" className="logo">Kamesh<i>M</i></a>
        <nav className="nav__links" id="navLinks">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} className={active === href ? 'is-active' : undefined} onClick={() => setOpen(false)}>
              <span data-text={text}>{text}</span>
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <span className="nav__status"><i></i>Available</span>
          <a href="#contact" className="pill-btn">Get in touch</a>
          <button className="nav__toggle" id="navToggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}

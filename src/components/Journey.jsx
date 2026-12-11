import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { onFrame } from '../lib/utils';
import { chapters } from '../data';

const DURATION = 6000;
const pad = (n) => String(n).padStart(2, '0');

export default function Journey() {
  const [index, setIndex] = useState(0);
  const box = useRef(null);
  const bars = useRef([]);
  const state = useRef({ index: 0, elapsed: 0, paused: false, visible: false });

  const go = (i) => {
    const s = state.current;
    s.index = (i + chapters.length) % chapters.length;
    s.elapsed = 0;
    bars.current.forEach((bar, n) => { bar.style.width = n < s.index ? '100%' : '0%'; });
    setIndex(s.index);
  };

  useEffect(() => {
    const s = state.current;
    const io = new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(box.current);

    let last = performance.now();
    const stop = onFrame((time) => {
      const dt = time - last;
      last = time;
      if (s.paused || !s.visible) return;
      s.elapsed += dt;
      bars.current[s.index].style.width = `${Math.min(100, (s.elapsed / DURATION) * 100)}%`;
      if (s.elapsed >= DURATION) go(s.index + 1);
    });

    go(0);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="section journey" id="journey">
      <div className="container">
        <div className="section__top">
          <div className="label"><b>(04)</b> Journey</div>
          <Reveal as="h2" className="heading fade">Step by <em>step</em></Reveal>
        </div>
        <div
          className="chapters"
          id="chapters"
          ref={box}
          onPointerEnter={() => { state.current.paused = true; }}
          onPointerLeave={() => { state.current.paused = false; }}
        >
          <div className="chapters__nav">
            <span className="chapters__count"><b id="chapNow">{pad(index + 1)}</b>/<span id="chapTotal">{pad(chapters.length)}</span></span>
            <div className="chapters__bars" id="chapBars">
              {chapters.map((c, i) => (
                <button key={c.date} aria-label={`Chapter ${i + 1}`} onClick={() => go(i)}>
                  <i ref={(el) => { bars.current[i] = el; }}></i>
                </button>
              ))}
            </div>
            <div className="chapters__btns">
              <button id="chapPrev" aria-label="Previous" onClick={() => go(state.current.index - 1)}>←</button>
              <button id="chapNext" aria-label="Next" onClick={() => go(state.current.index + 1)}>→</button>
            </div>
          </div>
          <div className="chapters__stage">
            {chapters.map((c, i) => (
              <article key={c.date} className={`chapter${index === i ? ' is-active' : ''}`}>
                <span className="chapter__date">{c.date}</span>
                <h3>{c.role} <em>{c.place}</em></h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

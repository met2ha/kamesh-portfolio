import { useEffect, useMemo, useRef, useState } from 'react';
import { isTouch, lerp, onFrame, reduceMotion, scrollState } from '../lib/utils';
import splitWords from '../lib/splitWords';
import { tickerWords } from '../data';

const APP_COUNT = 4;
const TAGS = ['Healthcare', 'Ride & delivery', 'Car marketplace', 'Billing'];

function Ticker() {
  const track = useRef(null);

  useEffect(() => {
    let offset = 0;
    let speed = 0;
    return onFrame(() => {
      const el = track.current;
      speed = lerp(speed, 0.5 + Math.abs(scrollState.velocity) * 0.3, 0.06);
      offset = (offset + speed) % (el.scrollWidth / 2);
      el.style.transform = `translateX(${-offset}px)`;
    });
  }, []);

  // Rendered twice so the loop is seamless (the original doubled the track's innerHTML).
  const words = [...tickerWords, ...tickerWords];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track" data-ticker ref={track}>
        {words.map((w, i) => <span key={i}>{w}</span>)}
      </div>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return <b id="clock">{time}</b>;
}

export default function Hero({ revealed }) {
  const [index, setIndex] = useState(0);
  const [fadesIn, setFadesIn] = useState(0);
  const timer = useRef(null);
  const visual = useRef(null);
  const phone = useRef(null);

  const title = useMemo(() => splitWords(
    <>Hi, I'm Kamesh. I build <em>smooth</em> Flutter apps for <em>Android</em> &amp; <em>iOS.</em></>.props.children,
    0.05,
  ), []);

  const startAuto = () => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setIndex((i) => (i + 1) % APP_COUNT), 3200);
  };

  // Runs once the loader has finished: title words, staggered fades, then the auto-rotating phone.
  useEffect(() => {
    if (!revealed) return undefined;
    const ids = [0, 1, 2].map((i) => setTimeout(() => setFadesIn(i + 1), 500 + i * 140));
    startAuto();
    return () => {
      ids.forEach(clearTimeout);
      clearInterval(timer.current);
    };
  }, [revealed]);

  const show = (i) => {
    setIndex((i + APP_COUNT) % APP_COUNT);
    if (timer.current) startAuto();
  };

  // 3D tilt of the phone following the pointer.
  useEffect(() => {
    if (isTouch || reduceMotion) return undefined;
    const box = visual.current;
    const onMove = (e) => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      phone.current.style.transform = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    };
    const onLeave = () => { phone.current.style.transform = ''; };
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    return () => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const fade = (n, base) => `${base} fade${fadesIn > n ? ' is-in' : ''}`;
  const app = (n, base = 'app') => `${base}${index === n ? ' is-active' : ''}`;

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__meta">
          <span>Flutter Developer</span>
          <span>Tiruppur, India — <Clock /> IST</span>
          <span>Portfolio © 2026</span>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className={`hero__title${revealed ? ' is-in' : ''}`} data-words>{title}</h1>
            <p className={fade(0, 'hero__lead')}>From Figma screens to REST APIs, Firebase and store releases — clean, fast and reliable mobile apps.</p>
            <div className={fade(1, 'hero__actions')}>
              <a href="#work" className="btn btn--ink">See my work <span className="btn__arrow">↘</span></a>
              <a href="assets/Kamesh_M_Resume.pdf" download="Kamesh_M_Resume.pdf" className="btn btn--line">Download résumé</a>
            </div>
          </div>

          <div className={fade(2, 'hero__visual')} ref={visual}>
            <div className="orbit"><span></span><span></span></div>
            <div className="phone" id="heroPhone" ref={phone}>
              <div className="phone__screen">
                <div className={app(0, 'app app--shot')} data-app="0"><img src="assets/img/dd-patient.webp" alt="Dac-Diag patient home screen" /></div>
                <div className={app(1)} data-app="1">
                  <div className="app__bar"><small>Kruzz</small><span className="app__dot" style={{ '--c': '#16a34a' }}></span></div>
                  <div className="app__map"><svg viewBox="0 0 200 150"><path d="M20 130 C60 100,40 70,100 60 S170 30,180 15" fill="none" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" /><circle cx="20" cy="130" r="7" fill="#0f0f10" /><circle cx="180" cy="15" r="8" fill="#16a34a" /></svg></div>
                  <div className="app__row"><i style={{ '--c': '#d9f0df' }}></i><div><b>Rider arriving</b><small>TN 39 AB 1234</small></div><em className="ok">2 min</em></div>
                  <div className="app__btn" style={{ '--c': '#16a34a' }}>Call rider</div>
                </div>
                <div className={app(2)} data-app="2">
                  <div className="app__bar"><small>VandiMandi</small><span className="app__dot" style={{ '--c': '#ea580c' }}></span></div>
                  <p className="app__title">Buy a car</p>
                  <div className="app__car"></div>
                  <div className="app__row"><div><b>Hyundai Creta 2021</b><small>Diesel · 32,000 km</small></div><em className="warn">₹11.4 L</em></div>
                  <div className="app__btn" style={{ '--c': '#ea580c' }}>Contact seller</div>
                </div>
                <div className={app(3)} data-app="3">
                  <div className="app__bar"><small>Shop Billing</small><span className="app__dot" style={{ '--c': '#7e22ce' }}></span></div>
                  <p className="app__title">Invoice #1042</p>
                  <div className="app__row"><div><b>Cotton Shirt × 2</b></div><em>₹1,300</em></div>
                  <div className="app__row"><div><b>Denim Jeans × 1</b></div><em>₹899</em></div>
                  <div className="app__row"><div><b>Total</b><small>incl. GST</small></div><em className="violet">₹2,572</em></div>
                  <div className="app__btn" style={{ '--c': '#7e22ce' }}>Print invoice</div>
                </div>
              </div>
            </div>
            <div className="hero__tags">
              {TAGS.map((label, n) => (
                <span key={label} className={app(n, 'htag')} data-app-label={n} onClick={() => show(n)}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

const STEPS = [
  { title: 'One app, every service', text: 'Hospitals, home nurses, online doctors, laboratory tests, medicine and medical tourism — all from one patient home screen.' },
  { title: 'Appointments & consults', text: 'Upcoming appointments with date and consultation time, online video consultation, and subscription management.' },
  { title: 'Dio + GetX', text: 'REST APIs through Dio, with GetX managing state across the interconnected modules.' },
  { title: 'Partner dashboards', text: 'Labs and providers manage new and in-progress requests, patient details and schedules — with Firebase push notifications, released on Google Play and the App Store.' },
];

const CODE = `final res = await dio
  .get('/appointments');

controller.items
  .assignAll(res.data);

Obx(() => ListView(...))`;

export default function Inside() {
  const [active, setActive] = useState('0');
  const list = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.dataset.step);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    list.current.querySelectorAll('.step').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const scene = (id, base = 'scene') => `${base}${active === id ? ' is-active' : ''}`;

  return (
    <section className="section inside" id="inside">
      <div className="container">
        <div className="section__top">
          <div className="label"><b>(03)</b> Case study</div>
          <Reveal as="h2" className="heading fade">Inside <em>Dac-Diag</em></Reveal>
        </div>
        <div className="inside__grid">
          <ol className="inside__list" ref={list}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={`step${active === String(i) ? ' is-active' : ''}`} data-step={i} onClick={() => setActive(String(i))}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="inside__pin">
            <div className="phone phone--lg">
              <div className="phone__screen">
                <div className={scene('0', 'scene scene--shot')} data-scene="0"><img src="assets/img/dd-patient.webp" alt="Dac-Diag patient app home" loading="lazy" /></div>
                <div className={scene('1', 'scene scene--shot')} data-scene="1"><img src="assets/img/dd-home.webp" alt="Dac-Diag upcoming appointments and services" loading="lazy" /></div>
                <div className={scene('2')} data-scene="2">
                  <p className="app__title">API → UI</p>
                  <pre className="code">{CODE}</pre>
                  <div className="app__row"><div><b>200 OK</b><small>12 appointments</small></div><em className="ok">✓</em></div>
                </div>
                <div className={scene('3', 'scene scene--shot')} data-scene="3"><img src="assets/img/dd-lab.webp" alt="Dac-Diag lab partner dashboard" loading="lazy" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import Reveal from './Reveal';
import { skillSets } from '../data';

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section__top">
          <div className="label"><b>(05)</b> Skills</div>
          <Reveal as="h2" className="heading fade">Choose a <em>stack</em></Reveal>
        </div>
        <Reveal className="presets fade" id="presets">
          {skillSets.map((set, i) => (
            <button key={set.label} className={active === i ? 'is-active' : undefined} data-set={i} onClick={() => setActive(i)}>
              <i>{String(i + 1).padStart(2, '0')}</i>{set.label}
            </button>
          ))}
        </Reveal>
        <div className="skillset" id="skillset">
          {skillSets.map((set, i) => (
            <ul key={set.label} className={active === i ? 'is-active' : undefined} data-set={i}>
              {set.items.map((item, n) => <li key={item} style={{ transitionDelay: `${n * 0.04}s` }}>{item}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useMemo } from 'react';
import Reveal from './Reveal';
import CountUp from './CountUp';
import splitWords from '../lib/splitWords';

const FACTS = [
  { end: 1, plus: true, text: 'Year of Flutter experience' },
  { end: 6, text: 'Apps & projects worked on' },
  { end: 7, text: 'Modules in Dac-Diag' },
  { end: 2, text: 'App stores released to' },
];

export default function About() {
  const text = useMemo(() => splitWords(
    <>I'm a Flutter developer with 1+ year of experience building cross-platform apps. I turn Figma designs into <em>responsive</em> screens, connect them with REST APIs and Firebase, manage state with GetX and Provider, and test until the app is <em>ready</em> for real users.</>.props.children,
    0.012,
  ), []);

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="label"><b>(01)</b> About</div>
        <div>
          <Reveal as="p" className="about__text" data-reveal-words>{text}</Reveal>
          <div className="facts">
            {FACTS.map((f) => (
              <Reveal key={f.text} className="fact fade">
                <CountUp end={f.end} />{f.plus && <sup>+</sup>}<span>{f.text}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

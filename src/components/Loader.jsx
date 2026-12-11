import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../lib/utils';

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const finish = () => {
      setLeaving(true);
      later(() => {
        setDone(true);
        document.body.classList.remove('is-loading');
        onDoneRef.current();
      }, 450);
    };

    if (reduceMotion) {
      setCount(100);
      finish();
    } else {
      let value = 0;
      const tick = () => {
        value = Math.min(100, value + Math.ceil(Math.random() * 9));
        setCount(value);
        if (value < 100) later(tick, 45 + Math.random() * 55);
        else later(finish, 250);
      };
      tick();
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className={`loader${leaving ? ' is-leaving' : ''}${done ? ' is-done' : ''}`} id="loader">
      <div className="loader__top">
        <span>Kamesh M</span>
        <span>Flutter Developer</span>
      </div>
      <div className="loader__count" id="loaderCount">{count}</div>
      <div className="loader__curtain"></div>
    </div>
  );
}

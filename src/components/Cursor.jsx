import { useEffect, useRef } from 'react';
import { isTouch, lerp, onFrame } from '../lib/utils';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    if (isTouch) return undefined;
    const el = ref.current;
    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const pos = { ...target };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onOver = (e) => {
      el.classList.toggle('is-view', !!e.target.closest('.card'));
      el.classList.toggle('is-link', !e.target.closest('.card') && !!e.target.closest('a, button, .htag'));
    };
    const stop = onFrame(() => {
      pos.x = lerp(pos.x, target.x, 0.2);
      pos.y = lerp(pos.y, target.y, 0.2);
      el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    });

    addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    return () => {
      stop();
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
  }, []);

  return <div className="cursor" id="cursor" ref={ref}><span id="cursorLabel">View</span></div>;
}

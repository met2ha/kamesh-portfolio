KM.cursor = () => {
  if (KM.isTouch) return;

  const el = KM.$('#cursor');
  const target = { x: innerWidth / 2, y: innerHeight / 2 };
  const pos = { ...target };

  addEventListener('pointermove', (e) => {
    target.x = e.clientX;
    target.y = e.clientY;
  });

  KM.onFrame(() => {
    pos.x = KM.lerp(pos.x, target.x, 0.2);
    pos.y = KM.lerp(pos.y, target.y, 0.2);
    el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  });

  document.addEventListener('pointerover', (e) => {
    el.classList.toggle('is-view', !!e.target.closest('.card'));
    el.classList.toggle('is-link', !e.target.closest('.card') && !!e.target.closest('a, button, .htag'));
  });
};

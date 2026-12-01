window.KM = window.KM || {};

KM.$ = (selector, scope = document) => scope.querySelector(selector);
KM.$$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
KM.lerp = (a, b, t) => a + (b - a) * t;
KM.clamp = (v, min, max) => Math.min(max, Math.max(min, v));
KM.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
KM.isTouch = window.matchMedia('(hover: none)').matches;

KM.splitWords = (el, step = 0.04) => {
  let i = 0;
  const wrap = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const word = document.createElement('span');
          word.className = 'word';
          word.innerHTML = `<span style="transition-delay:${(i++ * step).toFixed(2)}s">${part}</span>`;
          frag.appendChild(word);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrap(child);
      }
    });
  };
  wrap(el);
};

KM.toast = (message) => {
  const el = KM.$('#toast');
  el.textContent = message;
  el.classList.add('is-show');
  clearTimeout(KM.toast.timer);
  KM.toast.timer = setTimeout(() => el.classList.remove('is-show'), 2000);
};

KM.onFrame = (() => {
  const tasks = new Set();
  const loop = (time) => {
    tasks.forEach((fn) => fn(time));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return (fn) => tasks.add(fn);
})();

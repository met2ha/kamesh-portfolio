KM.inside = {
  init() {
    const steps = KM.$$('.step');
    const scenes = KM.$$('.scene');

    const activate = (id) => {
      steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === id));
      scenes.forEach((s) => s.classList.toggle('is-active', s.dataset.scene === id));
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activate(entry.target.dataset.step);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });

    steps.forEach((s) => {
      io.observe(s);
      s.addEventListener('click', () => activate(s.dataset.step));
    });
  },
};

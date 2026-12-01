KM.skills = {
  init() {
    const buttons = KM.$$('#presets button');
    const sets = KM.$$('#skillset ul');

    sets.forEach((ul) => {
      KM.$$('li', ul).forEach((li, i) => { li.style.transitionDelay = `${i * 0.04}s`; });
    });

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        sets.forEach((ul) => ul.classList.toggle('is-active', ul.dataset.set === btn.dataset.set));
      });
    });
  },
};

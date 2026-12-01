KM.loader = (onDone) => {
  const loader = KM.$('#loader');
  const count = KM.$('#loaderCount');

  const finish = () => {
    loader.classList.add('is-leaving');
    setTimeout(() => {
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      onDone();
    }, 450);
  };

  if (KM.reduceMotion) {
    count.textContent = '100';
    finish();
    return;
  }

  let value = 0;
  const tick = () => {
    value = Math.min(100, value + Math.ceil(Math.random() * 9));
    count.textContent = value;
    if (value < 100) setTimeout(tick, 45 + Math.random() * 55);
    else setTimeout(finish, 250);
  };
  tick();
};

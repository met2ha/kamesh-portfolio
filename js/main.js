document.addEventListener('DOMContentLoaded', () => {
  KM.hero.init();
  KM.cursor();
  KM.reveal.init();
  KM.work.init();
  KM.inside.init();
  KM.journey.init();
  KM.skills.init();
  KM.contact.init();

  KM.loader(() => KM.hero.reveal());
});

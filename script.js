document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');

  if (hero) {
    hero.addEventListener('click', () => {
      document.body.classList.toggle('theme-inverted');
    });
  }
});

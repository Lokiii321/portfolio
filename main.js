const root = document.documentElement;
const button = document.querySelector('.menu');
const nav = document.getElementById('nav');

root.classList.add('js');
button.hidden = false;

function setOpen(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
}
button.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); button.focus(); }
});

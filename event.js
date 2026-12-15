const menu = document.querySelector('.menu');
const smallnav = document.querySelector('#smallnav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  smallnav.hidden = !open;
}
menu.addEventListener('click', () => setMenu(smallnav.hidden));
document.addEventListener('click', e => {
  if (!smallnav.hidden && !menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && !smallnav.hidden) {setMenu(false);menu.focus();}
});
window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));
const modal = document.querySelector('dialog');
document.querySelector('[data-save]').addEventListener('click', e => {
  if (!modal.showModal) return;
  e.preventDefault();
  modal.showModal();
});
modal.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {if (e.target === modal) modal.close()});

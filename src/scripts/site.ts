// Kenny Bustillo 04/12/2026
// SiteLayout carga este archivo en el navegador. querySelector busca el botón y
// el menú en el HTML ya generado. El tipo entre < > me da los métodos de cada
// elemento y el ! indica que ambos existen en todas las páginas del layout.
const menu = document.querySelector<HTMLElement>('#menu')!;
const menuButton = document.querySelector<HTMLButtonElement>('.hamb')!;
function toggleMenu(open: boolean) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
// Kenny Bustillo 04/12/2026
// El clic del botón invierte open. CSS usa esa clase para desplegar el menú.
// aria-expanded informa el mismo estado a lectores de pantalla. Un clic en
// el menú o fuera de ambos lo cierra. Con Escape devuelvo el foco al botón.
menuButton.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false); menuButton.focus();
  }
});
document.addEventListener('click', e => {
  if (e.target instanceof Node && !menu.contains(e.target) && !menuButton.contains(e.target)) toggleMenu(false);
});

// Kenny Bustillo 04/12/2026
// Uso la clase open para mostrar el menú móvil y actualizo el mismo estado en
// el botón para que un lector de pantalla pueda anunciar si está abierto.
const menu = document.querySelector<HTMLElement>('#menu')!;
const menuButton = document.querySelector<HTMLButtonElement>('.hamb')!;
function toggleMenu(open: boolean) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
// Kenny Bustillo 04/12/2026
// Cierro el menú al elegir un enlace o tocar afuera. Si se cierra con Escape,
// devuelvo el foco al botón para que se pueda seguir navegando con el teclado.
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

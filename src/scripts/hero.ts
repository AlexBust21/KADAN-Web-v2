import { renderWorld, connectServices } from './neural-world';

// Kenny Bustillo 04/12/2026
// La portada carga este script en el navegador. Busco el <canvas> que Astro
// dejó en el HTML y pido su contexto 2D, que tiene las operaciones para dibujar.
// Guardo el ancho y el alto en píxeles CSS y llevo aparte el tiempo del dibujo
// para retomar la animación desde el mismo punto al quitar la pausa.
const canvas = document.querySelector<HTMLCanvasElement>('.art canvas')!;
const ctx = canvas.getContext('2d');
const hero = document.querySelector<HTMLElement>('.hero')!;
const motionButton = document.querySelector<HTMLButtonElement>('.motion')!;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = preference.matches;
let visible = true;
let frame = 0;
let time = 0;
let previous = 0;
let width = 1;
let height = 1;

// Kenny Bustillo 04/12/2026
// Dibujo cuando el lienzo ya tiene tamaño. También paso esta función a los
// enlaces del gráfico, así se resaltan incluso con la animación en pausa.
function draw(){
  if(ctx && width > 1 && height > 1)renderWorld(ctx,width,height,time);
}
connectServices(draw);

// Kenny Bustillo 04/12/2026
// Pido cuadros al navegador, pero espero al menos 32 ms entre dibujos.
// Limito a 75 ms el avance por cuadro para evitar saltos si el navegador se atrasa.
function loop(now:number){
  if(!previous || now-previous >= 32){
    time+=previous?Math.min(now-previous,75)/1000:0;
    previous=now;draw();
  }
  frame=requestAnimationFrame(loop);
}

// Kenny Bustillo 04/12/2026
// Cancelo el cuadro pendiente antes de volver a programar el dibujo. Dejo
// una imagen fija y solo reactivo el movimiento si la portada y la pestaña
// están visibles y la animación está habilitada.
function schedule(){
  cancelAnimationFrame(frame);previous=0;draw();
  if (!paused && visible && !document.hidden) frame=requestAnimationFrame(loop);
}

// Kenny Bustillo 04/12/2026
// La pausa cambia el texto, el ícono y el estado accesible del botón. Uso la
// misma función tanto al tocar el botón como al cambiar el ajuste del sistema.
function setMotion(value:boolean){
  paused=value;hero.classList.toggle('paused',value);
  motionButton.setAttribute('aria-pressed',String(value));
  motionButton.setAttribute('aria-label',value?'Activar animación':'Pausar animación');
  motionButton.querySelector('span')!.textContent=value?'Animación en pausa':'Animación activa';
  motionButton.querySelector('path')!.setAttribute('d',value?'M7 4l13 8-13 8z':'M8 5v14 M16 5v14');
  schedule();
}

// Kenny Bustillo 04/12/2026
// Si el lienzo cambia de tamaño, ajusto la resolución interna a la densidad
// de la pantalla, con un tope de 2. La transformación mantiene el dibujo
// en píxeles CSS y ayuda a que las líneas se vean nítidas.
new ResizeObserver(()=>{
  const bounds=canvas.getBoundingClientRect();width=bounds.width;height=bounds.height;
  const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx?.setTransform(dpr,0,0,dpr,0,0);draw();
}).observe(canvas);

// Kenny Bustillo 04/12/2026
// Vigilo si la portada sale de pantalla o si se cambia de pestaña. Al iniciar,
// tomo del sistema la preferencia de movimiento reducido y dejo el botón acorde.
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();}).observe(hero);
document.addEventListener('visibilitychange',schedule);
motionButton.addEventListener('click',()=>setMotion(!paused));
preference.addEventListener('change',()=>setMotion(preference.matches));
setMotion(paused);

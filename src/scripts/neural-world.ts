import land from '../data/land.json';

// Kenny Bustillo 04/12/2026
// land.json trae puntos de tierra de Natural Earth muestreados de world-atlas
// a escala 1:110 millones. Dibujo en una cuadrícula de 640 por 435 que coincide
// con la portada. Point guarda x/y y Vector agrega la tercera coordenada.
type Point = [number, number];
type Vector = [number, number, number];
type Stroke = Point[];
const TAU = Math.PI * 2;
const RAD = Math.PI / 180;
const cx = 320, cy = 243, radius = 111;

// Kenny Bustillo 04/12/2026
// Cada ícono se arma con uno o varios trazos de puntos medidos desde su centro.
// Las claves deben coincidir con data-node en los enlaces de la portada.
const glyphs: Record<string, Stroke[]> = {
  software: [[[-10,-12],[-23,0],[-10,12]],[[10,-12],[23,0],[10,12]],[[5,-18],[-5,18]]],
  integration: [[[-23,-17],[-6,-17],[-6,0],[-23,0],[-23,-17]],[[6,0],[23,0],[23,17],[6,17],[6,0]],[[-14,0],[-14,9],[6,9]],[[-6,-9],[14,-9],[14,0]]],
  cloud: [[[-17,12],[-24,9],[-27,2],[-24,-6],[-16,-9],[-12,-16],[-3,-21],[7,-19],[13,-13],[15,-8],[21,-8],[27,-2],[26,6],[21,11],[-17,12]],[[-17,5],[-9,-3],[-2,2],[4,-7],[13,-2],[18,5]]],
  mobile: [[[ -12,-22],[10,-22],[14,-18],[14,18],[10,22],[-11,22],[-14,18],[-14,-18],[-12,-22]],[[-6,-17],[6,-17]],[[-5,16],[5,16]],[[-8,7],[-3,1],[3,3],[8,-6]]],
  shield: [[[0,-22],[10,-17],[23,-13],[20,3],[13,15],[0,24],[-13,15],[-20,3],[-23,-13],[-10,-17],[0,-22]],[[-11,0],[-3,8],[11,-7]]],
  infra: [[[-22,-18],[22,-18],[22,-5],[-22,-5],[-22,-18]],[[-22,1],[22,1],[22,14],[-22,14],[-22,1]],[[-13,-12],[-8,-12]],[[-13,7],[-8,7]],[[0,14],[0,22]],[[-16,22],[15,22]]]
};
// Kenny Bustillo 04/12/2026
// Dibujo un lado del cerebro y uso su reflejo para el otro. Desplazo un poco
// la altura del reflejo para que los dos lados tengan pliegues distintos.
const hemi: Stroke[] = [
  [[-3,-28],[-11,-34],[-21,-32],[-26,-27],[-34,-25],[-39,-18],[-39,-13],[-45,-7],[-46,1],[-42,8],[-43,14],[-37,20],[-32,21],[-27,28],[-18,30],[-12,29],[-7,33],[-2,28],[-2,17],[-4,7],[-2,-2],[-4,-13],[-3,-28]],
  [[-26,-27],[-25,-21],[-17,-16],[-16,-9],[-20,-4]], [[-39,-13],[-31,-15],[-27,-10],[-28,-4],[-24,2]],
  [[-42,8],[-34,5],[-26,7],[-20,4],[-16,-2],[-10,-3],[-4,-9]],
  [[-37,20],[-32,14],[-23,13],[-16,16],[-12,12],[-11,6],[-4,7]],
  [[-18,30],[-19,24],[-24,21],[-22,16]], [[-11,-34],[-13,-26],[-9,-21],[-4,-21]], [[-12,29],[-10,23],[-4,19]]
];
glyphs.brain = [...hemi,...hemi.map(trace => trace.map(([x,y]):Point=>[-x,y-1.4*Math.sin(y*.16)]))];

// Kenny Bustillo 04/12/2026
// Cada fila tiene una latitud seguida de las longitudes de tierra en esa
// latitud. Convierto los ángulos a radianes y guardo cada punto en una esfera
// de radio 1 para poder girar todo el mapa sin recalcular esas coordenadas.
const surface: Vector[] = [];
for(const [lat,...longitudes] of land){
  const a=lat*RAD;
  for(const lon of longitudes)surface.push([Math.cos(a)*Math.sin(lon*RAD),Math.sin(a),Math.cos(a)*Math.cos(lon*RAD)]);
}

// Kenny Bustillo 04/12/2026
// Parto siempre de la misma semilla para que la red tenga la misma forma al
// recargar. Genero candidatos en tres dimensiones y me quedo con 105 puntos
// dentro de un radio de 0.96 para dejar margen cerca del borde.
let seed=7841;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const neurons: Vector[]=[];
while(neurons.length<105){
  const v:Vector=[random()*2-1,random()*2-1,random()*2-1];
  if(Math.hypot(...v)<.96)neurons.push(v);
}

// Kenny Bustillo 04/12/2026
// Para cada punto busco hasta cuatro vecinos a menos de 0.63 unidades y
// guardo la pareja de índices. Si ya guardé la misma unión en sentido
// contrario, la salto para que se dibuje una sola línea.
const edges: [number,number][]=[];
for(let i=0;i<neurons.length;i++){
  const [x,y,z]=neurons[i];
  const nearest=neurons.map((n,j)=>({j,d:Math.hypot(x-n[0],y-n[1],z-n[2])})).filter(n=>n.j!==i&&n.d<.63).sort((a,b)=>a.d-b.d).slice(0,4);
  for(const {j} of nearest)if(!edges.some(([a,b])=>a===j&&b===i))edges.push([i,j]);
}

// Kenny Bustillo 04/12/2026
// Uso círculos sólidos para los puntos y un degradado de color a transparente
// para el resplandor alrededor de las luces.
function dot(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function halo(c:CanvasRenderingContext2D,x:number,y:number,r:number,color:string){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(118,0,33,0)');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}

// Kenny Bustillo 04/12/2026
// Calculo en qué punto de la curva va el pulso. Con t de 0 a 1 recorro el
// cable desde el anclaje del globo hasta el extremo que queda junto al ícono.
function bezier(a:Point,b:Point,d:Point,e:Point,t:number):Point {
  const u=1-t;
  return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*d[0]+t*t*t*e[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*d[1]+t*t*t*e[1]];
}

// Kenny Bustillo 04/12/2026
// Leo las posiciones de los enlaces en porcentajes y las paso a la cuadrícula
// del dibujo. Cada cable sale del globo hacia el ícono. Sus dos puntos de
// control lo curvan y el extremo se ajusta para dejar sitio a cada símbolo.
const links=Array.from(document.querySelectorAll<HTMLAnchorElement>('.network-link')).map(el=>{
  const id=el.dataset.node!;
  const x=parseFloat(el.style.getPropertyValue('--nx'))*6.4, y=parseFloat(el.style.getPropertyValue('--ny'))*4.35;
  const angle=Math.atan2(y-cy,x-cx);
  const a:Point=[cx+Math.cos(angle)*radius*.91,cy+Math.sin(angle)*radius*.91];
  const end:Point=[x-Math.cos(angle)*(id==='brain'?35:24),y-Math.sin(angle)*(id==='brain'?35:24)];
  if(y>cy+40)end[1]=y-20;
  const dx=end[0]-a[0],dy=end[1]-a[1];
  const controls:[Point,Point]=[[a[0]+dx*.47-dy*.24,a[1]+dy*.47+dx*.24],[a[0]+dx*.63+dy*.13,a[1]+dy*.63-dx*.13]];
  return {id,el,x,y,a,end,controls};
});
let highlighted='';

// Kenny Bustillo 04/12/2026
// Resalto el enlace al recibir el puntero o el foco y redibujo cuando sale.
// Cada enlace conserva la navegación normal hacia su tarjeta en Servicios.
export function connectServices(redraw:()=>void){
  for(const {el,id} of links){
    const focus=()=>{highlighted=id;redraw();}, blur=()=>{highlighted='';redraw();};
    el.addEventListener('pointerenter',focus);el.addEventListener('pointerleave',blur);
    el.addEventListener('focus',focus);el.addEventListener('blur',blur);
  }
}

// Kenny Bustillo 04/12/2026
// En cada ícono pinto el contorno y marco sus vértices. En los tramos largos
// agrego un ramal corto y uso el tiempo para mover una luz entre los puntos.
function renderGlyph(c:CanvasRenderingContext2D,key:string,t:number,active:boolean){
  const brain=key==='brain';
  halo(c,0,0,brain?58:33,active?'#b32a54b0':brain?'#a5234f80':'#75153170');
  for(const [i,stroke] of glyphs[key].entries()){
    c.beginPath();stroke.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));
    c.lineWidth=brain?1.2:1.5;c.strokeStyle=active?'#ffe6ec':brain?'#ed8aa7':'#d990a3';c.stroke();
    for(let j=0;j<stroke.length;j++){
      const [x,y]=stroke[j];const b=stroke[j+1];
      dot(c,x,y,brain?1.5:1.65,(i+j)%4===0?'#fff5f7':'#da7a96');
      if(!b)continue;
      const dx=b[0]-x,dy=b[1]-y,length=Math.hypot(dx,dy);
      if(length<8)continue;
      const offset=((i+j)%2?1:-1)*Math.min(3.8,length*.25);
      const mx=x+dx*.55-dy/length*offset,my=y+dy*.55+dx/length*offset;
      c.beginPath();c.moveTo(x,y);c.lineTo(mx,my);c.lineTo(b[0],b[1]);c.strokeStyle='#af496779';c.lineWidth=.65;c.stroke();
      dot(c,mx,my,.95,'#dc91a5');
    }
    const u=(t*.66+i*.393)%(stroke.length-1),j=Math.floor(u),f=u-j;
    dot(c,stroke[j][0]*(1-f)+stroke[j+1][0]*f,stroke[j][1]*(1-f)+stroke[j+1][1]*f,1.65,'#ffe7f1');
  }
}

// Kenny Bustillo 04/12/2026
// En cada cuadro limpio el lienzo y escalo la cuadrícula al tamaño disponible.
// Dibujo primero los cables para que el globo cubra sus anclajes, y animo dos
// pulsos en cada cable. El servicio resaltado recibe pulsos más rápidos.
export function renderWorld(c:CanvasRenderingContext2D,width:number,height:number,t:number){
  c.clearRect(0,0,width,height);c.save();c.scale(width/640,height/435);
  for(const [i,n] of links.entries()){
    const [b,d]=n.controls;const active=highlighted===n.id;
    for(let k=-1;k<=1;k++){
      c.beginPath();c.moveTo(...n.a);c.bezierCurveTo(b[0]+k*7,b[1]+k*9,d[0]-k*10,d[1]-k*8,...n.end);
      c.strokeStyle=k===0?(active?'#f59ab3':'#c45a7bb5'):'#93315169';c.lineWidth=k===0?1.3:.7;c.stroke();
    }
    for(let j=0;j<2;j++){
      const f=(t*(active?.3:.19)+i*.17+j*.5)%1;
      const p=bezier(n.a,b,d,n.end,f);halo(c,...p,5.5,'#f49caa90');dot(c,...p,1.7,'#ffe3ec');
    }
  }
  halo(c,cx,cy,radius*1.45,'#77072d99');

  // Kenny Bustillo 04/12/2026
  // El degradado le da volumen al globo. La rotación arranca con Centroamérica
  // al frente y el ángulo de inclinación se mantiene. project devuelve x/y en
  // el lienzo y una profundidad que uso para decidir el tamaño y la intensidad.
  const globe=c.createRadialGradient(cx-37,cy-48,2,cx,cy,radius);
  globe.addColorStop(0,'#551124');globe.addColorStop(.52,'#350c19');globe.addColorStop(.9,'#1d0712');globe.addColorStop(.974,'#401021');globe.addColorStop(1,'#923750');
  c.fillStyle=globe;c.beginPath();c.arc(cx,cy,radius,0,TAU);c.fill();
  const rot=(72-t*.76)*RAD,cos=Math.cos(rot),sin=Math.sin(rot);
  const tilt=.30,ct=Math.cos(tilt),st=Math.sin(tilt);
  function project(x:number,y:number,z:number):Vector{
    const u=x*cos+z*sin,w=z*cos-x*sin;
    return [cx+radius*u,cy-radius*(y*ct-w*st),w*ct+y*st];
  }

  // Kenny Bustillo 04/12/2026
  // Desplazo ligeramente los nodos internos con el tiempo. Aumento la intensidad
  // de las uniones cercanas al frente y dejo pasar un pulso por algunas de ellas.
  const inner=neurons.map(([x,y,z],i)=>project(x+.024*Math.sin(t*.44+i),y+.026*Math.cos(t*.41+i*1.7),z+.024*Math.sin(t*.39+i*.53)));
  for(const [i,[a,b]] of edges.entries()){
    const p=inner[a],q=inner[b];const depth=(p[2]+q[2]+2)*.25;
    c.strokeStyle=`rgba(252,125,163,${.08+.23*depth})`;c.lineWidth=.5+.45*depth;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();
    if(i%9===0){
      const f=(t*.36+i*.17)%1;dot(c,p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,1.15,'#ffcbdb');
    }
  }

  // Kenny Bustillo 04/12/2026
  // Muestro solo la superficie que está de frente. Luego superpongo los nodos,
  // dibujo el borde del globo y termino con los íconos encima de los cables.
  for(const v of surface){
    const [x,y,depth]=project(...v);if(depth<.025)continue;
    c.fillStyle=depth>.65?'#df8ca6':depth>.36?'#c46f8b':'#a65370';
    c.fillRect(x,y,.8+depth*.85,1.05+depth*.6);
  }
  for(const [i,p] of inner.entries()){
    const r=(p[2]+1)*.65+.55;
    if(i%10===0)halo(c,p[0],p[1],r*4,'#ff7caaa0');
    dot(c,p[0],p[1],r,i%6===0?'#ffeeef':'#de7397');
  }
  c.strokeStyle='#dd7a947d';c.lineWidth=.85;c.beginPath();c.arc(cx,cy,radius,0,TAU);c.stroke();
  c.beginPath();c.arc(cx,cy,radius+2.8,Math.PI*.94,Math.PI*1.83);c.strokeStyle='#ea879e64';c.stroke();
  for(const n of links){
    c.save();c.translate(n.x,n.y);renderGlyph(c,n.id,t,highlighted===n.id);c.restore();
  }
  c.restore();
}

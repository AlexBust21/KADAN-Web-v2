// Kenny Bustillo 04/12/2026
// Todas las rutas parten del mismo prefijo. En Docker es la raíz y en
// GitHub Pages puede incluir el nombre del repositorio.
export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

// Kenny Bustillo 04/12/2026
// Astro copia public/media a la salida. Uso el mismo prefijo para encontrar
// los recursos desde cualquier página, aunque esté en una carpeta distinta.
export function media(file: string) {
  return sitePath(`media/${file}`);
}

// Kenny Bustillo 04/12/2026
// Uso el mismo correo para contacto general y para las solicitudes de demo.
export const contactEmail = 'kadantechn@gmail.com';

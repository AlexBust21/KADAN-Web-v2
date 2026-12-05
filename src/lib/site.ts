// Kenny Bustillo 04/12/2026
// BASE_URL viene del valor base en astro.config.mjs. Quito la barra final antes
// de unirla a path para que la ruta quede con una sola barra entre ambos.
// sitePath('nosotros/') da /nosotros/ en local y /KADAN-Web-v2/nosotros/ en Pages.
export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

// Kenny Bustillo 04/12/2026
// Astro copia public/ a dist/ y conserva las carpetas de adentro. Le paso solo
// el nombre del archivo a media() y esta función agrega media/ y la ruta base.
// Así favicon.png apunta al mismo recurso desde Inicio o desde una página interna.
export function media(file: string) {
  return sitePath(`media/${file}`);
}

// Kenny Bustillo 04/12/2026
// Uso el mismo correo para contacto general y para las solicitudes de demo.
export const contactEmail = 'kadantechn@gmail.com';

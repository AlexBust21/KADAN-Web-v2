import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Kenny Bustillo 04/12/2026
// Genero archivos estáticos en dist/ para que GitHub Pages pueda servirlos tal cual.
// En GitHub Actions, SITE_BASE trae el prefijo del sitio (por ejemplo, /KADAN-Web-v2).
// En local uso / por defecto. El plugin de Vite procesa Tailwind durante la compilación.
export default defineConfig({
  output: 'static',
  base: process.env.SITE_BASE || '/',
  vite: { plugins: [tailwindcss()] }
});

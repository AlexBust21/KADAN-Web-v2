# KADAN Technology Group

Sitio institucional estático construido con Astro, Tailwind CSS y TypeScript.

## Desarrollo local

Con Node.js 24 y npm instalados, ejecutá los siguientes comandos desde la carpeta del proyecto.

```sh
npm ci
npm run dev
```

Para validar los tipos y generar el sitio ejecutá `npm run check` y `npm run build`. La carpeta de salida es `dist/`.

`package.json` define estos comandos y las dependencias. `package-lock.json` fija las versiones que instala `npm ci`. `tsconfig.json` aplica la configuración estricta de TypeScript de Astro.

## Vista previa con Docker

Con Docker iniciado, ejecutá `docker compose up --build -d` desde esta carpeta y abrí [http://127.0.0.1:4322](http://127.0.0.1:4322). Volvé a ejecutar el mismo comando para ver los cambios que hagás en el código. Para detener la vista previa, usá `docker compose down`.

## GitHub Pages

Subí los archivos del proyecto a la rama `main` de tu repositorio. Incluí la carpeta oculta `.github/workflows/`. En **Settings → Pages → Source** elegí **GitHub Actions**. El flujo **Publicar en GitHub Pages** se puede ejecutar desde Actions y vuelve a publicar con los siguientes cambios en main. El flujo configura automáticamente las rutas para el nombre del repositorio.

## Contenido

Astro genera una página para cada archivo de `src/pages/`.

| Ruta | Contenido |
| --- | --- |
| `/` | Portada y contacto en `index.astro` |
| `/servicios/` | Servicios y entregables en `servicios.astro`, con los datos en `src/data/services.ts` |
| `/cabal-pos/` | Galería, módulos y solicitud de demostración en `cabal-pos.astro` |
| `/nosotros/` | Experiencia, misión y visión en `nosotros.astro` |

El menú y el pie se editan en `src/layouts/SiteLayout.astro`. Las rutas y el correo están en `src/lib/site.ts`, los estilos en `src/styles/site.css` y las imágenes en `public/media/`.

El globo se inicia desde `src/scripts/hero.ts` y se dibuja en `src/scripts/neural-world.ts`. Cada fila de `src/data/land.json` contiene una latitud seguida de las longitudes de tierra en esa franja. Los puntos provienen de [Natural Earth](https://www.naturalearthdata.com/) a través de [World Atlas](https://github.com/topojson/world-atlas).

Las capturas de Cabal POS están en `public/media/cabal-pos/`. La lista `capturas` en `cabal-pos.astro` define su orden, su nombre y lo que muestra cada pantalla. La galería y el visor ampliado usan la misma selección.

## Comentarios en el código

Al agregar o actualizar un comentario, firmalo como `Kenny Bustillo DD/MM/AAAA` con la fecha del día. Explicá en español qué hace el bloque, cuándo se ejecuta y de qué otras partes depende, según corresponda. En las plantillas de Astro usá comentarios de JavaScript entre llaves para que queden en el código fuente.

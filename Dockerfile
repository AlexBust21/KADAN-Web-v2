# Kenny Bustillo 04/12/2026
# Compilo el sitio con Node 24, igual que en GitHub Actions. Copio primero
# los archivos de npm para reutilizar la instalación cuando solo cambia la página.
FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Kenny Bustillo 04/12/2026
# Copio el código y los recursos que Astro necesita y genero el sitio en dist/.
COPY astro.config.mjs tsconfig.json ./
COPY public/ ./public/
COPY src/ ./src/
ENV ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

# Kenny Bustillo 04/12/2026
# Uso la vista previa de Astro para servir el sitio compilado dentro del
# contenedor. Escucho en el puerto 8080 para que Compose lo conecte al navegador.
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "8080"]

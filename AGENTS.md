# Showcase de aplicaciones · instrucciones del proyecto

Web estática pública (repositorio público en GitHub) para reclutadores, desplegada en Cloudflare Pages. No es un servicio del servidor: no necesita Docker ni telemetría.

- Sin frameworks ni build: `index.html`, `assets/styles.css`, `assets/app.js`.
- Las aplicaciones están en el array `PROJECTS` de `assets/app.js`, con textos en `es` y `en`. Mantén siempre los dos idiomas.
- **Privacidad (repo público):** no incluir proyectos de la UPM ni de empleadores (decisión del usuario, 2026-12-08), ni rutas, hostnames, IPs, puertos, nombres de secretos o datos personales. Los clientes solo con descripción genérica.
- Comprueba el resultado con capturas (Playwright) en escritorio y móvil, tema claro y oscuro, sin desbordes horizontales ni errores de consola.
- Despliegue: `./deploy.sh` con `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID` en el entorno (proyecto de Pages `rodrigo-rincon`, rama `main`). Solo copia los archivos de la web a un directorio temporal. No ejecutes `wrangler pages project create` sin `--force` en wrangler ≥ 4.160 dentro del repo (genera `wrangler.jsonc` que publicaría toda la carpeta).

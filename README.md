<div align="center">

# Rodrigo Rincón · Apps

**Todas las aplicaciones que estoy construyendo, de un vistazo.**
*Every app I'm building, at a glance.*

[![Web](https://img.shields.io/badge/web-rodrigo--rincon.pages.dev-7c5cff?style=for-the-badge&logo=cloudflare&logoColor=white)](https://rodrigo-rincon.pages.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-rodrigorinconsanchez-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/rodrigorinconsanchez/)
[![Blog](https://img.shields.io/badge/CV%20%26%20blog-gito333.github.io-22d3ee?style=for-the-badge&logo=github&logoColor=white)](https://gito333.github.io/)

<img src="docs/preview.png" alt="Vista de la web" width="760">

</div>

## Qué es

Una web estática, bilingüe (ES/EN) y con tema claro/oscuro que reúne las aplicaciones en las que trabajo, con el objetivo de cada una en una frase, su stack y lo más interesante técnicamente. Está hecha a mano, sin frameworks ni build, y se despliega en **Cloudflare Pages**.

> **EN** — A static, bilingual (ES/EN) showcase with light/dark themes listing the apps I'm building: each one's goal in a sentence, its stack and its most interesting technical bits. Hand-written with no framework or build step, deployed on **Cloudflare Pages**.

## Las aplicaciones

| App | Objetivo | Stack |
|---|---|---|
| 🏠 **Casa3D** | De un plano a una casa 3D navegable con luz solar real; la luz se hornea en GPU de Colab bajo demanda | React · Three.js · FastAPI · OpenCV · Colab GPU |
| 🕸️ **Sanse Web Studio** | Sistema multiagente que encuentra comercios con webs mejorables y les diseña una nueva | Node.js · Claude Sonnet/Opus · Gemini · Chromium headless |
| 📑 **Licitaciones LCSP** | Buscador y copiloto con IA para licitaciones públicas, con citas verificadas contra los pliegos | FastAPI · Next.js 15 · PostgreSQL · Claude API |
| 🧠 **Redes Neuronales** | Curso interactivo de deep learning con laboratorio que entrena modelos reales | React · KaTeX · PyTorch · Colab GPU |
| 📈 **Homeflow** | Finanzas personales multiusuario: bancos, inversiones FIFO multidivisa y patrimonio | FastAPI · React · MUI X Charts · PocketBase · MCP |
| 🏋️ **Entrenamiento** | App de hipertrofia con escáner corporal por vídeo y mesociclos con IA | FastAPI · SQLModel · React · Pose estimation |
| ✨ **3D Renders Studio** | Estudio generativo de imagen, vídeo y 3D sobre GPU en la nube que se enciende y apaga sola | FastAPI · ComfyUI · Colab GPU · PWA |
| 💬 **Alfred** | Asistente personal autoalojado con memoria a largo plazo y voz local | Node.js · SQLite · MCP · Whisper · Piper |
| 🙂 **Visagismo** | Análisis facial: medición determinista, interpretación con IA | FastAPI · MediaPipe · OpenCV · LLM |
| 🎞️ **Redy** | Pipeline automático de vídeos stop-motion generados con IA y publicados en redes | Python · ComfyUI · Instagram/YouTube APIs |
| 🎬 **Hyperframes Studio** | Vídeo generado por código: composiciones HTML renderizadas a vídeo | HTML/CSS · Node.js |
| 🎙️ **Transcriptor** | Transcripción local de audio y vídeo en cualquier idioma | whisper.cpp · aiohttp |
| 📚 **Biblioteca** | Videoteca con streaming para todo el contenido generado | Flask · FFmpeg |
| 🏗️ **Reformas Gómez Prada** | Web corporativa para una empresa de reformas (cliente real) | HTML/CSS/JS · Cloudflare Pages |
| 🎮 **El Filtro** | Qué jugar en Game Pass según las reseñas de Steam | Node.js |
| 💡 **WLED Effects** | Portal de efectos para la iluminación LED de casa | Python · WLED |

Todas corren sobre una plataforma propia: **Docker + Portainer**, red privada con **Tailscale**, observabilidad con **OpenTelemetry → VictoriaMetrics/Logs/Traces + Grafana + Pyroscope**, copias cifradas con **restic** y **GPU de Google Colab** solo cuando hace falta.

## Estructura

```
index.html          Página (textos base y meta)
assets/app.js       Datos de las aplicaciones (ES/EN) y comportamiento
assets/styles.css   Estilos, temas y responsive
_headers            Cabeceras de seguridad y caché de Cloudflare Pages
deploy.sh           Publicación con wrangler
```

Para añadir o cambiar una aplicación, edita el array `PROJECTS` de [`assets/app.js`](assets/app.js). Los contadores y filtros se calculan solos.

## Desarrollo y despliegue

```bash
python3 -m http.server 8000          # vista local en http://localhost:8000
CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=… ./deploy.sh
```

<div align="center"><img src="docs/preview-mobile.png" alt="Vista móvil" width="240"></div>

## Licencia

Código bajo [MIT](LICENSE). Los textos describen proyectos propios.

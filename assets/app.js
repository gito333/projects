/* Datos y comportamiento de la página. Para añadir o cambiar una aplicación, edita PROJECTS. */
(function () {
  "use strict";

  // ---------- Iconos (trazos 24×24) ----------
  const I = {
    house: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h14V9"/><path d="m5 21 7-5 7 5"/><path d="M12 16V9"/>',
    agents: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 16M12 11.5l5.5 4.5"/><circle cx="12" cy="12" r="1"/>',
    tender: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/><path d="M14 3v5h5"/><path d="M19 8 14 3"/><circle cx="16.5" cy="16.5" r="3"/><path d="m21 21-2.3-2.3"/><path d="M8 9h3M8 13h4"/>',
    neural: '<circle cx="4" cy="7" r="1.8"/><circle cx="4" cy="17" r="1.8"/><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/><circle cx="20" cy="12" r="1.8"/><path d="M5.7 7.5 10.3 5.5M5.7 8 10.3 11.5M5.7 16 10.3 12.5M5.7 16.5l4.6 2M13.8 5.7l4.6 5.3M13.8 12h4.4M13.8 18.3l4.6-5.3"/>',
    finance: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/><path d="M16 7h4v4"/>',
    body: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M12 14l-3 7M12 14l3 7M6 10l6-2 6 2"/><path d="M3 3v4M3 17v4M21 3v4M21 17v4"/>',
    face: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.5 15a5 5 0 0 0 7 0"/><path d="M3 12h3M18 12h3M12 3v3"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 15l.6 1.4L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.6z"/>',
    memory: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
    film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
    codevideo: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/><path d="m10.5 9 4 3-4 3z"/>',
    library: '<rect x="3" y="4" width="4" height="16" rx="1"/><rect x="8.5" y="4" width="4" height="16" rx="1"/><path d="m14.5 5.5 3.8-1 3.2 14.6-3.8 1z"/>',
    wave: '<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0"/>',
    game: '<path d="M6 12h4M8 10v4"/><path d="M15 11h.01M18 13h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6l-.6 6A3 3 0 0 0 5 18c1 0 1.9-.5 2.4-1.3L9 14h6l1.6 2.7A2.8 2.8 0 0 0 19 18a3 3 0 0 0 3-3.4l-.7-6A4 4 0 0 0 17.3 5z"/>',
    led: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    build: '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/><path d="M9 11h.01M15 11h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    docker: '<path d="M3 12h15a3 3 0 0 0 3-3"/><path d="M3 12c0 4.5 3.5 8 9 8 4 0 7-2 8.5-6"/><rect x="5" y="8" width="3" height="3"/><rect x="9" y="8" width="3" height="3"/><rect x="13" y="8" width="3" height="3"/><rect x="9" y="4" width="3" height="3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 12a3.5 3.5 0 0 0 1 7z"/>',
    gpu: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><path d="M6 18v2M10 18v2M14 18v2M18 18v2"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/>',
    backup: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20c0-3-2-5.2-5-5.8"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01"/><circle cx="12" cy="3" r="1"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 17a10 10 0 1 1 17.4 0"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
    coins: '<circle cx="9" cy="9" r="6"/><path d="M15.7 9.3A6 6 0 1 1 9.3 15.7"/>'
  };
  const svg = (name, cls) => '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : "") + ">" + I[name] + "</svg>";

  // ---------- Textos de la interfaz ----------
  const UI = {
    es: {
      "nav.apps": "Aplicaciones", "nav.platform": "Plataforma", "nav.principles": "Cómo trabajo", "nav.contact": "Contacto",
      "contact.email": "Correo", "contact.write": "Escríbeme", copied: "¡Copiado!",
      "hero.eyebrow": "Construyendo ahora mismo",
      "hero.title1": "Aplicaciones reales con",
      "hero.lead": "Soy Rodrigo Rincón, científico de datos. Diseño, programo y opero de punta a punta productos con IA, visión por computador y 3D sobre una plataforma autoalojada con observabilidad completa. Aquí están todos, con su objetivo en una frase.",
      "hero.cta": "Ver aplicaciones", "hero.blog": "CV y blog",
      "stats.apps": "aplicaciones", "stats.techs": "tecnologías", "stats.ai": "usan IA", "stats.self": "autoalojado",
      "apps.title": "Aplicaciones en desarrollo",
      "apps.sub": "Cada tarjeta resume qué problema resuelve, cómo está hecha y lo más interesante técnicamente.",
      "platform.title": "La plataforma que lo sostiene",
      "platform.sub": "Todas las aplicaciones corren en un servidor propio que también diseño y opero: contenedores, red privada, observabilidad, copias cifradas y GPU en la nube solo cuando hace falta.",
      "principles.title": "Cómo trabajo",
      "contact.title": "¿Hablamos?",
      "contact.sub": "Busco retos donde la IA tenga que funcionar de verdad en producción. Escríbeme por correo o LinkedIn, o echa un vistazo a mi GitHub.",
      "foot.made": "Hecho a mano, sin frameworks · Desplegado en Cloudflare Pages",
      "foot.source": "Código fuente",
      "foot.note": "Los repositorios de las aplicaciones son privados porque manejan datos personales; el código se puede enseñar en una entrevista.",
      all: "Todas", active: "Activo", beta: "Prototipo", prelaunch: "Pre-lanzamiento", visit: "Visitar ↗",
      typed: ["agentes de IA", "visión por computador", "3D en tiempo real", "IA generativa", "infraestructura propia"]
    },
    en: {
      "nav.apps": "Apps", "nav.platform": "Platform", "nav.principles": "How I work", "nav.contact": "Contact",
      "contact.email": "Email", "contact.write": "Email me", copied: "Copied!",
      "hero.eyebrow": "Building right now",
      "hero.title1": "Real-world apps built with",
      "hero.lead": "I'm Rodrigo Rincón, a data scientist. I design, build and run end-to-end products with AI, computer vision and 3D on a self-hosted platform with full observability. Here they all are, each with its goal in one sentence.",
      "hero.cta": "See the apps", "hero.blog": "Résumé & blog",
      "stats.apps": "applications", "stats.techs": "technologies", "stats.ai": "use AI", "stats.self": "self-hosted",
      "apps.title": "Apps in development",
      "apps.sub": "Each card sums up the problem it solves, how it's built and what's most interesting technically.",
      "platform.title": "The platform behind it",
      "platform.sub": "Every app runs on a server I also design and operate: containers, a private network, observability, encrypted backups and cloud GPUs only when they're needed.",
      "principles.title": "How I work",
      "contact.title": "Let's talk",
      "contact.sub": "I'm looking for challenges where AI has to actually work in production. Reach me by email or LinkedIn, or take a look at my GitHub.",
      "foot.made": "Hand-made, no frameworks · Deployed on Cloudflare Pages",
      "foot.source": "Source code",
      "foot.note": "The app repositories are private because they handle personal data; happy to walk through the code in an interview.",
      all: "All", active: "Active", beta: "Prototype", prelaunch: "Pre-launch", visit: "Visit ↗",
      typed: ["AI agents", "computer vision", "real-time 3D", "generative AI", "self-hosted infrastructure"]
    }
  };

  const CATS = [
    { id: "ai", es: "IA y agentes", en: "AI & agents" },
    { id: "vision", es: "Visión y 3D", en: "Vision & 3D" },
    { id: "gen", es: "IA generativa", en: "Generative media" },
    { id: "data", es: "Datos", en: "Data" },
    { id: "web", es: "Web y producto", en: "Web & product" }
  ];

  // ---------- Aplicaciones ----------
  const PROJECTS = [
    {
      id: "casa3d", name: "Casa3D", icon: "house", accent: "#7c5cff", featured: true, status: "active", ai: true,
      cats: ["vision", "gen"],
      tagline: { es: "De un plano a una casa 3D navegable con luz solar real", en: "From a floor plan to a walkable 3D home with real sunlight" },
      desc: {
        es: "Convierte el plano de una vivienda en un modelo 3D interactivo: interpreta muros y huecos con visión por computador, permite amueblarlo e iluminarlo, y simula la posición real del sol según ubicación, fecha y hora. La iluminación global se hornea bajo demanda en una GPU de Google Colab que el servidor enciende y apaga solo.",
        en: "Turns a home floor plan into an interactive 3D model: computer vision reads walls and openings, you furnish and light it, and the sun's real position is simulated for any location, date and time. Global illumination is baked on demand on a Google Colab GPU that the server spins up and shuts down by itself."
      },
      hl: {
        es: ["Lectura de planos con OpenCV", "Trayectoria solar física por geolocalización", "Horneado de luz en GPU remota con apagado garantizado", "Regresión visual automática con capturas comparadas"],
        en: ["Floor-plan parsing with OpenCV", "Physically based sun path from geolocation", "Remote-GPU light baking with guaranteed shutdown", "Automated visual regression with screenshot diffs"]
      },
      stack: ["React", "TypeScript", "Three.js", "FastAPI", "OpenCV", "Google Colab GPU", "Docker", "Vitest", "Pytest"]
    },
    {
      id: "sanse", name: "Sanse Web Studio", icon: "agents", accent: "#22d3ee", featured: true, status: "active", ai: true,
      cats: ["ai", "web"],
      tagline: { es: "Sistema multiagente que encuentra comercios con webs mejorables y les diseña una nueva", en: "Multi-agent system that finds local shops with weak websites and designs them a new one" },
      desc: {
        es: "Una cadena de agentes de IA recorre los comercios de San Sebastián de los Reyes (Madrid) por barrios y sectores, verifica cada web con una sonda técnica, la audita y puntúa, investiga el negocio y genera una propuesta de web completa que otro agente revisa antes de darla por buena.",
        en: "A chain of AI agents sweeps the local businesses of San Sebastián de los Reyes (Madrid) by neighbourhood and sector, verifies every site with a technical probe, audits and scores it, researches the business and produces a complete website proposal that a reviewer agent signs off."
      },
      hl: {
        es: ["6 fases: descubrir → auditar → investigar → diseñar → programar → revisar", "Cada fase usa el modelo justo según coste y dificultad", "Auditoría real con navegador headless", "Solo avanzan las webs con nota inferior a 7"],
        en: ["6 stages: discover → audit → research → design → build → review", "Each stage uses the right model for cost and difficulty", "Real audits with a headless browser", "Only sites scoring below 7 move forward"]
      },
      stack: ["Node.js", "Claude Sonnet", "Claude Opus", "Gemini", "Chromium headless", "Multi-agent"]
    },
    {
      id: "licitaciones", name: "Licitaciones LCSP", icon: "tender", accent: "#34d399", featured: true, status: "active", ai: true,
      cats: ["ai", "data"],
      tagline: { es: "Buscador y copiloto con IA para licitaciones públicas en España", en: "AI search engine and copilot for Spanish public tenders" },
      desc: {
        es: "Ingesta las licitaciones publicadas, aplica las reglas de la Ley de Contratos del Sector Público (umbrales sobre el valor estimado sin IVA) y usa IA para analizar los pliegos. Cada dato que extrae la IA debe ir respaldado por una cita verificada contra el texto del documento; si no consta, lo dice.",
        en: "Ingests published tenders, applies the rules of Spain's Public Sector Contracts Law (thresholds on estimated value excluding VAT) and uses AI to analyse the tender documents. Every fact the AI extracts must be backed by a citation verified against the document text; if it isn't there, it says so."
      },
      hl: {
        es: ["IA sin alucinaciones: citas verificadas contra los pliegos", "Triaje con Claude Haiku y análisis profundo con Sonnet", "Descargas con lista blanca y protección anti-SSRF", "Worker asíncrono y migraciones con advisory locks"],
        en: ["Hallucination-proof AI: citations checked against the source", "Triage with Claude Haiku, deep analysis with Sonnet", "Allow-listed downloads with SSRF protection", "Async worker and advisory-locked migrations"]
      },
      stack: ["Python", "FastAPI", "Next.js 15", "PostgreSQL", "Claude API", "Docker"]
    },
    {
      id: "redes", name: "Redes Neuronales", icon: "neural", accent: "#f472b6", featured: true, status: "active", ai: true,
      cats: ["ai", "web"],
      tagline: { es: "Curso interactivo de redes neuronales, de cero al estado del arte", en: "Interactive neural-networks course, from zero to state of the art" },
      desc: {
        es: "Una web para aprender deep learning con todas las matemáticas paso a paso y un laboratorio donde se entrenan modelos de verdad (MNIST, un mini-GPT, VAE, difusión) en la CPU del servidor o en una GPU de Colab bajo demanda, con visualizaciones interactivas.",
        en: "A web app for learning deep learning with every derivation step by step, plus a lab where real models are trained (MNIST, a mini-GPT, VAEs, diffusion) on the server CPU or an on-demand Colab GPU, with interactive visualisations."
      },
      hl: {
        es: ["Capítulos en Markdown + KaTeX con derivaciones completas", "Entrenamientos reales en PyTorch lanzados desde el navegador", "GPU remota en Colab para los modelos pesados", "Widgets en canvas y SVG sin librerías de gráficos"],
        en: ["Markdown + KaTeX chapters with full derivations", "Real PyTorch training runs launched from the browser", "Remote Colab GPU for heavy models", "Canvas and SVG widgets with no charting library"]
      },
      stack: ["React", "TypeScript", "Vite", "KaTeX", "FastAPI", "PyTorch", "Google Colab GPU"]
    },
    {
      id: "homeflow", name: "Homeflow", icon: "finance", accent: "#fbbf24", status: "active", ai: true,
      cats: ["data", "ai"],
      tagline: { es: "Finanzas personales multiusuario: bancos, inversiones y patrimonio en un panel", en: "Multi-user personal finance: banks, investments and net worth in one dashboard" },
      desc: {
        es: "Importa movimientos bancarios, categoriza gastos e ingresos y sigue una cartera de inversión con coste FIFO en varias divisas hasta el patrimonio neto. Un servidor MCP permite que un asistente de IA consulte las finanzas en lenguaje natural.",
        en: "Imports bank transactions, categorises spending and income and tracks an investment portfolio with multi-currency FIFO cost basis all the way to net worth. An MCP server lets an AI assistant query the finances in plain language."
      },
      hl: {
        es: ["Importación y normalización de extractos", "Diagramas Sankey del flujo de dinero", "Servidor MCP para consultas con IA"],
        en: ["Statement import and normalisation", "Sankey diagrams of money flow", "MCP server for AI queries"]
      },
      stack: ["FastAPI", "React", "MUI X Charts", "PocketBase", "Redis", "MCP"]
    },
    {
      id: "entrenamiento", name: "Entrenamiento", icon: "body", accent: "#fb7185", status: "active", ai: true,
      cats: ["vision", "ai"],
      tagline: { es: "App de hipertrofia con escáner corporal por vídeo y planificación con IA", en: "Hypertrophy app with video body scanning and AI-assisted planning" },
      desc: {
        es: "Registra entrenamientos, mide la evolución corporal a partir de un vídeo con estimación de pose y genera mesociclos. Un motor determinista fija volúmenes y progresiones; la IA diagnostica cada bloque y propone el siguiente dentro de esos límites.",
        en: "Logs workouts, measures body changes from a video using pose estimation and generates training mesocycles. A deterministic engine sets volumes and progressions; the AI diagnoses each block and proposes the next one within those limits."
      },
      hl: {
        es: ["Librería de visión propia con tests sobre escenas sintéticas", "Motor determinista + LLM acotado", "Tipos del frontend generados desde OpenAPI"],
        en: ["In-house vision library tested on synthetic scenes", "Deterministic engine + constrained LLM", "Frontend types generated from OpenAPI"]
      },
      stack: ["Python", "FastAPI", "SQLModel", "Alembic", "React", "Pose estimation", "LLM"]
    },
    {
      id: "renders", name: "3D Renders Studio", icon: "sparkles", accent: "#a78bfa", status: "active", ai: true,
      cats: ["gen", "vision"],
      tagline: { es: "Estudio generativo de imagen, vídeo y 3D sobre GPU en la nube bajo demanda", en: "Generative image, video and 3D studio on on-demand cloud GPUs" },
      desc: {
        es: "Un hub web enciende una GPU de Google Colab cuando hace falta, levanta ComfyUI en ella y la conecta al servidor por un túnel SSH. Gestiona plantillas, modelos y LoRAs de personajes, avisa con notificaciones push y apaga la máquina por inactividad para no gastar.",
        en: "A web hub boots a Google Colab GPU when needed, runs ComfyUI on it and connects it to the server through an SSH tunnel. It manages templates, models and character LoRAs, sends push notifications and shuts the machine down when idle to save compute."
      },
      hl: {
        es: ["Orquestación de VMs de Colab con el CLI oficial", "PWA con notificaciones Web Push", "Control de gasto y apagado automático"],
        en: ["Colab VM orchestration via the official CLI", "PWA with Web Push notifications", "Spend control and auto-shutdown"]
      },
      stack: ["Python", "FastAPI", "ComfyUI", "Google Colab GPU", "SSH tunnels", "PWA", "Docker"]
    },
    {
      id: "alfred", name: "Alfred", icon: "memory", accent: "#60a5fa", status: "active", ai: true,
      cats: ["ai"],
      tagline: { es: "Asistente personal con memoria a largo plazo y voz, autoalojado", en: "Self-hosted personal assistant with long-term memory and voice" },
      desc: {
        es: "Recoge las conversaciones de una cuenta personal de mensajería, extrae cada día recuerdos estructurados y los expone a un agente de IA mediante herramientas MCP, para preguntarle por compromisos, fechas o detalles pasados. Habla y escucha con modelos de voz locales.",
        en: "Collects conversations from a personal messaging account, extracts structured memories every day and exposes them to an AI agent through MCP tools, so you can ask about commitments, dates or past details. It speaks and listens using local voice models."
      },
      hl: {
        es: ["Stack de 7 servicios con healthchecks y secretos", "Extracción diaria de memoria con LLM", "Voz local: whisper.cpp + Piper"],
        en: ["7-service stack with health checks and secrets", "Daily LLM memory extraction", "Local voice: whisper.cpp + Piper"]
      },
      stack: ["Node.js", "SQLite", "MCP", "Whisper", "Piper TTS", "Docker"]
    },
    {
      id: "visagismo", name: "Visagismo", icon: "face", accent: "#2dd4bf", status: "beta", ai: true,
      cats: ["vision", "ai"],
      tagline: { es: "Análisis facial: medición determinista, interpretación con IA", en: "Facial analysis: deterministic measurement, AI interpretation" },
      desc: {
        es: "Mide las proporciones del rostro en una foto con MediaPipe y OpenCV, clasifica su forma con reglas explícitas y pide a un LLM recomendaciones de estilo. Principio de diseño: medir es determinista y el LLM solo interpreta; sin puntuaciones de atractivo.",
        en: "Measures facial proportions in a photo with MediaPipe and OpenCV, classifies face shape with explicit rules and asks an LLM for style recommendations. Design principle: measuring is deterministic and the LLM only interprets; no attractiveness scores."
      },
      hl: {
        es: ["Malla facial con MediaPipe y geometría en OpenCV", "Reglas trazables con la fuente de cada criterio"],
        en: ["MediaPipe face mesh and OpenCV geometry", "Traceable rules citing each criterion's source"]
      },
      stack: ["Python", "FastAPI", "MediaPipe", "OpenCV", "LLM", "Docker"]
    },
    {
      id: "redy", name: "Redy", icon: "film", accent: "#f97316", status: "active", ai: true,
      cats: ["gen"],
      tagline: { es: "Pipeline automático de vídeos stop-motion generados con IA", en: "Automated pipeline for AI-generated stop-motion videos" },
      desc: {
        es: "Produce los vídeos de Redy, un personaje en stop-motion generado con ComfyUI, y los publica de forma automática en Instagram y YouTube a través de sus APIs oficiales.",
        en: "Produces the videos of Redy, a stop-motion character generated with ComfyUI, and publishes them automatically to Instagram and YouTube through their official APIs."
      },
      stack: ["Python", "ComfyUI", "Instagram Graph API", "YouTube Data API"]
    },
    {
      id: "hyperframes", name: "Hyperframes Studio", icon: "codevideo", accent: "#e879f9", status: "beta", ai: true,
      cats: ["gen", "web"],
      tagline: { es: "Vídeo generado por código: composiciones HTML renderizadas a vídeo", en: "Video as code: HTML compositions rendered to video" },
      desc: {
        es: "Entorno para producir vídeos programáticos (explicativos, títulos animados, gráficos) escritos como HTML y renderizados a vídeo, con agentes de IA que los componen.",
        en: "An environment for producing programmatic videos (explainers, animated titles, charts) written as HTML and rendered to video, composed with the help of AI agents."
      },
      stack: ["HTML/CSS", "Node.js", "Docker"]
    },
    {
      id: "whisper", name: "Transcriptor", icon: "wave", accent: "#38bdf8", status: "active", ai: true,
      cats: ["ai"],
      tagline: { es: "Transcripción de audio y vídeo en local, en cualquier idioma", en: "Local audio and video transcription, in any language" },
      desc: {
        es: "Servicio web de transcripción con whisper.cpp (large-v3-turbo) optimizado para CPU: subes un audio o vídeo y devuelve el texto con detección automática de idioma, sin enviar nada a terceros.",
        en: "A transcription web service built on whisper.cpp (large-v3-turbo) and optimised for CPU: upload audio or video and get text back with automatic language detection, without sending anything to third parties."
      },
      stack: ["whisper.cpp", "Python", "aiohttp", "OpenTelemetry", "Docker"]
    },
    {
      id: "biblioteca", name: "Biblioteca", icon: "library", accent: "#c084fc", status: "active",
      cats: ["web", "gen"],
      tagline: { es: "Videoteca para todo el contenido generado", en: "Media library for all generated content" },
      desc: {
        es: "Catálogo web que reúne los vídeos e imágenes producidos por los proyectos generativos, con miniaturas y reproducción en streaming mediante peticiones HTTP Range.",
        en: "A web catalogue gathering the videos and images produced by the generative projects, with thumbnails and streaming playback via HTTP Range requests."
      },
      stack: ["Python", "Flask", "FFmpeg", "OpenTelemetry", "Docker"]
    },
    {
      id: "gomezprada", name: "Reformas Gómez Prada", icon: "build", accent: "#facc15", status: "prelaunch",
      cats: ["web"],
      tagline: { es: "Web corporativa para una empresa de reformas en Madrid", en: "Company website for a renovation business in Madrid" },
      desc: {
        es: "Web de un cliente real, de principio a fin: diseño, HTML/CSS/JS sin dependencias, SEO técnico, cabeceras de seguridad y despliegue en el CDN de Cloudflare, más la migración de DNS y el correo corporativo.",
        en: "A real client website, end to end: design, dependency-free HTML/CSS/JS, technical SEO, security headers and deployment on Cloudflare's CDN, plus DNS migration and company email setup."
      },
      stack: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "DNS"]
    },
    {
      id: "wled", name: "WLED Effects", icon: "led", accent: "#fde047", status: "beta",
      cats: ["web"],
      tagline: { es: "Portal de efectos para la iluminación LED de casa", en: "Effects portal for home LED lighting" },
      desc: {
        es: "Interfaz web para crear y lanzar efectos en tiras LED con firmware WLED, teniendo en cuenta la disposición física de las tiras en la habitación.",
        en: "A web interface to create and launch effects on WLED-powered LED strips, aware of how the strips are physically laid out in the room."
      },
      stack: ["Python", "WLED", "IoT", "Docker"]
    }
  ];

  // ---------- Plataforma ----------
  const ARCH = [
    {
      title: { es: "Acceso", en: "Access" },
      nodes: [
        { i: "lock", t: "Tailscale", d: { es: "Red privada con HTTPS; nada expuesto a internet", en: "Private network with HTTPS; nothing exposed to the internet" } },
        { i: "cloud", t: "Cloudflare", d: { es: "CDN y DNS para las webs públicas", en: "CDN and DNS for public sites" } }
      ]
    },
    {
      title: { es: "Ejecución", en: "Runtime" },
      nodes: [
        { i: "docker", t: "Docker + Portainer", d: { es: "Cada app es un stack con healthchecks", en: "Every app is a stack with health checks" } },
        { i: "gpu", t: "Colab GPU", d: { es: "VMs con GPU bajo demanda, apagado garantizado", en: "On-demand GPU VMs with guaranteed shutdown" } },
        { i: "bot", t: { es: "Agentes de desarrollo", en: "Coding agents" }, d: { es: "Claude, Codex y Gemini orquestados por coste y dificultad", en: "Claude, Codex and Gemini orchestrated by cost and difficulty" } }
      ]
    },
    {
      title: { es: "Operación", en: "Operations" },
      nodes: [
        { i: "eye", t: "OpenTelemetry", d: { es: "Métricas, logs y trazas en VictoriaMetrics/Logs/Traces", en: "Metrics, logs and traces in VictoriaMetrics/Logs/Traces" } },
        { i: "gauge", t: "Grafana + Pyroscope", d: { es: "Paneles, alertas y perfiles continuos", en: "Dashboards, alerts and continuous profiling" } },
        { i: "backup", t: "restic", d: { es: "Copias diarias cifradas con retención", en: "Daily encrypted backups with retention" } }
      ]
    }
  ];

  const PRINCIPLES = [
    { i: "ruler", t: { es: "IA con límites", en: "AI with guardrails" }, d: { es: "Lo que se puede calcular se calcula; el modelo interpreta, cita sus fuentes y no inventa.", en: "Whatever can be computed is computed; the model interprets, cites its sources and doesn't make things up." } },
    { i: "eye", t: { es: "Observable desde el día 1", en: "Observable from day one" }, d: { es: "Logs JSON con trace_id, métricas y trazas OTLP y /health en cada servicio.", en: "JSON logs with trace_id, OTLP metrics and traces and /health on every service." } },
    { i: "coins", t: { es: "Coste bajo control", en: "Cost under control" }, d: { es: "Modelos baratos para el volumen, potentes para lo difícil, y GPU solo mientras trabaja.", en: "Cheap models for volume, strong ones for hard problems, and GPUs only while they work." } },
    { i: "flask", t: { es: "Probado antes de publicar", en: "Tested before shipping" }, d: { es: "Tests automáticos, tipos generados desde la API y regresión visual en las apps 3D.", en: "Automated tests, API-generated types and visual regression for the 3D apps." } }
  ];

  // ---------- Estado ----------
  const root = document.documentElement;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lang = root.lang === "en" ? "en" : "es";
  let filter = "all";
  const L = (v) => (typeof v === "string" ? v : v[lang]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Render ----------
  function renderFilters() {
    const counts = {};
    PROJECTS.forEach((p) => p.cats.forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));
    const items = [{ id: "all", label: UI[lang].all, n: PROJECTS.length }].concat(CATS.map((c) => ({ id: c.id, label: c[lang], n: counts[c.id] || 0 })));
    $("#filters").innerHTML = items.map((c) =>
      '<button class="chip" role="tab" type="button" data-f="' + c.id + '" aria-selected="' + (filter === c.id) + '">' + esc(c.label) + ' <span class="n">' + c.n + "</span></button>"
    ).join("");
  }

  function card(p) {
    const hl = p.hl ? '<ul class="hl">' + p.hl[lang].map((h) => "<li>" + svg("check") + "<span>" + esc(h) + "</span></li>").join("") + "</ul>" : "";
    const link = p.url ? '<a class="more" href="' + p.url + '" target="_blank" rel="noopener">' + UI[lang].visit + "</a>" : "";
    return '<article class="card reveal' + (p.featured ? " featured" + (PROJECTS.filter((q) => q.featured).indexOf(p) % 2 ? " right" : "") : "") + '" style="--accent:' + p.accent + '" data-featured="' + (p.featured ? 1 : 0) + '" data-cats="' + p.cats.join(" ") + '">' +
      '<div class="card-top"><div class="icon">' + svg(p.icon) + '</div><span class="status ' + p.status + '"><i></i>' + UI[lang][p.status] + "</span></div>" +
      "<div><h3>" + esc(p.name) + '</h3><p class="tagline">' + esc(p.tagline[lang]) + "</p></div>" +
      '<p class="desc">' + esc(p.desc[lang]) + "</p>" + hl +
      '<div class="stack">' + p.stack.map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>" + link +
      "</article>";
  }

  function renderGrid() { $("#grid").innerHTML = PROJECTS.map(card).join(""); applyFilter(); }

  function renderArch() {
    const arrow = '<div class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="flow" d="M2 12h18"/><path d="m15 7 5 5-5 5"/></svg></div>';
    $("#arch").innerHTML = ARCH.map((l) =>
      '<div class="layer"><h4>' + esc(L(l.title)) + "</h4>" +
      l.nodes.map((n) => '<div class="node"><span class="ni">' + svg(n.i) + "</span><div><b>" + esc(L(n.t)) + "</b><span>" + esc(L(n.d)) + "</span></div></div>").join("") +
      "</div>"
    ).join(arrow);
  }

  function renderPrinciples() {
    $("#principles-grid").innerHTML = PRINCIPLES.map((p) =>
      '<div class="principle reveal"><span class="pi">' + svg(p.i) + "</span><h3>" + esc(L(p.t)) + "</h3><p>" + esc(L(p.d)) + "</p></div>"
    ).join("");
  }

  function applyFilter() {
    $$("#grid .card").forEach((el) => {
      const show = filter === "all" || el.dataset.cats.split(" ").indexOf(filter) !== -1;
      el.classList.toggle("hidden", !show);
      // En vista filtrada, todas las tarjetas del mismo tamaño.
      el.classList.toggle("featured", show && filter === "all" && el.dataset.featured === "1");
    });
    $$("#filters .chip").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.f === filter)));
  }

  function applyI18n() {
    $$("[data-i18n]").forEach((el) => { const v = UI[lang][el.dataset.i18n]; if (v) el.textContent = v; });
    document.title = lang === "es" ? "Rodrigo Rincón · Aplicaciones" : "Rodrigo Rincón · Apps";
    renderFilters(); renderGrid(); renderArch(); renderPrinciples(); observe();
    $$(".reveal").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); });
  }

  // ---------- Efectos ----------
  let io;
  function observe() {
    if (reduceMotion || !("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("in")); return; }
    if (!io) io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    $$(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = Math.min(i % 6, 5) * 50 + "ms"; io.observe(el); });
  }

  function counters() {
    const techs = new Set(); PROJECTS.forEach((p) => p.stack.forEach((t) => techs.add(t)));
    const target = { apps: PROJECTS.length, techs: techs.size, ai: PROJECTS.filter((p) => p.ai).length };
    $$("[data-count]").forEach((el) => {
      const end = target[el.dataset.count];
      if (reduceMotion) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 1400;
      (function tick(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  let typeTimer;
  function typewriter() {
    const el = $("#typed"); clearTimeout(typeTimer);
    const words = UI[lang].typed;
    el.textContent = words[0];
    if (reduceMotion) return;
    let w = 0, c = words[0].length, del = true;
    function step() {
      if (del) {
        c--;
        if (c === 0) { del = false; w = (w + 1) % words.length; }
      } else if (c < words[w].length) {
        c++;
      } else {
        del = true; typeTimer = setTimeout(step, 2200); return;
      }
      el.textContent = words[w].slice(0, c);
      typeTimer = setTimeout(step, del ? 35 : 70);
    }
    typeTimer = setTimeout(step, 2200);
  }

  // ---------- Contacto ----------
  // La dirección se monta en el navegador para que no aparezca tal cual en el HTML ni en el repo.
  const MAIL = ["rodrigorincon324", "moc.liamg"];
  const mail = () => MAIL[0] + "@" + MAIL[1].split("").reverse().join("");
  $$("[data-mail]").forEach((a) => { a.href = "mailto:" + mail(); });
  const mailText = $("#copy-mail .mail-text");
  mailText.textContent = mail();
  let copyTimer;
  $("#copy-mail").addEventListener("click", () => {
    const done = () => {
      mailText.textContent = UI[lang].copied; clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { mailText.textContent = mail(); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(mail()).then(done, () => { location.href = "mailto:" + mail(); });
    else location.href = "mailto:" + mail();
  });

  // ---------- Eventos ----------
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.f; applyFilter();
  });
  $("#grid").addEventListener("pointermove", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  });
  $("#lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es"; root.lang = lang; store.set("lang", lang);
    applyI18n(); typewriter();
  });
  $("#theme").addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t; store.set("theme", t);
    $('meta[name="theme-color"]').content = t === "dark" ? "#0b0d17" : "#f6f7fb";
  });

  applyI18n(); typewriter(); counters();
})();

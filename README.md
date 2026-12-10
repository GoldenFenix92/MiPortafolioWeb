# Portafolio Web

Portafolio profesional **Eliel Asarael Velázquez Viramontes** Ingeniero Sistemas Computacionales especializado programación ciberseguridad.

## Stack

- [Astro](https://astro.build) Framework estático, zero por defecto
- [Tailwind CSS](https://tailwindcss.com) Estilos utilitarios
- [Formspree](https://formspree.io) Formulario contacto sin backend
- [GitHub Pages](https://pages.github.com) Hosting deploy automático

## Scripts

```bash
npm run dev         Servidor desarrollo
npm run build       Build producción dist/
npm run preview     Previsualizar build local
npm run lint        Ejecutar ESLint (0 errores)
npm run lint:fix    ESLint con autofix
npm run format      Formatear código con Prettier
npm run test        Ejecutar Vitest (una sola vez)
npm run test:watch  Vitest en modo watch
```

## Reglamento y skills

El proyecto tiene un reglamento operativo obligatorio para agentes y colaboradores:

- **`AGENTS.md`** — reglas que OpenCode carga automáticamente en cada sesión.
- **`.opencode/REGLAMENTO.md`** — reglamento completo del proyecto (tests, commits, push, README, riesgos, subagentes).
- **`.opencode/rules/`** — reglas técnicas detalladas:
  - `post-change-quality-audit.md` — verificación obligatoria después de cada cambio.
  - `ui-guidelines.md` — integración de UI, paleta, accesibilidad y temática.
  - `version-audit.md` — versionado SemVer y `CHANGELOG.md`.
- **`.opencode/skills/`** — 19 skills oficiales sincronizadas desde [`anthropics/skills`](https://github.com/anthropics/skills), con sus `references/`, `scripts/` y `assets/`.
- **`skills-lock.json`** — inventario y hashes de las skills instaladas.
- **`.opencode/subagents/`** — subagentes especializados (frontend, astro, theme, testing, docs y repo).

### Verificación obligatoria

Antes de cada commit o de dar una tarea por terminada:

```bash
npm run lint && npm run test && npm run build
```

El workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) ejecuta estas mismas verificaciones en cada push y pull request a `main`.

## Estructura

```
src/
├── components/ Componentes reutilizables (Header, Hero, Projects, etc.)
├── content/
│   └── projects/ Proyectos Markdown (agregar/editar sin tocar código)
├── layouts/ Layout base con SEO, tags, fonts
├── pages/ Página principal (index.astro)
└── styles/ Estilos globales
public/ Archivos estáticos (imágenes, robots.txt)
```

## Proyectos Destacados

| Proyecto | Descripción | Tecnologías | Repositorio | Demo |
|----------|-------------|-------------|-------------|------|
| **TechnoFix Solutions** | Plataforma e-commerce con estética cyberpunk para servicios técnicos | Next.js 16, React 19, TS, Tailwind v4, Supabase | [GitHub](https://github.com/GoldenFenix92/technofix-solutions) | [Demo](https://technofix-preview.vercel.app) |
| **Generador de Juegos Imprimibles** | Juegos educativos en PDF (Sopa de Letras, Sudoku, Laberinto, etc.) | React 19, TS, Vite, Tailwind v4, Zustand, PDF | [GitHub](https://github.com/GoldenFenix92/Generador-de-juegos-para-imprimir) | [Demo](https://goldenfenix92.github.io/Generador-de-juegos-para-imprimir/) |
| **Sistema CEAS Tabasco** | Gestión administrativa para Contraloría del Estado de Tabasco | Laravel 12, PHP 8.5, Filament, MySQL, Bootstrap | [GitHub](https://github.com/GoldenFenix92/ceas-tabasco) | — |
| **Documents Golden Suite** | Gestión y formateo de documentos académicos APA 6/7 | Python, CustomTkinter, python-docx | [GitHub](https://github.com/GoldenFenix92/Documents-Golden-Suite) | — |
| **Excel Sync Ultra** | Rescate y limpieza de archivos Excel corruptos o protegidos | Python | [GitHub](https://github.com/GoldenFenix92/Excel-Sync-Ultra) | — |
| **Aplicación Análisis Datos** | Herramienta para analizar y visualizar datos complejos | Python, Pandas, React, D3.js | [GitHub](#) | [Demo](#) |
| **Plataforma E-learning** | Plataforma de aprendizaje en línea para instituciones educativas | Vue.js, Firebase, Tailwind CSS | [GitHub](#) | [Demo](#) |
| **Sistema Gestión Seguridad** | Sistema centralizado para gestionar políticas de seguridad | React, Node.js, MongoDB, JWT | [GitHub](#) | [Demo](#) |

## Agregar proyecto nuevo

1. Crear archivo `.md` en `src/content/projects/`
2. Copiar frontmatter de proyecto existente y llenar los campos
3. Body del markdown debe seguir formato:

```md
---
title: "Nombre del Proyecto"
description: "Resumen breve para tarjeta"
tags: ["Tech1", "Tech2"]
role: "Tu rol"
tech: "Tecnologías usadas"
links:
  url: https://...
  label: "Demo"
  icon: "external-link"
  url: https://...
  label: "GitHub"
  icon: "github"
---

**El Desafío**
Descripción del problema.

**Mi Solución**
Descripción solución.

**Resultado**
Resultados obtenidos.
```

4. Hacer commit y push. GitHub Actions despliega automáticamente.

## Deploy

- Deploy automático con GitHub Actions al hacer push a `main`
- Sitio en producción: https://goldenfenix92.github.io/MiPortafolioWeb

## Capturas de pantalla

Las capturas de pantalla de los proyectos se pueden encontrar en los respectivos repositorios de GitHub. Cada proyecto incluye imágenes en sus carpetas `assets/` o `public/images/`.

## Archivos antiguos (ya no necesarios)

Los siguientes archivos del sitio vanilla fueron reemplazados y pueden eliminarse:

- `index.html`
- `css/`
- `js/`
- `images/` (reemplazado por `public/images/`)

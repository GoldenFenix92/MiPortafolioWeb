# Mi Portafolio Web

Portafolio profesional de **Eliel Asarael Velázquez Viramontes** — Ingeniero en Sistemas Computacionales especializado en programación y ciberseguridad.

## Stack

- **[Astro](https://astro.build)** — Framework estático, zero JS por defecto
- **[Tailwind CSS](https://tailwindcss.com)** — Estilos utilitarios
- **[Formspree](https://formspree.io)** — Formulario de contacto sin backend
- **[GitHub Pages](https://pages.github.com)** — Hosting + deploy automático

## Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build producción en dist/
npm run preview  # Previsualizar build local
```

## Estructura

```
src/
├── components/   → Componentes reutilizables (Header, Hero, Projects, etc.)
├── content/
│   └── projects/ → Proyectos en Markdown (agregar/editar sin tocar código)
├── layouts/      → Layout base con SEO, OG tags y fonts
├── pages/        → Página principal (index.astro)
└── styles/       → Estilos globales
public/           → Archivos estáticos (imágenes, robots.txt)
```

## Agregar un proyecto nuevo

1. Crear un archivo `.md` en `src/content/projects/`
2. Copiar el frontmatter de un proyecto existente y llenar los campos
3. El body del markdown debe seguir el formato:

```md
---
title: "Nombre del Proyecto"
description: "Resumen breve para la tarjeta"
tags: ["Tech1", "Tech2"]
role: "Tu rol"
tech: "Tecnologías usadas"
links:
  - url: "https://..."
    label: "Demo"
    icon: "external-link"
  - url: "https://..."
    label: "GitHub"
    icon: "github"
---

**El Desafío**
Descripción del problema.

**Mi Solución**
Descripción de la solución.

**Resultado**
Resultados obtenidos.
```

4. Hacer commit y push. GitHub Actions despliega automáticamente.

## Deploy

El deploy es automático via GitHub Actions al hacer push a `main`:
https://goldenfenix92.github.io/MiPortafolioWeb

## Archivos antiguos (ya no necesarios)

Los siguientes archivos del sitio vanilla fueron reemplazados y pueden eliminarse:

- `index.html`
- `css/`
- `js/`
- `images/` (reemplazado por `public/images/`)

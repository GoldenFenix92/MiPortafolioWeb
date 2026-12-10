# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado sigue [SemVer](https://semver.org/lang/es/).

## [Unreleased]

## [1.0.1] - 2026-12-09

### Agregado

- `AGENTS.md` en la raíz con el reglamento operativo que OpenCode carga automáticamente.
- Reglas técnicas en `.opencode/rules/`: auditoría de calidad post-cambio, guías de UI y auditoría de versionado SemVer.
- Sincronización completa con `anthropics/skills`: se completaron las 9 skills existentes (`references/`, `scripts/`, `assets/`, licencias) y se instalaron 10 skills nuevas.
- `skills-lock.json` con el inventario y los hashes de las 19 skills oficiales.
- Suite de pruebas `tests/content.test.ts` (Vitest) que valida frontmatter, enlaces y secciones de los proyectos.
- Workflow `.github/workflows/ci.yml` para ejecutar lint, tests y build en cada push y pull request.
- Sección "Reglamento y skills" en el README.

### Cambiado

- Reglamento del proyecto (`.opencode/REGLAMENTO.md`) ampliado con auditoría de calidad, versionado, guías de UI y gestión de skills.
- `npm run test` ahora ejecuta Vitest una sola vez; se añadió `npm run test:watch`.
- `npm run lint` usa la configuración plana de ESLint 10; se añadió `npm run lint:fix`.
- Dependencias de desarrollo alineadas con el entorno real: ESLint 10, `eslint-config-prettier` 10, `vitest` 5 y `@typescript-eslint/parser`.

### Corregido

- `package.json` declaraba paquetes inexistentes (`@astrojs/eslint-plugin`, `@astrojs/prettier`) que rompían `npm ci` y, por tanto, el deploy a GitHub Pages.
- Faltaba `tailwindcss@3` como dependencia, necesaria para `@astrojs/tailwind`.
- Faltaba `sharp` como dependencia explícita, lo que impedía optimizar imágenes en Linux y rompía el build de CI y el deploy a GitHub Pages.
- `eslint.config.mjs` usaba la API de ESLint 9+ de forma incorrecta (`defineConfig` mal importado y formato `eslintrc`); ahora usa flat config válida.
- El global `lucide` (CDN) quedó declarado para ESLint en `src/pages/index.astro`.
- Se eliminaron las configuraciones ESLint duplicadas y obsoletas (`.eslintrc.cjs`, `eslint.config.cjs`).

## [1.0.0] - 2026-11-30

### Agregado

- Sitio de portafolio con Astro 5 y Tailwind CSS.
- Componentes Header, Hero, About, Projects, ProjectModal, Contact y Footer.
- Content collections de proyectos en Markdown.
- Formulario de contacto con Formspree y deploy automático a GitHub Pages.

# AGENTS.md — Mi Portafolio Web

Reglamento operativo para agentes y subagentes que trabajen en este repositorio.
Aplica a **todas** las tareas, sin excepción.

- **Proyecto:** portafolio profesional de Eliel Asarael Velázquez Viramontes.
- **Stack:** Astro 5 + Tailwind CSS 3 (`@astrojs/tailwind`), content collections en Markdown, Formspree, Vitest, ESLint 10 (flat config), Prettier, deploy a GitHub Pages.
- **Producción:** https://goldenfenix92.github.io/MiPortafolioWeb
- **Reglamento completo:** [`.opencode/REGLAMENTO.md`](.opencode/REGLAMENTO.md)

## Reglas no negociables

1. **Verificación después de cada cambio.** Antes de declarar una tarea terminada o crear un commit, ejecutar y aprobar:
   ```bash
   npm run lint   # 0 errores
   npm run test   # 0 fallos (Vitest)
   npm run build  # build completo
   ```
   Si el cambio es visual, verificar además en `npm run dev` / `npm run preview` (375, 768 y 1440 px; tema claro y oscuro) con Playwright (`webapp-testing`). Detalle: [`.opencode/rules/post-change-quality-audit.md`](.opencode/rules/post-change-quality-audit.md).
2. **Ciclo cerrado ante fallos.** Si cualquier verificación falla, no se declara la tarea como completada: diagnosticar la causa raíz, corregir y repetir la auditoría desde el paso 1.
3. **Commits exclusivamente en español**, con formato Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`).
4. **Push solo con autorización explícita del usuario.** Después de commitear, notificar que hay commits listos y esperar. El push a `main` dispara el deploy a GitHub Pages.
5. **Actualizar el README después de cada actualización testeada**, incluyendo capturas de pantalla profesionales cuando el cambio sea visual.
6. **Guardia de temática y riesgos.** Si algo puede dañar el proyecto o romper la identidad profesional/ciberseguridad (colores, tipografía, estilo), informar al usuario de inmediato y proponer una alternativa concreta antes de implementar.
7. **Orquestación por subagentes.** Cada subagente respeta su alcance (`.opencode/subagents/`); las tareas independientes se ejecutan en paralelo.

## Versionado (SemVer)

- `package.json` → `version` es la **única fuente de verdad**. No hardcodear versiones en componentes, README ni workflows.
- Actualizar `CHANGELOG.md` (Keep a Changelog, en español) en el mismo commit del cambio de versión.
- Tags: `v<VERSION>` exactos, solo cuando el usuario lo solicite.
- Detalle: [`.opencode/rules/version-audit.md`](.opencode/rules/version-audit.md).

## Reglas de interfaz

- **Integración sobre fragmentación:** toda función nueva se integra en el flujo de `src/pages/index.astro` (`Header → Hero → About → Projects → Contact → Footer`) como componente en `src/components/`.
- Contenido de proyectos en `src/content/projects/*.md` según el esquema de `src/content.config.ts`; no hardcodear tarjetas.
- Reutilizar `ProjectModal.astro`; no crear páginas/rutas nuevas ni pop-ups sin aprobación explícita.
- Usar tokens `p-gold`, `p-gold-dark`, `p-slate-dark`, `p-dark-bg`, `p-light-bg`, `p-light-text`, `p-dark-text` y `gold-gradient` (definidos en `tailwind.config.mjs`). Tipografía Inter, iconos Lucide.
- Prohibidos los emojis decorativos, `var`, `console.log` en producción y los colores hex sueltos en componentes.
- Responsive mobile-first, accesibilidad (alt, aria-label, foco visible, WCAG AA) y `prefers-reduced-motion`.
- Detalle: [`.opencode/rules/ui-guidelines.md`](.opencode/rules/ui-guidelines.md).

## Skills

- Ubicación: `.opencode/skills/<nombre>/SKILL.md` + `references/`, `scripts/`, `assets/`.
- Inventario fijado en `skills-lock.json` (fuente oficial: `anthropics/skills`).
- Skills clave: `mi-portafolio-web-project` (contexto del sitio), `frontend-design`, `brand-guidelines`, `theme-factory`, `webapp-testing`, `web-artifacts-builder`, `canvas-design`, `algorithmic-art`, `skill-creator`, `mcp-builder`, `internal-comms`.
- Antes de crear una skill nueva, revisar si una existente ya cubre la necesidad.

## Mapa rápido del repositorio

```
src/components/      Componentes Astro (Header, Hero, About, Projects, ProjectModal, Contact, Footer)
src/content/projects/ Proyectos en Markdown (content collections)
src/layouts/         BaseLayout (SEO, OG, fuentes, Lucide)
src/pages/           index.astro (página principal)
src/styles/          global.css
src/images/          Imágenes optimizadas con astro:assets
public/              Archivos estáticos (imágenes, robots.txt)
tests/               Pruebas Vitest (integridad del contenido)
.github/workflows/   CI de calidad y deploy a GitHub Pages
.opencode/           Reglamento, reglas, skills y subagentes
```

## Comandos

| Comando | Uso |
|---------|-----|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualizar el build |
| `npm run lint` | ESLint (0 errores) |
| `npm run lint:fix` | ESLint con autofix |
| `npm run test` | Vitest (una ejecución) |
| `npm run test:watch` | Vitest en modo watch |
| `npm run format` | Prettier |

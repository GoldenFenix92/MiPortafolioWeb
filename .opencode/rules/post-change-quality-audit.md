---
name: post-change-quality-audit
description: Auditoría obligatoria de calidad y ciclo de reparación después de cada cambio en Mi Portafolio Web.
trigger: always_on
---

# Auditoría Obligatoria de Calidad Post-Cambio

Después de realizar **cualquier cambio** en componentes Astro, estilos, configuración de Tailwind, content collections (`src/content/projects/`), workflows de GitHub Actions, documentación o skills, es **obligatorio** ejecutar esta auditoría antes de reportar la tarea como terminada o crear un commit.

## 1. Suite de verificación obligatoria

| # | Comando | Criterio de aprobación |
|---|---------|------------------------|
| 1 | `npm run lint` | **0 errores**. Los warnings (`no-console`) deben estar justificados. |
| 2 | `npm run test` | **0 fallos**. Vitest valida el frontmatter y las secciones de los proyectos. |
| 3 | `npm run build` | Build completo sin errores; se generan `dist/index.html` y el CSS. |
| 4 | `npm run preview` (o `npm run dev`) | Verificación funcional/visual con Playwright (`webapp-testing`). |

### Verificación visual mínima (paso 4)

- Viewports: **375 px (móvil), 768 px (tablet) y 1440 px (escritorio)**.
- Probar **tema claro y oscuro** (toggle de `index.astro`).
- Sin scroll horizontal, imágenes con `alt`, foco navegable y contraste WCAG AA.
- Si el cambio es visual, **capturar screenshot** y usarlo para actualizar el README.

### Integridad de contenido

- Todo archivo nuevo en `src/content/projects/` debe cumplir el esquema Zod de `src/content.config.ts` (`title`, `description`, `tags`, `role`, `tech`, `links`).
- El `build` valida el esquema; si falla, el proyecto no entra en la colección.

## 2. Higiene y seguridad del código

- **Cero emojis decorativos** en código o UI. Los iconos se hacen con **Lucide** (`data-lucide` + `lucide.createIcons()`).
- Cero `console.log` en producción; usar `console.warn`/`console.error` solo para diagnóstico justificado.
- Prohibido `var`; usar `const`/`let` (`no-var: error`, `prefer-const: error`).
- Prohibidos colores hex sueltos en componentes: usar los tokens `p-gold`, `p-dark-bg`, `p-dark-text`, `p-light-bg`, `p-light-text`, `p-slate-dark` y `gold-gradient`.
- Imágenes de `src/` con `astro:assets` (`<Image />`); archivos de `public/` referenciados con `import.meta.env.BASE_URL`.
- No agregar dependencias sin justificarlo, y **nunca** dejar `package-lock.json` desincronizado con `package.json`.
- Todo texto visible del sitio y todo commit debe estar **en español**.

## 3. Regla de Reparación Inmediata (ciclo cerrado)

Si **cualquier** verificación falla, emite advertencias inesperadas o presenta un comportamiento incorrecto:

1. **NO** declarar la tarea completada ni avanzar al commit.
2. Diagnosticar la causa raíz (no parchear el síntoma).
3. Corregir el código/configuración por completo.
4. Repetir la auditoría desde el paso 1 hasta confirmar que **todo** funciona.

## 4. Evidencia en el reporte

El reporte final debe indicar los comandos ejecutados y su resultado. Si una verificación no pudo ejecutarse (por ejemplo, sin navegador disponible), debe explicarse el motivo y qué se validó en su lugar.

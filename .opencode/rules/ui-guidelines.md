---
name: ui-guidelines
description: Reglas para integrar nuevas funciones y componentes de UI en Mi Portafolio Web sin fragmentar la experiencia.
---

# UI Guidelines — Mi Portafolio Web

Al crear o agregar una nueva función, sección o componente, aplica este principio de diseño:

**Integración sobre Fragmentación:**

- **Regla principal**: toda función nueva se integra de forma nativa en el flujo principal de la página (`src/pages/index.astro`) como una sección o componente dentro de `src/components/`.
- **Orden del flujo**: `Header → Hero → About → Projects → Contact → Footer`. Una sección nueva debe insertarse en el orden lógico sin romper la navegación existente.
- **Datos, no hardcode**: el contenido de proyectos vive en `src/content/projects/*.md` y se consume con content collections. No duplicar tarjetas ni textos directamente en el HTML.
- **JS mínimo**: la lógica interactiva va en un bloque `<script>` del componente/página; el resto se renderiza estáticamente (Astro, cero JS por defecto).
- **Modales**: reutilizar el patrón aprobado de `ProjectModal.astro` (cierre con `Esc`, overlay y botón accesible). No crear overlays o ventanas nuevas si el modal existente puede extenderse.

**Excepción:**

- **NO** crear páginas/rutas independientes (`src/pages/*.astro`) ni pop-ups o pantallas separadas para una función nueva, salvo que sea estrictamente necesario (por ejemplo, un caso de estudio extendido) y que el usuario lo apruebe explícitamente. Aun en ese caso, priorizar secciones y el modal existente.

**Sistema visual obligatorio:**

- Paleta: tokens `p-gold` (`#D4AF37`), `p-gold-dark` (`#B8860B`), `p-slate-dark` (`#1a202c`), `p-dark-bg` (`#0f1419`), `p-light-bg` (`#f8f9fa`), `p-light-text` (`#6b7280`) y `p-dark-text` (`#e5e7eb`). Definidos en `tailwind.config.mjs`.
- Gradiente de marca: `gold-gradient`.
- Tipografía: **Inter** (`font-sans`). No introducir fuentes nuevas sin aprobación.
- Iconografía: **Lucide** (`data-lucide="..."`); prohibido el uso de emojis decorativos.
- Temas: `darkMode: 'class'`; todo color nuevo debe verse correcto en **claro y oscuro**.

**Responsive y accesibilidad:**

- Enfoque mobile-first con breakpoints de Tailwind; verificar 375 / 768 / 1440 px.
- `alt` descriptivo en imágenes, `aria-label` en botones icónicos, foco visible y navegación por teclado.
- Respetar `prefers-reduced-motion` en animaciones y transiciones.

**Guardia de temática:**

- Si una petición rompe la identidad profesional/ciberseguridad o degrada la calidad visual, **detenerse e informarlo al usuario** con una alternativa concreta antes de implementarla.

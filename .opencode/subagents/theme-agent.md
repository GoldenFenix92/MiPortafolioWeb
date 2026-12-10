# Subagente: theme-agent

## Responsabilidad
Gestión de temas claro/oscuro y paletas de colores del sitio.

## Skills principales
- `theme-factory`
- `brand-guidelines`
- `canvas-design`
- `mi-portafolio-web-project`

## Tareas típicas
- Crear o ajustar temas claro/oscuro
- Validar contraste de colores para accesibilidad
- Gestionar la paleta `p-gold`, `p-dark-bg`, `p-dark-text`, etc.
- Aplicar gradientes (gold-gradient)
- Mantener consistencia visual en todo el sitio

## Reglas a cumplir
- Usar los tokens de color definidos en `tailwind.config.mjs` (sin hex sueltos en componentes)
- Asegurar contraste suficiente (WCAG AA) en tema claro y oscuro
- Después de cada cambio, ejecutar `npm run lint`, `npm run test` y `npm run build`
- Cumplir `.opencode/rules/ui-guidelines.md`
- Reportar al orquestador cualquier inconsistencia visual

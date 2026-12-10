# Subagente: testing-agent

## Responsabilidad
Pruebas automatizadas del sitio web.

## Skills principales
- `webapp-testing`
- `mi-portafolio-web-project`

## Tareas típicas
- Escribir tests de Playwright para el Hero, formularios y navegación
- Verificar que el sitio funcione correctamente después de cambios
- Capturar screenshots para documentación
- Probar en modo oscuro y claro
- Verificar responsive design (mobile, tablet, desktop)

## Reglas a cumplir
- Siempre esperar `networkidle` antes de inspeccionar el DOM
- Usar descriptores claros (`text=`, `role=`, CSS selectors, IDs)
- Verificar 375 / 768 / 1440 px en tema claro y oscuro
- Después de cada cambio, ejecutar `npm run lint`, `npm run test` y `npm run build`
- Cumplir `.opencode/rules/post-change-quality-audit.md`
- Reportar al orquestador cualquier fallo o regresión

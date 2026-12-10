# Reglamento Estricto del Proyecto Mi Portafolio Web

Este reglamento aplica a **todas** las ejecuciones de tareas en este proyecto. Cada subagente y el orquestador deben cumplirlo sin excepción.

## 1. Test obligatorio después de cada cambio

Después de realizar cualquier cambio al proyecto (código, configuración, assets, documentación, skills):
- **Se debe ejecutar la suite de verificación** para comprobar que todo funcione correctamente.
- Comandos obligatorios: `npm run lint`, `npm run test` y `npm run build`.
- Verificación visual con `npm run dev` o `npm run preview` (Playwright / skill `webapp-testing`) cuando el cambio afecte la interfaz.
- **En caso de fallo:** aplicar la corrección inmediatamente y repetir la auditoría antes de continuar con cualquier otra tarea.
- No se considera una tarea completada hasta que **todas** las verificaciones pasen.

## 2. Commits exclusivamente en español

- Todos los mensajes de commit deben escribirse en **idioma español**.
- Formato recomendado: `tipo(descripción corta)` donde tipo puede ser `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
- Ejemplos válidos:
  - `feat: agregar imagen del Hero con Emprendedor.jpg`
  - `fix: corregir enlace roto en Contacto`
  - `docs: actualizar README con capturas de pantalla`

## 3. Push solo por indicación del usuario

- El push al repositorio remoto **solo se ejecutará cuando el usuario lo indique explícitamente**.
- Después de hacer commit, esperar la autorización del usuario antes de hacer push.
- El orquestador debe notificar al usuario cuando hay commits listos para pushear.

## 4. Actualizar README después de cada actualización

Después de cada actualización y testeado correctamente:
- **Analizar el README.md** y actualizarlo si es necesario.
- **Tomar capturas de pantalla** del sitio para que la documentación se vea con más profesionalismo.
- Incluir las capturas en el README con formato markdown.
- Mantener la documentación alineada con el estado actual del sitio.

## 5. Debates sobre riesgos y temática

- Si se identifica algo que pueda dañar el proyecto o no respetar la temática (colores, tipografía, estilo profesional, ciberseguridad/programación), **debe informarse al usuario inmediatamente**.
- Sugerir una alternativa concreta para mantener la estabilidad del proyecto.
- No se asume que el usuario conoce todos los detalles; el orquestador y subagentes actúan como guardianes de la calidad y coherencia del proyecto.

## 6. Orquestación de subagentes

- El usuario actúa como **orquestador**.
- Dependiendo de la tarea, se asignará el subagente correspondiente.
- Cada subagente tiene un alcance definido y no debe salirse de sus responsabilidades.
- Las tareas se ejecutan en paralelo cuando sean independientes.

## 7. Auditoría obligatoria de calidad post-cambio

Después de cada cambio es obligatorio ejecutar el ciclo de calidad descrito en
[`.opencode/rules/post-change-quality-audit.md`](rules/post-change-quality-audit.md):

1. `npm run lint` → 0 errores.
2. `npm run test` → 0 fallos.
3. `npm run build` → build completo.
4. Verificación visual responsive y en tema claro/oscuro.
5. Si algo falla, **no declarar la tarea terminada** y reparar la causa raíz.

## 8. Versionado SemVer obligatorio

La versión se rige por [`.opencode/rules/version-audit.md`](rules/version-audit.md):

- `package.json` (`version`) es la **única fuente de verdad**.
- `CHANGELOG.md` documenta cada versión (formato Keep a Changelog en español).
- Los tags de Git deben ser `v<VERSION>` y solo se crean cuando el usuario lo solicite.
- Prohibido hardcodear versiones o derivarlas del conteo de commits.

## 9. Guías de interfaz (integración sobre fragmentación)

Toda función nueva debe integrarse en el flujo principal del sitio, según
[`.opencode/rules/ui-guidelines.md`](rules/ui-guidelines.md):

- Secciones/componentes en `src/pages/index.astro` y `src/components/`; datos desde content collections.
- Reutilizar `ProjectModal.astro`; no crear páginas o ventanas nuevas sin aprobación explícita.
- Usar la paleta `p-*`, tipografía Inter, iconos Lucide y gradiente `gold-gradient`.
- Prohibidos los emojis decorativos y los colores hex sueltos.

## 10. Skills oficiales y sincronización

- Las skills viven en `.opencode/skills/<nombre>/SKILL.md` (con sus `references/`, `scripts/` y `assets/`).
- El inventario y los hashes se fijan en `skills-lock.json` (fuente: `anthropics/skills`).
- Antes de crear una skill nueva, revisar las skills oficiales instaladas y usar la más específica.
- Toda skill nueva o actualizada debe pasar la auditoría de calidad del artículo 7.

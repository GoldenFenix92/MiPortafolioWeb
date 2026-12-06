# Reglamento Estricto del Proyecto Mi Portafolio Web

Este reglamento aplica a **todas** las ejecuciones de tareas en este proyecto. Cada subagente y el orquestador deben cumplirlo sin excepción.

## 1. Test obligatorio después de cada cambio

Después de realizar cualquier cambio al proyecto (código, configuración, assets, etc.):
- **Se debe ejecutar un test** para verificar que todo funcione correctamente.
- Comandos recomendados: `npm run build`, `npm run lint`, `npm run test`, o `npm run dev` para verificar localmente.
- **En caso de fallo:** aplicar la corrección inmediatamente antes de continuar con cualquier otra tarea.
- No se considera una tarea completada hasta que el test pase exitosamente.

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

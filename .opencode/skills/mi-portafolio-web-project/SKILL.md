---
name: mi-portafolio-web-project
description: Conocimiento completo del proyecto Mi Portafolio Web de Eliel Asarael Velázquez Viramontes: stack, reglas, paleta de colores, estructura, convenciones y contexto del sitio. Usa este skill cuando necesites entender el proyecto completo antes de hacer cualquier cambio, agregar características, o modificar componentes.
---

# Mi Portafolio Web — Project Context Skill

## Datos del proyecto
- **Propietario:** Eliel Asarael Velázquez Viramontes
- **Perfil:** Ingeniero en Sistemas Computacionales — programación y ciberseguridad
- **URL de producción:** https://goldenfenix92.github.io/MiPortafolioWeb
- **Repositorio local:** `D:\Respaldos\Proyectos\web\MiPortafolioWeb` (rama `main`)
- **Temática:** Profesional, oscura, con acento dorado (p-gold), enfocada en ciberseguridad y programación

## Stack tecnológico
- **Framework:** Astro ^5.0.0 (sitio estático, cero JS por defecto)
- **Estilos:** Tailwind CSS v3 vía `@astrojs/tailwind` ^6.0.2
- **Formulario:** Formspree (sin backend)
- **Hosting/Deploy:** GitHub Pages vía GitHub Actions (push a `main`)
- **Testing:** Vitest ^5.1.2 (`npm run test` valida el contenido en `tests/content.test.ts`)
- **Lint:** ESLint ^10.16.0 (flat config) + `eslint-plugin-astro` + `@typescript-eslint/parser` + Prettier
- **UI opcional:** React ^18.2.0 (declarado como dependencia, sin integración activa)

## Estructura de carpetas
```
src/
├── components/    → Hero, Header, Footer, About, Projects, ProjectModal, Contact
├── content/
│   └── projects/  → Proyectos en Markdown (Content Collections)
├── layouts/       → BaseLayout (SEO, OG tags, fuentes)
├── pages/         → index.astro
├── styles/        → Estilos globales
├── images/        → Imágenes optimizadas por astro:assets
└── content.config.ts
public/
├── images/        → Archivos estáticos (emprendedor.jpg, perfil.jpeg)
├── .nojekyll
└── robots.txt
```

## Paleta de colores (Tailwind `tailwind.config.mjs`)
| Token | Hex | Uso |
|-------|-----|-----|
| `p-gold` | `#D4AF37` | Acento principal (botones, bordes, gradientes) |
| `p-slate-dark` | `#1a202c` | Elementos oscuros secundarios |
| `p-dark-bg` | `#0f1419` | Fondo principal (tema oscuro) |
| `p-light-bg` | `#f8f9fa` | Fondo claro |
| `p-light-text` | `#6b7280` | Texto secundario claro |
| `p-dark-text` | `#e5e7eb` | Texto principal en fondo oscuro |

**Gradiente:** `gold-gradient` = `linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)`

## Tipografía
- **Familia:** `Inter` (sans-serif, sistema)
- **Pesos:** `font-light`, `font-semibold`, `font-bold`, `font-extrabold`

## Reglas de código
### ESLint
- Configuración plana en `eslint.config.mjs` (ESLint 10)
- Extiende: `@eslint/js` recommended, `eslint-plugin-astro` flat/recommended, `prettier`
- `no-console`: warn
- `no-var`: error
- `prefer-const`: error

### Prettier (`.prettierrc`)
- `singleQuote: true`
- `trailingComma: all`
- `printWidth: 100`
- `tabWidth: 2`
- `semi: true`

### Scripts (`npm`)
| Script | Comando |
|--------|---------|
| `dev` | `astro dev` |
| `build` | `astro build` |
| `preview` | `astro preview` |
| `lint` | `eslint .` |
| `lint:fix` | `eslint . --fix` |
| `format` | `prettier --write .` |
| `test` | `vitest run` |
| `test:watch` | `vitest` |

## Convenciones de commit
- `feat:` para nuevas funcionalidades
- `fix:` para correcciones
- **Idioma:** Los commits deben ser en español
- **Push:** Solo ejecutarse cuando el usuario lo indique
- Deploy automático: push a `main` → GitHub Actions → GitHub Pages

## Imagen del Hero
- Archivo: `src/images/emprendedor.jpg` + `public/images/emprendedor.jpg`
- Componente: `src/components/Hero.astro` (usa `astro:assets` `<Image />`)
- Estilo: círculo con borde `p-gold`, sombra, gradiente pulse animado

## Reglamento estricto del proyecto (aplicar en cada ejecución)

1. **Verificación obligatoria después de cada cambio:** ejecutar `npm run lint`, `npm run test` y `npm run build`; si algo falla, corregir la causa raíz y repetir antes de continuar. Detalle en `.opencode/rules/post-change-quality-audit.md`.

2. **Commits en español:** Los commits serán exclusivamente en idioma español (Conventional Commits).

3. **Push solo por indicación del usuario:** El push solo será ejecutado cuando el usuario lo indique explícitamente.

4. **Actualizar README después de cada actualización:** En cada actualización y testeado correctamente, se deberá analizar el README y actualizarlo, tomando capturas para que la documentación se vea con más profesionalismo.

5. **Debates sobre riesgos:** Si hay algo que pueda dañar el proyecto o no respete la temática, debe informarse al usuario y sugerir una alternativa para mantener la estabilidad.

6. **Versionado SemVer:** `package.json` es la única fuente de verdad; actualizar `CHANGELOG.md` y usar tags `v<VERSION>` solo con autorización (`.opencode/rules/version-audit.md`).

7. **Integración sobre fragmentación:** nuevas funciones como componentes/secciones del flujo principal; reutilizar `ProjectModal` y los tokens `p-*` (`.opencode/rules/ui-guidelines.md`).

8. **Skills:** 19 skills oficiales en `.opencode/skills/` (fuente `anthropics/skills`), inventariadas en `skills-lock.json`. Revisar la skill más específica antes de improvisar.

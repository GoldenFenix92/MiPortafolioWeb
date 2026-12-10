---
name: version-audit
description: Auditoría obligatoria y exclusiva de versionado SemVer para Mi Portafolio Web.
trigger: always_on
---

# Auditoría Obligatoria y Exclusiva de Versionado (SemVer)

Después de **cualquier cambio** funcional, corrección de errores o antes de preparar un release/deploy relevante, es **obligatorio** ejecutar esta auditoría para que la versión del proyecto sea siempre coherente y nunca existan desfases entre `package.json`, `CHANGELOG.md` y los tags de Git.

## 1. Fuente única de verdad (`package.json`)

- El campo `version` de `package.json` es la **única fuente de verdad** de la versión del sitio.
- Debe cumplir estrictamente con SemVer:
  - Estable: `MAJOR.MINOR.PATCH` (ejemplo: `1.0.1`).
  - Pre-release: `MAJOR.MINOR.PATCH-(alpha|beta|rc)[.N]` (ejemplo: `1.1.0-beta`, `1.1.0-beta.2`, `1.1.0-rc.1`).
- **Prohibido** hardcodear la versión en componentes, layouts, README, workflows o scripts. Si en el futuro se muestra en la UI, debe importarse desde `package.json` en tiempo de build (nunca duplicarse a mano).
- **Prohibido** derivar `MAJOR.MINOR.PATCH` del conteo de commits.
- Los tags de Git deben ser exactamente `v<VERSION>` (ejemplo: `v1.0.1`).

## 2. Reglas de incremento por tipo de cambio

| Tipo de cambio | Qué incrementar | Ejemplo |
|---|---|---|
| **Arquitectónico / Breaking** (`BREAKING CHANGE` / `!:`) | `MAJOR` (reinicia `MINOR` y `PATCH` a `0`) | `1.4.2` → `2.0.0` |
| **Nueva funcionalidad** (`feat:`) | `MINOR` (reinicia `PATCH` a `0`) | `1.4.2` → `1.5.0` |
| **Corrección / ajuste menor** (`fix:`, `perf:`, `style:`) | `PATCH` | `1.4.2` → `1.4.3` |
| **Paso de pre-release a estable** | Quitar sufijo (`-beta`, `-rc.N`) | `1.5.0-beta` → `1.5.0` |
| **Solo docs / tests / chore interno** | Sin incremento obligatorio | Mantiene la versión |

> El deploy a GitHub Pages no expone un endpoint de versión. La coherencia se garantiza con `package.json`, `CHANGELOG.md` y el tag `v<VERSION>`.

## 3. Reglas de `CHANGELOG.md`

- El proyecto usa el formato **Keep a Changelog** (en español) y versionado SemVer.
- Cada cambio de versión debe registrarse en el mismo commit, con su sección `[VERSION] - AAAA-MM-DD`.
- Categorías permitidas: `Agregado`, `Cambiado`, `Corregido`, `Eliminado`, `Seguridad`.
- Los cambios aún no liberados se documentan en `[Unreleased]`.

## 4. Checklist obligatoria de auditoría de versión

Antes de declarar completado un cambio o crear un tag/release:

1. Confirmar que `package.json` contiene una cadena SemVer válida y coherente con el alcance (`node -p "require('./package.json').version"`).
2. Ejecutar `npm run lint && npm run test && npm run build` y confirmar **0 errores y 0 fallos**.
3. Verificar que `CHANGELOG.md` describe el cambio y coincide con la versión.
4. Crear el tag `v<VERSION>` **solo cuando el usuario lo solicite** y comprobar que coincide exactamente.
5. El push y el deploy se ejecutan **solo con autorización explícita** del usuario (ver `REGLAMENTO.md`, artículo 3).
6. Si hay desfase entre `package.json`, `CHANGELOG.md` y el tag, corregirlo inmediatamente antes de continuar.

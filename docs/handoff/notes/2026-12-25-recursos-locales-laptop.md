# Recursos locales que no están en el remoto (setup laptop)

> Origen: DESKTOP-F64FV3L · commandcode · 2026-12-25 17:54 · Base: f64e43d
> Contexto para el agente que trabaja en la laptop: qué falta copiar o regenerar para quedar igual que la PC. Lo básico está en `docs/handoff/setup.md`; los pendientes accionables están en `HANDOFF.md` → **Pendientes**.

## Qué no viaja por git (ignorado en `.gitignore`)

| Recurso | En la PC | Cómo obtenerlo en la laptop | ¿Commitear? |
| --- | --- | --- | --- |
| `.env` | raíz (3 claves) | Copiar por canal privado (USB/red local) o pedir al usuario. Claves: `GOOGLE_ANDROID_CLIENT_ID`, `GOOGLE_WEB_CLIENT_ID`, `EAS_PROJECT_ID` | Nunca |
| `node_modules/` | raíz | `npm ci` con Node 24 | No |
| `android/` | raíz (generado, `git ls-files android` = 0) | `npx expo prebuild --clean` | No |
| `.expo/`, `dist/`, `coverage/`, `.eslintcache`, `.idea/` | raíz | Regenerables; no copiar | No |
| `.commandcode/taste/taste.md` | raíz (~6.5 KB) | Copiar el archivo a la misma ruta; son las preferencias aprendidas del usuario (sin secretos). Si no se copia, el agente arranca sin taste local | No (`.commandcode/` ignorado) |
| `.codebase-memory/` | raíz (`artifact.json`, `graph.db.zst`, `.gitattributes`) | Copiar la carpeta o reindexar con `codebase-memory-mcp index --path .` | No |
| `.codegraph/` | raíz (`codegraph.db`, etc.) | No copiar; regenerar con `codegraph serve` | No |
| `store-listing/` | raíz (`template.html`, `shoot.mjs`, `feature-graphic.html`, `assets/`, `out/`) | Copiar por canal privado solo si se van a regenerar artefactos de Play; contiene datos reales | Nunca |
| Hooks de git | `.githooks/` (sí está en git) | `npm run hooks:install` en el clon nuevo | — |
| Skill local `handoff` | fuera del repo: `C:\Users\JoseV\.agents\skills\handoff` | `git clone https://github.com/JoseVargasS/handoff-skill.git "$env:USERPROFILE\.agents\skills\handoff"` y junctions en `.commandcode`, `.opencode`, `.claude`, `.codex`, `.gemini` (ver `setup.md`) | No (skill local) |

## Android y teléfono

- `scripts/run-android.ps1` espera:
  - `JAVA_HOME = C:\Program Files\Android\Android Studio\jbr`
  - `ANDROID_HOME = %LOCALAPPDATA%\Android\Sdk`
  - un teléfono físico autorizado por ADB (USB o WiFi ADB).
- Si `android/` no existe en la laptop: `npx expo prebuild --clean` antes de `npm run android`.
- `npm run android:release` instala sobre el build existente sin desinstalar (no borrar datos locales).
- Cambios de icono, splash o `app.json` exigen rebuild nativo (`prebuild --clean` + `npm run android`); `r` en Metro solo recarga JS.

## Verificación final (criterio de "igual que la PC")

1. `npm run ci` pasa (format, lint, 695 tests).
2. `npm run handoff:status` muestra la máquina actual en **Máquinas** (o avisa que falta registrarla) y la sesión en vuelo `handoff-compartido`.
3. `.env` presente y app instalada en el teléfono con `npm run android`.
4. Skill `handoff` visible en `/skills` (o responde a `/handoff`).

## Trampas

- `GOOGLE-SETUP.md` es referenciado por `.env.example` pero no existe en el repo.
- El remoto debe ser `https://github.com/JoseVargasS/Bucks-Manager-ReactNative-Android.git` (la URL anterior `Bucks-Manager-Android` redirige).
- No copiar `.env` ni `store-listing/` al chat ni commitearlos; `.env` solo por canal privado.
- Registrar el hostname real de la laptop en **Máquinas** al terminar (`hostname` / `$env:COMPUTERNAME`).

# Setup de una máquina nueva (primera vez)

> Para el agente que abre el repo en una máquina nueva (por ejemplo la laptop). Seguir en orden y actualizar **Máquinas** y **Snapshot** en `HANDOFF.md` al terminar. El detalle de lo que no está en git está en `docs/handoff/notes/2026-12-25-recursos-locales-laptop.md`.

1. `git pull --rebase origin main` y `npm run handoff:sync` (baja `HANDOFF.md` y `docs/handoff/` desde la rama `handoff`).
2. Verificar el remoto: debe ser `https://github.com/JoseVargasS/Bucks-Manager-ReactNative-Android.git` (el repo se movió desde `Bucks-Manager-Android`). Si no: `git remote set-url origin <url>`.
3. Node 24 e instalar dependencias exactas: `npm ci`.
4. Instalar el hook de git: `npm run hooks:install`.
5. `.env` no está en git: copiarlo desde la otra máquina por canal privado o pedirlo al usuario. Variables: `GOOGLE_ANDROID_CLIENT_ID`, `GOOGLE_WEB_CLIENT_ID`, `EAS_PROJECT_ID` (ver `.env.example`).
6. Validar: `npm run ci`.
7. Generar la carpeta nativa e instalar: `npx expo prebuild --clean` (crea `android/`, ignorado por git) y luego `npm run android` con un teléfono físico autorizado por ADB. El script espera `JAVA_HOME = C:\Program Files\Android\Android Studio\jbr` y `ANDROID_HOME = %LOCALAPPDATA%\Android\Sdk`. Si ya hay un development build instalado, basta `npx expo start`.
8. Recursos locales opcionales: copiar `.commandcode/taste/taste.md` y `.codebase-memory/` (o reindexar); copiar `store-listing/` solo si se van a regenerar artefactos de Play. Detalle en la nota de recursos locales.
9. Skill local `handoff` (no va en el repo): `git clone https://github.com/JoseVargasS/handoff-skill.git "$env:USERPROFILE\.agents\skills\handoff"` y junctions en las carpetas de skills de los agentes que uses (`~/.commandcode/skills`, `~/.opencode/skills`, `~/.claude/skills`, `~/.codex/skills`, `~/.gemini/skills`). Verificar con `/skills`.
10. Registrar la máquina en `HANDOFF.md` → **Máquinas** usando el hostname real (`hostname` / `$env:COMPUTERNAME`) con un alias legible; actualizar la línea de entorno en **Snapshot** y cerrar los pendientes de la laptop.
11. `npm run handoff:sync`, `npm run handoff:status` y leer `HANDOFF.md` completo (secciones y protocolo) antes de tocar código.

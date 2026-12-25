# HANDOFF — estado compartido

> Actualizado: 2026-12-25 18:11 · Máquina: DESKTOP-F64FV3L · Agente: commandcode · Base: d090ae7
> Leer completo después de `AGENTS.md` y antes de tocar código.
> Se actualiza solo cuando el usuario dice una de las frases del protocolo (al final de este archivo).
> No escribir aquí secretos, tokens, spreadsheet IDs, `.env` ni datos de usuario.

## Snapshot

- Quipu Android (React Native / Expo, sin backend): login Google incremental y base de datos en el Google Sheet privado del usuario (`INCOME AND EXPENSES` + `MONTHLY SUMMARY`).
- Cache JSON local + `SecureStore` dan arranque inmediato; la revalidación con Sheets corre en segundo plano.
- Tags por id estable en `MONTHLY SUMMARY!K1:K2`; preferencias cosméticas en `MONTHLY SUMMARY!L1:L2`.
- Splash con video (`assets/splash.mp4`) sobre el shell ya montado; pager con tres páginas; modales abiertos por refs.
- Tema en tres contexts separados (`ThemeModeContext`, `ColorSchemeContext`, `PaletteContext`); tipografía en `src/theme/typography.ts`; esquemas en `src/theme/accents.json`.
- `main` en `d090ae7` (solo herramientas y reglas del handoff; el estado vive en la rama `handoff`). Trabajo reciente: sistema de motion compartido, esquema `arcilla`, burbuja de tags en la fila, tendencia de balance neto, tema claro por defecto, selector de tags con adjuntos marcados.
- Entorno `DESKTOP-F64FV3L` (`C:\BMA`): Node 24, `npm ci`, `.env` presente, hook instalado (`npm run hooks:install`), teléfono físico por ADB (`npm run android`).
- Entorno laptop: clon recién hecho; seguir `docs/handoff/setup.md` y la nota `docs/handoff/notes/2026-12-25-recursos-locales-laptop.md`. Pendientes concretos en **Pendientes**.
- No viaja por git (local-only): `.env`, `node_modules/`, `android/` (generado), `.commandcode/taste/taste.md`, `.codebase-memory/`, `.codegraph/`, `store-listing/` y la skill local `handoff`. Detalle y cómo transferirlos en la nota de recursos locales.
- Proceso compartido: este archivo y `docs/handoff/` viven en la rama `handoff` (un solo commit que se reescribe con `npm run handoff:save`; `npm run handoff:sync` los baja al working tree) + cinco frases (`actualiza el compartido`, `guarda esto en el compartido`, `guarda esta sesión para continuarla`, `continúa lo del compartido`, `cierra lo del compartido`); protocolo al final. `npm run handoff:status` resume sync, frescura y sesiones en vuelo.

## Máquinas

| Hostname | Alias | Notas |
| --- | --- | --- |
| `DESKTOP-F64FV3L` | pc de casa | Repo en `C:\BMA`; teléfono físico por ADB |
| `<pendiente>` | laptop | Se registra en su primer sync; ver `docs/handoff/setup.md` |

## Cambios recientes

### 2026-10-07 · DESKTOP-F64FV3L · inicial (importado de git log)

- api — se eliminó `removeTagFromAllRows` por no usarse — `src/api/googleWorkspace.ts`, `src/api/tagsOps.ts`, tests
- chore — `.codebase-memory` fuera del repo y de `check-format` — `.gitignore`, `scripts/check-format.mjs`
- ui — ajuste de escalado de fuente y layout de modales — `src/components/modals/*`, `src/components/ui/AppText.tsx`, `src/components/ui/fontConstants.ts`
- ui — polish pass con sistema de motion compartido (`useModalTransition`, `usePieForm`, `usePieSweep`, `chartFade`, `listFade`, `valueFade`, `freshRows`) — `src/components/*`, `src/hooks/*`, `src/utils/freshRows.ts`
- theme — esquema `arcilla` y repaso de colores andinos — `src/theme/accents.json`, `src/theme/colors.ts`, `scripts/audit-contrast.mjs`
- tags — el selector muestra como seleccionados los tags ya adjuntos — `src/components/modals/TagOverlay.tsx`, `src/components/modals/TransactionModal.tsx`
- dashboard — popup de burbuja de tag en la fila de transacción — `src/components/dashboard/DashboardRecentList.tsx`, `src/components/screens/DashboardView.tsx`
- theme — tema claro por defecto en instalaciones nuevas — `src/api/preferencesOps.ts`, `src/hooks/usePreferences.ts`, `src/theme/ThemeContext.tsx`
- summary — tendencia de balance neto en el gráfico Tendencia — `src/components/ui/SavingsLineChart.tsx`, `src/domain/analyticsOps.ts`, `src/hooks/useSummaryState.ts`
- auth — `GoogleSignin.configure()` sin scopes; scopes incrementales con `addScopes()` — `src/api/googleAuth.ts`, `src/hooks/useBootstrap.ts`, `src/hooks/useSession.ts`
- app — actualización del Google project ID para EAS — `app.json`
- Validación: importado del historial; no se corrió `npm run ci` en esta sync inicial.

## Decisiones vigentes

- D-01: Las sesiones a medias viven en ramas `wip/<slug>` (temporales, se borran al cerrar); `main` solo lleva código estable y herramientas del proyecto.
- D-02: Los archivos del handoff (`HANDOFF.md`, `docs/handoff/`) viven en la rama `handoff` con un único commit que se reescribe en cada guardado (`npm run handoff:save`, `--force-with-lease`) y están gitignored en `main`; `npm run handoff:sync` los materializa en el working tree. Motivo: `main` no acumula commits de manejo entre agentes.

Agregar aquí solo decisiones que otro agente podría deshacer o reinterpretar. Lo ya cubierto por `AGENTS.md` o `CONTEXT.md` no se duplica.

## Pendientes

- [P0] [ ] Laptop: setup base — `git pull`, `npm ci`, `npm run hooks:install`; verificar con `npm run ci` — `docs/handoff/setup.md`
- [P0] [ ] Laptop: copiar `.env` desde la PC por canal privado (`GOOGLE_ANDROID_CLIENT_ID`, `GOOGLE_WEB_CLIENT_ID`, `EAS_PROJECT_ID`); nunca commitear ni pegar en el chat — raíz
- [P0] [ ] Laptop: `npx expo prebuild --clean` para generar `android/`, revisar `JAVA_HOME`/`ANDROID_HOME` de `scripts/run-android.ps1` y probar `npm run android` en teléfono físico
- [P1] [ ] Laptop: clonar la skill local `handoff` en `~/.agents/skills/handoff` (repo `JoseVargasS/handoff-skill`) y crear junctions en las carpetas de skills de sus agentes; verificar con `/skills` — `docs/handoff/setup.md`
- [P1] [ ] Laptop: copiar `.commandcode/taste/taste.md` a la misma ruta local (preferencias aprendidas, sin secretos)
- [P2] [ ] Laptop: copiar `.codebase-memory/` o reindexar con `codebase-memory-mcp index --path .`
- [P2] [ ] Laptop: registrar hostname real en **Máquinas** y actualizar **Snapshot** al terminar el setup
- [P3] [ ] Laptop: copiar `store-listing/` por canal privado solo si se van a regenerar artefactos de Play; nunca commitear

Formato: `- [P0/P1/P2] [ ] título — contexto — archivos — cómo verificar`.
Estados: `[ ]` pendiente · `[~]` en curso (máquina + fecha) · `[!]` bloqueado (por qué).
Detalle de recursos locales y comandos: `docs/handoff/notes/2026-12-25-recursos-locales-laptop.md`.

## En vuelo / no tocar

- handoff compartido (diseño + reglas) · DESKTOP-F64FV3L · 2026-12-25 17:39 · sin rama — todo en `main`
  → `docs/handoff/sessions/2026-12-24-handoff-compartido.md`
  Estado: implementado; falta probar el flujo guarda sesión/continúa/cierra desde la laptop

Cada sesión guardada para continuar se lista así:

```markdown
- <título legible> · <máquina> · YYYY-MM-DD HH:MM · rama `wip/<slug>` @ <commit>
  → `docs/handoff/sessions/YYYY-MM-DD-<slug>.md`
  Estado: NN% — <qué falta en una línea>
```

Si la sesión no tiene código a medias (todo commiteado en `main`), omitir la rama y anotar `sin rama — todo en main`.

## Notas y contexto

- Recursos locales que no están en el remoto (setup laptop) · DESKTOP-F64FV3L · 2026-12-25 17:54
  → `docs/handoff/notes/2026-12-25-recursos-locales-laptop.md`
  Resumen: qué copiar o regenerar en la laptop (`.env`, `node_modules`, `android/`, taste, codebase-memory, store-listing, skill local)

Resultados o análisis largos que otro agente debe conocer viven en `docs/handoff/notes/YYYY-MM-DD-<slug>.md` y se enlazan aquí:

```markdown
- <título legible> · <máquina> · YYYY-MM-DD HH:MM
  → `docs/handoff/notes/YYYY-MM-DD-<slug>.md`
  Resumen: <una línea>
```

## Trampas conocidas

- `.env` no se commitea: la laptop necesita `GOOGLE_ANDROID_CLIENT_ID`, `GOOGLE_WEB_CLIENT_ID` y `EAS_PROJECT_ID` copiados aparte.
- Cambios de icono, splash o `app.json` exigen rebuild nativo (`npx expo prebuild --clean` + `npm run android`); `r` en Metro solo recarga JS.
- `npm run ci` debe pasar antes de commitear; el hook de pre-commit corre format + tsc + eslint y el de pre-push corre jest.
- Los tests no cubren UI nativa, gestos, Google Sign-In ni tiempos de animación: eso se valida en teléfono físico.
- `store-listing/`, `.expo/`, `dist/` y `coverage/` están gitignored; no commitear artefactos.
- `MaterialCommunityIcons` se importa del módulo directo, nunca de la raíz del paquete.
- No incluir footer `Co-authored-by` en commits (preferencia del usuario).
- `HANDOFF.md` y `docs/handoff/` están gitignored en `main`: no commitearlos ahí; se guardan en la rama `handoff` con `npm run handoff:save`.

## Protocolo

Estas son las frases canónicas que autorizan tocar este archivo, cambiar de rama o mergear. El agente también debe entender variaciones naturales con la misma intención (por ejemplo "guarda esta sesión para seguirla en la laptop") y preguntar si la intención es ambigua. Los pasos son exactos.

Este archivo y `docs/handoff/` viven en la rama `handoff` (un único commit que se reescribe en cada guardado) y están gitignored en `main`. `npm run handoff:sync` los baja al working tree; `npm run handoff:save -- "<mensaje>"` los guarda en la rama (amend del commit único + `--force-with-lease`). Los archivos del handoff nunca se commitean en `main`.

En todas las entradas, `<máquina>` es el hostname real del equipo: `hostname` en bash o `$env:COMPUTERNAME` en PowerShell. No inventar alias ni configurarlo a mano.

### Al empezar cualquier sesión

1. `git pull --rebase origin main`, `npm run handoff:sync`, `npm run handoff:status` y leer este archivo completo.
2. Comparar `Base:` del encabezado con `git log --oneline <Base>..HEAD`: si HEAD está adelante, esos commits todavía no están reflejados aquí.
3. Si el hostname actual no está en **Máquinas**, agregarlo (hostname, alias, notas) en la próxima actualización.
4. Si el código contradice este archivo, gana el código; anotar la discrepancia para la próxima actualización.

### "actualiza el compartido"

1. `git pull --rebase origin main` y `npm run handoff:sync` (trae lo último de la rama `handoff`).
2. Ver qué pasó desde `Base`: `git log --oneline <Base>..HEAD`, `git diff --stat <Base>..HEAD` y `git status` (incluye WIP sin commitear).
3. Anteponer una entrada en **Cambios recientes** con `### YYYY-MM-DD HH:MM · <máquina> · <agente>`; cada bullet: área — qué cambió — por qué — rutas. Cerrar con una línea `Validación:` (`npm run ci` OK, lint OK, dispositivo pendiente, etc.).
4. Actualizar **Snapshot**, **Decisiones vigentes**, **Pendientes** (cerrar o mover los resueltos), **En vuelo / no tocar** y **Trampas conocidas** según corresponda. Si una sesión de **En vuelo / no tocar** lleva más de 14 días sin actualizarse, preguntar al usuario si se cierra o se archiva.
5. Si **Cambios recientes** supera 15 entradas o 14 días, mover las más antiguas al final de `docs/handoff/archive.md` (append-only, solo se lee bajo demanda).
6. Bumpear el encabezado: `Actualizado: YYYY-MM-DD HH:MM` (hora local del equipo), máquina, agente y `Base:` = `git rev-parse --short HEAD` (de `main`).
7. `npm run handoff:save -- "chore(handoff): sync desde <máquina> YYYY-MM-DD"`. No toca `main`: reescribe el commit único de la rama `handoff` y la pushea.
8. Si el script aborta porque el remoto cambió: `npm run handoff:sync`, integrar las entradas de la otra máquina con las nuevas, re-bumpear el encabezado y volver a guardar.

### "guarda esto en el compartido"

1. Identificar el contenido que el usuario quiere guardar (normalmente su última respuesta o lo que señale).
2. Si es una decisión o acuerdo corto: agregarlo como bullet en **Decisiones vigentes**. Si es una tarea pendiente (ej. "acordarme de..."): agregarla en **Pendientes** con el formato de esa sección.
3. Si es un resultado largo (análisis, plan, propuesta): escribir `docs/handoff/notes/YYYY-MM-DD-<slug>.md` con título, origen (máquina, agente, fecha), contenido limpio y autocontenido, y enlazarlo en **Notas y contexto**.
4. No hay rama, merge ni commit en `main`: es contexto, no trabajo a medias.
5. Bumpear el encabezado y guardar con `npm run handoff:save -- "chore(handoff): nota <slug>"`.

### "guarda esta sesión para continuarla"

1. Elegir un slug legible (`etiquetas-filas`). Si hay código a medias: crear/actualizar la rama `wip/<slug>`, commitear ahí y `git push -u origin wip/<slug>` sin mezclar tareas sin relación. Si no hay código a medias, omitir la rama.
2. Escribir `docs/handoff/sessions/YYYY-MM-DD-<slug>.md` con: título, origen (máquina, agente, fecha, `Base:`), rama, objetivo, estado actual (hecho / a medio / no empezado), decisiones y pedidos del usuario que no están en el código, próximos pasos concretos, cómo verificar y trampas encontradas. Debe entenderse sin contexto previo.
3. Agregar la sesión en **En vuelo / no tocar** con el formato indicado en esa sección.
4. Guardar el handoff con `npm run handoff:save -- "chore(handoff): guarda sesión <slug>"`. El código a medias vive en `wip/<slug>`; `main` no se toca.

### "continúa lo del compartido"

1. `git pull --rebase origin main`, `npm run handoff:sync` y leer **En vuelo / no tocar**.
2. Si hay una sola sesión, usar esa; si hay varias, listar título, máquina, fecha y rama, y preguntar cuál.
3. Leer el brief. Si indica rama `wip/<slug>`: `git fetch origin`, `git checkout wip/<slug>` y verificar que el HEAD coincide con el commit anotado; si no, revisar `git log <commit>..HEAD` antes de seguir. Si indica `sin rama — todo en main`: trabajar sobre `main` actualizado, sin checkout.
4. Trabajar según "Próximos pasos" del brief; si se vuelve a guardar a medias, actualizar el brief y guardar con `handoff:save`.

### "cierra lo del compartido"

1. Correr `npm run ci`; no cerrar con fallos.
2. Con rama: `git fetch origin main`, rebasar `wip/<slug>` sobre `origin/main` (conflictos de código: resolver o avisar al usuario), `git checkout main`, `git pull --rebase`, `git merge --no-ff wip/<slug>` (o fast-forward si sale limpio), `git push`, y borrar la rama local y remota (`git push origin --delete wip/<slug>`).
3. `npm run handoff:sync`; borrar el brief y quitarlo de **En vuelo / no tocar**.
4. Anotar el cierre en **Cambios recientes** con lo que quedó hecho y validado, bumpear el encabezado y guardar con `npm run handoff:save -- "chore(handoff): cierre <slug>"`.

Si el brief indica `sin rama — todo en main`, omitir los pasos de rebase, merge y borrado de rama: solo validar, `handoff:sync`, borrar el brief, anotar el cierre en **Cambios recientes** y guardar con `handoff:save`.

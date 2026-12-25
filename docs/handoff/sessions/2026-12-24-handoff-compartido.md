# Handoff compartido — diseño e implementación

> Origen: DESKTOP-F64FV3L · commandcode · 2026-12-24 · Base: 6c26656
> Rama: ninguna — todo commiteado en `main`
> Archivos: `HANDOFF.md`, `AGENTS.md`, `docs/handoff/sessions/2026-12-24-handoff-compartido.md`

## Objetivo

Que agentes en distintas máquinas compartan estado del repo sin LAN ni servidores: un archivo `HANDOFF.md` en `main` que todo agente lee al empezar, con reglas de disparo en `AGENTS.md` y sync por git (`git pull` / `git push`).

## Estado actual

- Hecho: `HANDOFF.md` con Snapshot, Máquinas, Cambios recientes, Decisiones vigentes, Pendientes, En vuelo, Notas y contexto, Trampas y Protocolo.
- Hecho: `AGENTS.md` exige leer `HANDOFF.md` después de `AGENTS.md` y lista las cinco frases disparadoras; `CLAUDE.md` y `GEMINI.md` apuntan a ambos.
- Hecho: protocolo completo para `actualiza el compartido`, `guarda esto en el compartido`, `guarda esta sesión para continuarla`, `continúa lo del compartido` y `cierra lo del compartido`.
- Hecho: `npm run handoff:status` resume frescura, máquina y sesiones en vuelo; `docs/handoff/setup.md` es el checklist de la laptop; entradas con hora y regla de sesiones en vuelo >14 días; "guarda esto" también manda tareas a Pendientes.
- Falta: probar el flujo real desde la laptop (pull → leer handoff → guarda sesión/continúa/cierra con una rama `wip/...` de verdad).

## Decisiones tomadas en la sesión

- El handoff vive en `main`, no en una rama aparte: cualquier agente lo lee al primer `pull` sin comandos extra (D-01 en `HANDOFF.md`).
- Las sesiones a medias viven en ramas `wip/<slug>`; `main` solo lleva docs.
- Sin IDs tipo `S-01`: las frases usan "lo del compartido"; si hay varias sesiones en vuelo, el agente pregunta cuál.
- "guarda esta sesión para continuarla" (trabajo a medias que se continúa) y "guarda esto en el compartido" (contexto/resultado sin rama) son mecanismos separados.
- Las frases canónicas aceptan variaciones naturales con la misma intención; si la intención es ambigua, el agente pregunta.
- Sesión sin código a medias → se omite la rama y se anota `sin rama — todo en main`.
- El agente nunca cambia de rama, mergea ni actualiza el handoff sin una de las cinco frases (respeta la regla de no commitear sin permiso).
- `docs/handoff/archive.md` se crea solo cuando Cambios recientes pase de 15 entradas o 14 días (append-only).

## Próximos pasos concretos

1. En la laptop: `git pull` y seguir `docs/handoff/setup.md`; registrar la máquina en **Máquinas**.
2. Probar el ciclo completo con una tarea real: guardar la sesión aquí o allá, continuar en la otra máquina y cerrar.
3. Opcional: evaluar si `docs/handoff/notes/` necesita `.gitkeep` cuando se cree la primera nota.

## Cómo verificar

- `npm run ci` (format, lint, jest).
- `git log --oneline 6c26656..HEAD` para ver qué se agregó después de esta base.

## Trampas encontradas

- Remoto: GitHub avisó que el repo se movió a `https://github.com/JoseVargasS/Bucks-Manager-ReactNative-Android.git`; el push funciona por redirección, pero en la laptop conviene usar la URL nueva.
- Una sesión abierta antes de estas reglas no conoce el handoff: pedirle primero "lee `AGENTS.md` y `HANDOFF.md`".
- `npm run ci` corre `scripts/check-format.mjs`, que también revisa `.md` (sin espacios finales y con newline final).
- No incluir footer `Co-authored-by` en commits (preferencia del usuario).

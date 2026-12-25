import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { hostname } from "node:os";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const handoffPath = resolve(root, "HANDOFF.md");
const markerPath = resolve(root, ".git/handoff-sync");

function git(args) {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  } catch {
    return "";
  }
}

function section(text, title) {
  const marker = `## ${title}`;
  const start = text.indexOf(marker);
  if (start === -1) return "";
  const rest = text.slice(start + marker.length);
  const end = rest.indexOf("\n## ");
  return end === -1 ? rest : rest.slice(0, end);
}

function linkedPaths(block) {
  const withoutFences = block.replace(/```[\s\S]*?```/g, "");
  return [...withoutFences.matchAll(/→ `([^`]+)`/g)].map((match) => match[1]);
}

const machine = hostname();
const head = git(["rev-parse", "--short", "HEAD"]);

console.log(`Máquina actual: ${machine}`);

const marker = existsSync(markerPath) ? readFileSync(markerPath, "utf8").trim() : "";
const remote = git(["rev-parse", "--verify", "origin/handoff"]);
if (!marker) {
  console.log("Sync: sin registro local; corre npm run handoff:sync.");
} else if (remote && remote !== marker) {
  console.log(`Sync: desactualizado (local ${marker.slice(0, 7)} vs origin/handoff ${remote.slice(0, 7)}); corre npm run handoff:sync.`);
} else {
  console.log(`Sync: al día (handoff @ ${marker.slice(0, 7)}).`);
}

if (!existsSync(handoffPath)) {
  console.log("HANDOFF.md: falta en el working tree; corre npm run handoff:sync.");
  process.exit(0);
}

const handoff = readFileSync(handoffPath, "utf8");
const header = handoff.match(/^> Actualizado: (.+?) · Máquina: (.+?) · Agente: (.+?) · Base: (\S+)$/m);

if (!header) {
  console.log("HANDOFF.md: encabezado no reconocido (se esperaba '> Actualizado: ... · Máquina: ... · Agente: ... · Base: ...').");
  process.exit(0);
}

const [, updated, handoffMachine, agent, base] = header;
console.log(`HANDOFF.md: actualizado ${updated} por ${agent} en ${handoffMachine}`);
console.log(`Base: ${base} · HEAD: ${head}`);

const commits = git(["log", "--oneline", `${base}..HEAD`]);
if (commits) {
  const lines = commits.split("\n");
  console.log(`Estado: desactualizado — ${lines.length} commit(s) desde Base:`);
  for (const line of lines) console.log(`  ${line}`);
} else {
  console.log("Estado: al día con Base.");
}

const machines = section(handoff, "Máquinas");
if (machines && !machines.includes(machine)) {
  console.log(`Aviso: ${machine} no está en la tabla de Máquinas de HANDOFF.md.`);
}

const sessions = linkedPaths(section(handoff, "En vuelo / no tocar"));
console.log(`Sesiones en vuelo: ${sessions.length}`);
for (const path of sessions) {
  console.log(`  ${path} — ${existsSync(resolve(root, path)) ? "ok" : "FALTA"}`);
}

const notes = linkedPaths(section(handoff, "Notas y contexto"));
console.log(`Notas y contexto: ${notes.length}`);
for (const path of notes) {
  console.log(`  ${path} — ${existsSync(resolve(root, path)) ? "ok" : "FALTA"}`);
}

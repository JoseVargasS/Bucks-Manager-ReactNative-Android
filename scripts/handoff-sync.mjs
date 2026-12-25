import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

function git(args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

let source = "";
try {
  git(["fetch", "origin", "handoff"]);
  source = git(["rev-parse", "--verify", "origin/handoff"]);
} catch {
  try {
    source = git(["rev-parse", "--verify", "handoff"]);
  } catch {
    console.error("No encontré la rama handoff (ni origin/handoff ni local).");
    process.exit(1);
  }
}

const files = git(["ls-tree", "-r", "--name-only", source]).split("\n").filter(Boolean);
const wanted = new Set(files);

for (const file of files) {
  const content = execFileSync("git", ["show", `${source}:${file}`], { cwd: root, encoding: "utf8" });
  const target = resolve(root, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(relative(root, full).replaceAll("\\", "/"));
  }
  return out;
}

for (const file of walk(resolve(root, "docs/handoff"))) {
  if (!wanted.has(file)) rmSync(resolve(root, file), { force: true });
}

writeFileSync(resolve(root, ".git/handoff-sync"), `${source}\n`);
console.log(`Handoff sincronizado desde ${source.slice(0, 7)} (${files.length} archivos).`);

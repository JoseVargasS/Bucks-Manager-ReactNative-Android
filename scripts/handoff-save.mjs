import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const noPush = args.includes("--no-push");
const message = args.filter((arg) => arg !== "--no-push").join(" ").trim() || "chore(handoff): update";
const root = resolve(import.meta.dirname, "..");

function git(gitArgs, options = {}) {
  return execFileSync("git", gitArgs, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  }).trim();
}

let remoteHash = "";
try {
  git(["fetch", "origin", "handoff"]);
  remoteHash = git(["rev-parse", "--verify", "origin/handoff"]);
} catch {
  remoteHash = "";
}

const markerPath = resolve(root, ".git/handoff-sync");
const marker = existsSync(markerPath) ? readFileSync(markerPath, "utf8").trim() : "";

if (remoteHash && marker !== remoteHash) {
  console.error("El handoff remoto cambió desde la última sync. Corre npm run handoff:sync, integra los cambios y reintenta.");
  process.exit(1);
}

if (!existsSync(resolve(root, "HANDOFF.md"))) {
  console.error("Falta HANDOFF.md local. Corre npm run handoff:sync primero.");
  process.exit(1);
}

const tempDir = mkdtempSync(join(tmpdir(), "handoff-index-"));
const indexFile = join(tempDir, "index");
const env = { ...process.env, GIT_INDEX_FILE: indexFile };

try {
  git(["read-tree", "--empty"], { env });
  git(["add", "-f", "-A", "--", "HANDOFF.md", "docs/handoff"], { env });
  const tree = git(["write-tree"], { env });
  const commit = git(["commit-tree", tree, "-m", message]);
  git(["update-ref", "refs/heads/handoff", commit]);
  if (!noPush) {
    const pushArgs = remoteHash
      ? [`--force-with-lease=refs/heads/handoff:${remoteHash}`, "origin", "refs/heads/handoff:refs/heads/handoff"]
      : ["origin", "refs/heads/handoff:refs/heads/handoff"];
    git(["push", ...pushArgs], { stdio: ["ignore", "pipe", "inherit"] });
  }
  writeFileSync(markerPath, `${commit}\n`);
  console.log(`Handoff guardado en rama handoff @ ${commit.slice(0, 7)}${noPush ? " (sin push)" : " y pusheado"}.`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

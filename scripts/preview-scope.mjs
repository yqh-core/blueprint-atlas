import { appendFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RUNTIME_PATHS = [
  /^index\.html$/,
  /^styles\.css$/,
  /^worker\.js$/,
  /^wrangler\.jsonc$/,
  /^registry\.json$/,
  /^package(?:-lock)?\.json$/,
  /^src\//,
  /^blueprints\//,
  /^assets\//,
  /^public\//,
  /^functions\//,
  // These helpers define the Preview gate itself; changes must exercise that gate.
  /^scripts\/(?:build|generate-blueprint-pages|generate-comparison-page|generate-registry|serve|preview-scope|resolve-cloudflare-preview)\.mjs$/
];

export function requiresRemotePreview(files) {
  return (files || []).some(file => RUNTIME_PATHS.some(pattern => pattern.test(String(file))));
}

export function changedFilesBetween(baseSha, headSha, exec = execFileSync) {
  if (!/^[a-f0-9]{40}$/i.test(baseSha || "") || !/^[a-f0-9]{40}$/i.test(headSha || "")) {
    throw new Error("Preview scope requires exact 40-character base and head SHAs.");
  }
  return exec("git", ["diff", "--name-only", baseSha, headSha], { encoding: "utf8" })
    .split(/\r?\n/).map(file => file.trim()).filter(Boolean);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  try {
    const [baseSha, headSha] = process.argv.slice(2);
    const files = changedFilesBetween(baseSha, headSha);
    const required = requiresRemotePreview(files);
    console.log(required
      ? "Runtime/build inputs changed; exact-SHA remote Preview acceptance is required."
      : "No deployed runtime/build inputs changed; remote Preview acceptance is not applicable to this PR.");
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "required=" + String(required) + "\n");
    else console.log("REQUIRES_REMOTE_PREVIEW=" + String(required));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

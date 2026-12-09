import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const target = join(
  process.cwd(),
  "node_modules/@opennextjs/cloudflare/dist/cli/build/patches/plugins/load-manifest.js",
);

if (!existsSync(target)) {
  console.warn("[patch-opennext] load-manifest.js not found; skipping");
  process.exit(0);
}

const source = readFileSync(target, "utf8");
const from =
  "**/{*-manifest,required-server-files,prefetch-hints}.json";
const to =
  "**/{*-manifest,required-server-files,prefetch-hints,preview-props}.json";

if (source.includes(to)) {
  console.log("[patch-opennext] preview-props already included");
  process.exit(0);
}

if (!source.includes(from)) {
  console.warn("[patch-opennext] expected glob pattern not found; skipping");
  process.exit(0);
}

writeFileSync(target, source.replace(from, to));
console.log("[patch-opennext] added preview-props.json to loadManifest glob");

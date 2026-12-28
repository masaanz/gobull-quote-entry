// GoBull quote entry: publish the POST.json manifest to the output folder.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(entryDir, "POST.json");
if (!existsSync(manifestPath)) {
  throw new Error(`POST.json missing beside main.ts: ${manifestPath}`);
}
const outputDir = resolve(process.argv[2] ?? process.env.OUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
copyFileSync(manifestPath, join(outputDir, "POST.json"));
const written = join(outputDir, "POST.json");
console.log(`POST.json written to ${written}`);

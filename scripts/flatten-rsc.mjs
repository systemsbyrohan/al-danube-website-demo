// Next.js builds on Windows write the page prefetch files into nested folders
// (__next.x/y.txt) while the browser asks for dotted names (__next.x.y.txt).
// Without this step every link falls back to a full page load. No-op elsewhere.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..", "out");
let moved = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      walk(path);
      continue;
    }
    for (const file of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const full = join(file.parentPath, file.name);
      renameSync(full, join(dir, [entry.name, ...relative(path, full).split(sep)].join(".")));
      moved++;
    }
    rmSync(path, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
  }
}

walk(root);
console.log(`Flattened ${moved} prefetch files`);

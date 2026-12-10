// Serves the built site in out/ on this computer only. Used for previews and tunnels.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const isFile = (path) => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};

createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  let file = join(root, pathname);
  const inside = file === root || file.startsWith(root + sep);
  const hidden = pathname.split("/").some((part) => part.startsWith("."));

  if (inside && !hidden && !isFile(file) && isFile(join(file, "index.html"))) {
    if (!pathname.endsWith("/")) {
      // Collapse leading slashes so the redirect can never point at another host.
      res.writeHead(308, { Location: `${encodeURI(pathname.replace(/^[/\\]+/, "/"))}/` }).end();
      return;
    }
    file = join(file, "index.html");
  }

  let status = 200;
  if (!inside || hidden || !isFile(file)) {
    status = 404;
    file = join(root, "404.html");
  }

  res.writeHead(status, {
    "Content-Type": types[extname(file)] ?? "application/octet-stream",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
  });
  createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`Serving out/ on http://127.0.0.1:${port}`));

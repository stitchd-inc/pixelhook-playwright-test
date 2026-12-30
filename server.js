// Serves the files in public/. No framework and no build step.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.join(import.meta.dirname, "public");
const port = Number(process.env.PORT ?? 3000);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };

createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const name = pathname === "/" ? "index.html" : path.extname(pathname) ? pathname : `${pathname}.html`;
  const file = path.join(root, name);
  if (!file.startsWith(root + path.sep) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    return;
  }
  res.writeHead(200, { "Content-Type": `${types[path.extname(file)] ?? "application/octet-stream"}; charset=utf-8` });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}`));

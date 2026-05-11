import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const PORT = 8000;
const HOST = "127.0.0.1";
const ROOT = process.cwd();

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${HOST}:${PORT}`);
  const pathName = decodeURIComponent(requestUrl.pathname);
  const relativePath = pathName === "/" ? "index.html" : pathName.replace(/^[/\\]+/, "");
  const cleanPath = normalize(relativePath).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(ROOT, cleanPath);

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": contentTypes[extname(filePath)] || "application/octet-stream",
  });
  createReadStream(filePath).pipe(response);
}).listen(PORT, HOST, () => {
  console.log(`Color Scheme Generator running at http://${HOST}:${PORT}`);
});

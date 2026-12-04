const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const raiz = path.resolve(__dirname, "..");
const puerto = Number(process.env.ATEMPO_PORT) || 5517;
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

http.createServer((solicitud, respuesta) => {
  let ruta;
  try {
    ruta = decodeURIComponent(new URL(solicitud.url, "http://localhost").pathname);
  } catch {
    respuesta.writeHead(400).end();
    return;
  }
  if (ruta.split("/").some((parte) => parte.startsWith("."))) {
    respuesta.writeHead(403).end();
    return;
  }
  const archivo = path.resolve(raiz, `.${ruta === "/" ? "/index.html" : ruta}`);
  if (!archivo.startsWith(`${raiz}${path.sep}`) || !tipos[path.extname(archivo).toLowerCase()]) {
    respuesta.writeHead(403).end();
    return;
  }
  fs.stat(archivo, (error, estado) => {
    if (error || !estado.isFile()) {
      respuesta.writeHead(404).end();
      return;
    }
    respuesta.writeHead(200, { "Content-Type": tipos[path.extname(archivo).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(archivo).pipe(respuesta);
  });
}).listen(puerto, "0.0.0.0", () => {
  console.log(`Atempo local: http://localhost:${puerto}`);
});

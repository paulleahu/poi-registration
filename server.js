/* Minimal zero-dependency static server for the P.O.I registration page.
   Serves index.html on Railway's $PORT. */
const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 3000;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp",
};

http.createServer((req, res) => {
  let url = decodeURIComponent((req.url || "/").split("?")[0]);
  if (url === "/") url = "/index.html";
  // prevent path traversal; only serve files inside this folder
  const safe = path.normalize(url).replace(/^(\.\.[/\\])+/, "");
  const file = path.join(__dirname, safe);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(302, { Location: "/" }); res.end(); return; }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(port, () => console.log("P.O.I registration live on :" + port));

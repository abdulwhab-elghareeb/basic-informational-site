import http from "node:http";
import fs from "fs";

const routes = new Set(["/about", "/", "/contact-me"]);
function routeTo(path, response) {
  let pathToHTML;
  routes.has(path)
    ? (pathToHTML = `${path == "/" ? "index" : path.slice(1)}.html`)
    : (pathToHTML = "404.html");

  fs.readFile(pathToHTML, (err, html) => {
    if (err) throw new Error(err);
    response.writeHead(200, { "content-type": "text/html" });
    response.end(html);
  });
}

const server = http.createServer((req, res) => routeTo(req.url, res));
server.listen(8080);

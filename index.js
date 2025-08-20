const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  let path = "";
  if (req.url === "/") path = "./index.html";
  else if (req.url === "/about") path = "./about.html";
  else if (req.url === "/contact") path = "./contact-me.html";
  else {
    res.writeHead(404, {
      "Content-Type": "text/plain",
    });
    res.end("Page not found");
    return;
  }

  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading index.html:", err);
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/html",
    });
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});

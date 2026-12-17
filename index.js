const path = require("path");
const express = require("express");
const app = express();

function routeTo(filePath, res) {
  const pathToFile = path.join(__dirname, filePath);
  res.sendFile(pathToFile);
}

app.get("/", (req, res) => {
  routeTo("/index.html", res);
});

app.get("/contact-me", (req, res) => {
  routeTo("/contact-me.html", res);
});

app.get("/about", (req, res) => {
  routeTo("/about.html", res);
});

app.use((req, res) => {
  routeTo("/404.html", res);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) throw err;
});

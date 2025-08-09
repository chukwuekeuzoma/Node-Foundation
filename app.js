const http = require("http");
const createServer = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("this is the home page");
    return;
  }

  if (req.url === "/about") {
    res.end("this is the about page");
    return;
  }

  res.end(`
    <h1>Opps !</h1>
    <p>We can't find the page you are looking for</p>
    <a href="/">back home</a>
  `);
});

createServer.listen(5000, () => {
  console.log("Server is listening on port 5000");
});

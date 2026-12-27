/**
 * Local runner for the Vercel functions in /api (development only).
 *
 * `react-scripts start` serves only the React pages, so /api/* does not work
 * on it. This script imitates Vercel: a request to /api/<name> runs the file
 * api/<name>.js, with the URL's query string available as req.query.
 *
 * Usage:  npm run dev:api      → http://localhost:3456/api/resume
 * Port:   DEV_API_PORT=4000 npm run dev:api
 *
 * Only names made of letters, digits, "-" and "_" are accepted, so a request
 * cannot reach files outside api/. Unknown names get 404; a function that
 * throws gets 500. Code changes in api/ are picked up on the next request.
 */
const http = require("http");
const path = require("path");
const fs = require("fs");

const API_DIR = path.join(__dirname, "..", "api");
const PORT = Number(process.env.DEV_API_PORT) || 3456;

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const match = url.pathname.match(/^\/api\/([A-Za-z0-9_-]+)\/?$/);
    const file = match && path.join(API_DIR, `${match[1]}.js`);

    if (!file || !fs.existsSync(file)) {
      res.statusCode = 404;
      res.end(`No function for ${url.pathname}`);
      return;
    }

    try {
      delete require.cache[require.resolve(file)]; // pick up edits without restart
      const handler = require(file);
      req.query = Object.fromEntries(url.searchParams);
      await handler(req, res);
    } catch (error) {
      console.error(`dev-api: ${url.pathname} failed:`, error);
      if (!res.headersSent) res.statusCode = 500;
      res.end("Function error (see terminal)");
    }
    console.log(
      `${req.method} ${url.pathname}${url.search} -> ${res.statusCode}`
    );
  })
  .listen(PORT, "127.0.0.1", () =>
    console.log(`dev-api: http://localhost:${PORT}/api/resume`)
  );

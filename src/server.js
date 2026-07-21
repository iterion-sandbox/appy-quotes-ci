import http from "node:http";
import { randomQuote } from "./quotes.js";
import { renderPage } from "./page.js";

const PORT = Number(process.env.PORT) || 8080;
const HOST = "0.0.0.0";

function send(res, status, body, contentType) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

export function handler(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method Not Allowed\n", "text/plain; charset=utf-8");
  }

  if (pathname === "/healthz") {
    return send(res, 200, "OK\n", "text/plain; charset=utf-8");
  }

  if (pathname === "/api/quote") {
    return send(res, 200, JSON.stringify(randomQuote()), "application/json; charset=utf-8");
  }

  if (pathname === "/") {
    return send(res, 200, renderPage(randomQuote()), "text/html; charset=utf-8");
  }

  return send(res, 404, "Not Found\n", "text/plain; charset=utf-8");
}

export function createServer() {
  return http.createServer(handler);
}

// Start the server only when run directly, not when imported by tests.
if (import.meta.url === `file://${process.argv[1]}`) {
  const server = createServer();
  server.listen(PORT, HOST, () => {
    console.log(`quote-service listening on http://${HOST}:${PORT}`);
  });

  const shutdown = (signal) => {
    console.log(`received ${signal}, shutting down`);
    server.close(() => process.exit(0));
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

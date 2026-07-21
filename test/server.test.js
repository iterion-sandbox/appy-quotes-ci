import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../src/server.js";
import { quotes } from "../src/quotes.js";

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  base = `http://127.0.0.1:${port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test("GET /healthz returns 200 OK", async () => {
  const res = await fetch(`${base}/healthz`);
  assert.equal(res.status, 200);
  assert.equal((await res.text()).trim(), "OK");
});

test("GET /api/quote returns JSON {quote, author} from the collection", async () => {
  const res = await fetch(`${base}/api/quote`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /application\/json/);
  const data = await res.json();
  assert.ok(typeof data.quote === "string" && data.quote.length > 0);
  assert.ok(typeof data.author === "string" && data.author.length > 0);
  assert.ok(
    quotes.some((q) => q.quote === data.quote && q.author === data.author),
    "returned quote must come from the built-in collection",
  );
});

test("GET / serves an HTML page with a quote and the New quote button", async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  const body = await res.text();
  assert.match(body, /<!doctype html>/i);
  assert.match(body, /New quote/);
  assert.match(body, /\/api\/quote/);
});

test("unknown path returns 404", async () => {
  const res = await fetch(`${base}/nope`);
  assert.equal(res.status, 404);
});

test("non-GET method returns 405", async () => {
  const res = await fetch(`${base}/api/quote`, { method: "POST" });
  assert.equal(res.status, 405);
});

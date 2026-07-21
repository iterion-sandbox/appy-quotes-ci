# 1. Zero-dependency Node.js stack

Date: 2026-07-21

## Status

Accepted

## Context

The brief asks for a tiny, minimal, production-shaped random-quote service:
a single small service with no database, no auth, and no external API calls.
The runtime toolbox available is Node.js 20+ and Python 3; Go and Docker are
not installed locally (the image is built in CI).

## Decision

Implement the service in Node.js using only the standard library (`node:http`,
`node:test`), with **zero runtime dependencies**. Serve the single page as a
server-rendered HTML string; enhance it with a small inline `fetch` script for
the "New quote" button.

## Consequences

- **Trade-off:** no framework conveniences (routing, middleware). For three
  routes this is a feature — the whole service is one readable file and there is
  no dependency tree to audit, patch, or lock. `npm ci` is unnecessary; the
  Docker build copies source and runs it.
- Tests use the built-in `node:test` runner, so `npm test` needs no install.
- The image can be a plain `node:20-alpine` with no `npm install` layer, keeping
  it small and the build fast.
- If the service later needs many routes or content negotiation, a framework
  (or at least a router module) should be revisited.

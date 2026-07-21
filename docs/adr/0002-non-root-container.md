# 2. Non-root container on a high port

Date: 2026-07-21

## Status

Accepted

## Context

The brief requires a Dockerfile that runs as a non-root user with a numeric
`USER 1000` and exposes the app port. The intended deploy target is a hardened
Kubernetes cluster that enforces `runAsNonRoot` and forbids binding privileged
ports (<1024) as a non-root user.

## Decision

Run the container as numeric `USER 1000` and listen on `PORT` (default `8080`),
binding `0.0.0.0`. The Dockerfile installs no dependencies — it copies
`package.json` and `src/` and runs `node src/server.js`.

## Consequences

- **Trade-off:** a numeric UID has no matching entry in `/etc/passwd`, so tools
  that expect a named user or a writable `$HOME` may complain. The service needs
  neither (it writes nothing to disk), so this is safe and matches the cluster's
  `runAsUser: 1000` security context exactly.
- Port 8080 is unprivileged, so the non-root process can bind it directly.
- `PORT` is read from the environment, so the same image works locally and in
  the cluster without rebuilds.

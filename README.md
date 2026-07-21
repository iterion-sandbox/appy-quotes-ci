# quote-service

A tiny public random-quote web service. One page at `/` shows a random quote
from a small built-in collection, with a **New quote** button that fetches
another without a full page reload. No database, no auth, no external API calls.

## Endpoints

| Method & path    | Description                                              |
| ---------------- | ------------------------------------------------------- |
| `GET /`          | HTML page with a random quote and a **New quote** button |
| `GET /api/quote` | JSON `{ "quote": "...", "author": "..." }`               |
| `GET /healthz`   | `200 OK` liveness probe                                  |

## Run locally

Requires Node.js >= 20 (no dependencies to install).

```sh
npm start                 # listens on http://0.0.0.0:8080
PORT=3000 npm start       # override the port
```

Then open <http://localhost:8080>, or:

```sh
curl localhost:8080/healthz     # -> OK
curl localhost:8080/api/quote   # -> {"quote":"...","author":"..."}
```

## Test

```sh
npm test
```

## Configuration

| Variable | Default | Description                             |
| -------- | ------- | --------------------------------------- |
| `PORT`   | `8080`  | TCP port to listen on (binds `0.0.0.0`) |

## Container

The image runs as a non-root user (`USER 1000`) and exposes port `8080`.

```sh
docker build -t quote-service .
docker run --rm -p 8080:8080 quote-service
```

CI builds and pushes the image to this repository's container registry on every
push to the default branch, tagged with the commit SHA.

# Minimal production image for the zero-dependency quote-service.
FROM node:20-alpine

ENV NODE_ENV=production \
    PORT=8080

WORKDIR /app

# Only the manifest and source are needed — there are no dependencies to install.
COPY package.json ./
COPY src ./src

# Run as a non-root numeric user (required by hardened clusters).
USER 1000

EXPOSE 8080

CMD ["node", "src/server.js"]

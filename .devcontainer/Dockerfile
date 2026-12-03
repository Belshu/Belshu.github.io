FROM node:24-bookworm-slim AS node

FROM ruby:3.4-bookworm

# Incorporar Node.js y npm
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules

RUN ln -sf /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -sf /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

# Directorio de trabajo
WORKDIR /app

# Puertos de Jekyll y LiveReload
EXPOSE 4000 35729
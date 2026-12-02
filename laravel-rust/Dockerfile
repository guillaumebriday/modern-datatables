# syntax = docker/dockerfile:1

# Production image, built and deployed by Kamal (`bin/kamal deploy`). To build and run by hand:
# docker build -t laravel-rust .
# docker run -d -p 8000:8000 -e APP_KEY=<value from `laravel key:generate --show`> -e APP_URL=http://localhost:8000 laravel-rust

ARG RUST_VERSION=1.100
ARG NODE_VERSION=26.14.0

# Frontend assets
FROM docker.io/library/node:${NODE_VERSION}-slim AS assets

WORKDIR /app

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn/releases .yarn/releases
RUN npm install -g corepack && corepack enable && yarn install --immutable

COPY vite.config.ts tsconfig.json ./
COPY resources resources
COPY public public
RUN yarn build

# Release binary
FROM docker.io/library/rust:${RUST_VERSION}-slim AS build

WORKDIR /app

# Keep build artifacts inside the cache-mounted target/ instead of .cargo/config.toml's shared build-dir...
ENV CARGO_BUILD_BUILD_DIR=/app/target

COPY . .
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/app/target \
    cargo build --release --locked && \
    cp target/release/laravel-rust /usr/local/bin/laravel-rust

# Final image
FROM docker.io/library/debian:trixie-slim

WORKDIR /app

RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y ca-certificates curl sqlite3 && \
    rm -rf /var/lib/apt/lists /var/cache/apt/archives

ENV APP_ENV="production" \
    APP_DEBUG="false" \
    SERVER_HOST="0.0.0.0" \
    SERVER_PORT="8000" \
    LOG_CHANNEL="stderr"

COPY --from=build /usr/local/bin/laravel-rust ./laravel-rust
COPY --from=assets /app/public public
COPY resources/views resources/views
COPY bin/docker-entrypoint bin/docker-entrypoint

RUN groupadd --system --gid 1000 app && \
    useradd app --uid 1000 --gid 1000 --create-home --shell /bin/bash && \
    mkdir -p storage/app storage/logs && \
    chown -R app:app storage
USER 1000:1000

# Entrypoint runs the migrations before the server starts.
ENTRYPOINT ["/app/bin/docker-entrypoint"]

EXPOSE 8000
CMD ["./laravel-rust"]

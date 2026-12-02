# Modern Datatables — Laravel for Rust

The same todos datatable as `rails-hotwire` and `rails-vuejs`, built with [Laravel for Rust](https://laravel.com/rust) and [Inertia](https://inertiajs.com/) (React + TypeScript + Tailwind).

## Requirements

- Rust 1.99+ (`rustup update`)
- Node.js LTS and Yarn 4 (the Yarn version is pinned in `package.json` / `.yarn/releases`)
- The Laravel CLI: `curl -fsSL https://laravel.com/install.sh | sh`

## Setup

```shell
cp .env.example .env
laravel key:generate
yarn install
laravel migrate --seed
```

The SQLite database lives in `storage/app/database.sqlite`.

## Run

```shell
laravel dev
```

This starts the app server, a queue worker and Vite. Open http://127.0.0.1:8000.

To reset the demo data: `laravel migrate:fresh --seed`.

## Tests & checks

```shell
cargo test
cargo clippy --all-targets
yarn types:check
yarn check
```

## Deploy

The app deploys with [Kamal](https://kamal-deploy.org) to `https://laravel-rust.guillaumebriday.fr` (see `config/deploy.yml`). Add these to `.env`:

```ini
KAMAL_REGISTRY_PASSWORD=...
# Production key, separate from the local APP_KEY: `laravel key:generate --show`
KAMAL_APP_KEY=base64:...
```

```shell
bundle install
bin/kamal setup    # first deploy
bin/kamal deploy
bin/kamal seed     # load the demo data (adds rows each time it runs)
```

Migrations run when the container boots. The SQLite database lives in the `laravel_rust_storage` volume.

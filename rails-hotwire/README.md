# Rails with Hotwire

This project is designed to use Rails in his all glory, [as a monolith](https://m.signalvnoise.com/the-majestic-monolith/) with [Hotwire](https://hotwired.dev/) aka the NEW MAGIC.

## Datatable filters

The todo table combines free-text search, a single priority select, a multi-select category filter, completion tabs, sorting, and pagination. Filters use GET parameters, so filtered views are bookmarkable and retain their state while navigating the table.

Controls are server-rendered with a reusable ViewComponent and submitted through the existing Stimulus Auto Submit controller. Turbo updates only the table frame; no additional JavaScript dependency is required.

## Getting started

### Install

Development environment requirements:
- [Ruby](https://www.ruby-lang.org/en/)
- [Node](https://nodejs.org/en/)

```bash
$ git clone git@github.com:guillaumebriday/modern-datatables.git && cd modern-datatables/rails-hotwire
$ bundle
$ bundle exec rails db:migrate
$ bundle exec rails s
```

```bash
$ yarn
$ yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

# SQL Playground

**Run SQL in your browser. No server, no setup.**

An in-browser SQL environment powered by SQLite compiled to WebAssembly. Write schemas, run queries, explore sample datasets — all without leaving your browser. Share your work with a single URL.

<p align="center">
  <img src=".github/demo.svg" alt="SQL Playground demo" />
</p>

## Features

- **Zero backend** — SQLite runs entirely in WebAssembly via [sql.js](https://sql.js.org/)
- **Split-pane editor** — Schema on top, query below, results on the right
- **Sample datasets** — Three ready-to-explore databases with seed data and example queries
- **Share links** — Schema + query encoded in the URL hash; shareable without any server
- **Export CSV** — Download query results with one click
- **Query history** — Last 10 queries saved in localStorage, navigate with `Ctrl+↑↓`
- **Format SQL** — Uppercase keyword normalization with the Format button
- **Line numbers** — Both editors display line numbers via a CSS sibling trick

## Sample Datasets

| Dataset | Tables | Description |
|---------|--------|-------------|
| **E-Commerce** | customers, products, orders, order_items | 10 customers, 12 products, 12 orders with line items |
| **Blog** | users, posts, tags, post_tags, comments | 5 authors, 8 posts, 7 tags, 10 comments |
| **HR Database** | employees, departments, salaries, performance_reviews | 15 employees across 5 departments |

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘+Enter` / `Ctrl+Enter` | Run query |
| `Ctrl+↑` | Navigate to previous query in history |
| `Ctrl+↓` | Navigate to next query in history |
| `Tab` | Insert 2-space indent in editors |

## Share Feature

Click **Share** in the top bar to encode your current schema + query into the URL hash as base64 JSON. The URL is copied to your clipboard — anyone opening it will see the same schema, query, and can run it immediately.

```
https://mariotavarez.github.io/sql-playground/#eyJzY2hlbWEiOi4uLn0=
```

## Tech Stack

- **React 19** + **TypeScript 5.7** (strict)
- **Vite 6** for bundling
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **sql.js 1.10.3** — SQLite compiled to WASM
- **lucide-react** for icons
- No code editor library — styled `<textarea>` with `JetBrains Mono`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # Production build
npm run preview # Preview production build
```

## Project Structure

```
src/
  App.tsx                    # Split-pane layout, state management
  components/
    SchemaEditor.tsx          # CREATE TABLE textarea with line numbers
    QueryEditor.tsx           # SELECT textarea + run/format buttons
    ResultsTable.tsx          # Query results grid with stats
    SamplePicker.tsx          # Dataset + example query selector
    ShareButton.tsx           # URL hash share (copies to clipboard)
    ExportButton.tsx          # CSV download
  hooks/
    useSQLite.ts              # sql.js WASM init + query execution
    useHistory.ts             # Query history in localStorage
  data/
    samples.ts                # 3 sample datasets (schema + seed + queries)
  utils/
    csvExport.ts              # Results → CSV string + download
    urlShare.ts               # Encode/decode schema+query to URL hash
    formatSQL.ts              # SQL keyword uppercasing
```

## Design

See [DESIGN.md](DESIGN.md) for the full design specification and token reference.

## License

MIT

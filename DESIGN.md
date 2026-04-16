# Design Specification — SQL Playground

> This document follows the [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) convention for design documentation in open-source projects.

## Design Philosophy

SQL Playground adopts a **developer-native dark theme** inspired by VS Code and GitHub's dark mode. The goal is zero cognitive friction: every color, spacing decision, and interaction should feel familiar to someone who spends their day in a code editor or on GitHub.

No decorative design. No marketing gradients. Just a clean, focused tool surface.

---

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-base` | `#0d1117` | Page background — GitHub dark base |
| `--bg-panel` | `#161b22` | Editor and results panel background |
| `--bg-elevated` | `#21262d` | Table headers, editor headers, line number gutters |
| `--border` | `rgba(240,246,255,0.1)` | Panel and section borders |
| `--border-muted` | `rgba(240,246,255,0.06)` | Table row dividers |
| `--accent` | `#58a6ff` | GitHub blue — primary interactive color, links, active states |
| `--accent-hover` | `#79b8ff` | Accent hover state |
| `--text-primary` | `#e6edf3` | Main text — GitHub `--color-fg-default` |
| `--text-secondary` | `#8b949e` | Secondary labels — GitHub `--color-fg-muted` |
| `--text-muted` | `#484f58` | Placeholder text, disabled states, line numbers |
| `--red` | `#ff7b72` | SQL keyword highlight, error accents |
| `--green` | `#3fb950` | Success indicators, row count, status dot |
| `--yellow` | `#d29922` | Warning states |

All tokens are CSS custom properties declared on `:root` in `src/index.css`.

---

## Typography

| Role | Font | Size | Weight |
|------|------|------|--------|
| Code / SQL | `'JetBrains Mono', 'Fira Code', monospace` | 13px | 400 |
| Line numbers | `'JetBrains Mono', monospace` | 12px | 400 |
| Column headers | `'JetBrains Mono', monospace` | 11px | 600 (uppercase) |
| Cell values | `'JetBrains Mono', monospace` | 12px | 400 |
| UI labels | System sans-serif | 12px | 500 |
| App name | `'JetBrains Mono', monospace` | 14px | 700 |

JetBrains Mono is loaded from Google Fonts. Fallbacks ensure rendering even without the network.

---

## Layout

```
┌──────────────────────────────────────────────────────────┐
│ Header (44px)  [logo] [status]          [share]          │
├──────────┬───────────────────────┬────────────────────────┤
│          │ Schema Editor (45%)   │                        │
│ Samples  │                       │   Results Table        │
│ Sidebar  ├───────────────────────┤                        │
│ (200px)  │ Query Editor (55%)    │                        │
│          │  [Format] [▶ Run]     │                        │
└──────────┴───────────────────────┴────────────────────────┘
```

- **Sidebar**: 200px fixed, collapsible via hamburger toggle
- **Editor column**: 420px fixed — wide enough for most queries without horizontal scroll
- **Results panel**: fills remaining width (flex: 1)
- **Schema / Query split**: 45% / 55% within the 420px column

### Responsive Behavior

The app is designed for desktop-first use (developer tooling). On smaller screens the fixed widths create horizontal scroll rather than reflowing — intentional, as SQL requires screen real estate.

---

## Component Design

### Editor (SchemaEditor / QueryEditor)

- Dark panel background (`--bg-panel`)
- Line number gutter: `--bg-elevated` with `1px` right border
- Focus: `border-color: var(--accent)` + matching `box-shadow` inset
- `textarea` has `caret-color: var(--accent)` — the blue caret signals "active"

### Results Table

- Sticky header row (`--bg-elevated` + `position: sticky`)
- Alternating row backgrounds: transparent / `rgba(255,255,255,0.02)` — barely visible, prevents eye fatigue on long result sets
- Hover: `rgba(88,166,255,0.05)` — accent tint, unobtrusive
- `NULL` values: italic + `--text-muted` color — visually distinct, semantically clear
- Column names: UPPERCASE + `letter-spacing: 0.05em` — standard database tool convention

### Buttons

Three button variants:

| Variant | Background | Use |
|---------|-----------|-----|
| **Primary** | `--accent` (#58a6ff) with `#0d1117` text | Run query |
| **Ghost** | transparent + `--border` border | Format, Share, Export |
| **Icon** | transparent, no border | Sidebar toggle |

All buttons use `transition-colors` and scale-less hover — no jumping, no surprise motion.

### Status Indicators

- **Loading**: `Loader2` with `animate-spin` + "Loading SQLite…" text
- **Ready**: 6px green dot (`--green`) + "SQLite ready"
- **Error**: red `AlertCircle` icon + message inline in header

---

## Motion & Animation

Minimal by design. Only one animation:
- The loading spinner for the SQLite WASM init phase (`animate-spin` via Tailwind)

No page transitions, no result fade-ins. Developer tools should be snappy and direct.

---

## Error States

| State | Presentation |
|-------|-------------|
| SQL syntax error | Red bordered box, `AlertCircle` icon, verbatim SQLite error message in monospace |
| SQLite load failure | Inline in header bar, red color |
| Empty results | Centered message with row count and execution time |
| No query run | Centered placeholder with `Table2` icon and keyboard shortcut hint |

---

## Accessibility

- All interactive elements have `title` attributes for tooltip hints
- Keyboard navigation: `Tab` focus order follows visual reading order (sidebar → schema → query → results)
- `aria-hidden="true"` on line number gutter columns (decorative)
- Color is never the sole indicator — icons accompany every color-coded state
- Focus ring: `border-color` + `box-shadow` on editor containers (`.editor-container:focus-within`)

---

## Icons

All icons from [lucide-react](https://lucide.dev/) at consistent sizes:

| Icon | Size | Location |
|------|------|----------|
| `Database` | 16px | App header logo |
| `Database` | 13px | Schema panel header |
| `Table2` | 13px | Results panel header |
| `BookOpen` | 13px | Samples sidebar header |
| `Play` | 11px (filled) | Run button |
| `WandSparkles` | 11px | Format button |
| `Share2` / `Check` | 11px | Share button |
| `Download` | 11px | Export CSV button |
| `Clock` | 11px | Execution time in results |
| `AlertCircle` | 16px | Error displays |
| `Loader2` | 12px | Loading spinner |
| `ChevronRight` | 12px | Active sample indicator |

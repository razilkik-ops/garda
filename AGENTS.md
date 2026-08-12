# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable product decisions

- Keep a persistent quick-contact control within thumb reach: bottom-right on every storefront page, compact on mobile, with direct consultant contact options in GARDA's monochrome visual language.
- Checkout rules: pickup is at `г. Гродно, ул. Гаражная, 6`; cash on receipt is available only for Grodno orders; postal cash on delivery must remain a separate payment option.
- Catalog filters must support multi-select values (including multiple colors) and never update product results until `Применить` is clicked. Keep a visible Apply button with the draft result count on desktop and mobile; mobile apply closes the filter sheet and brings the product results into view.
- The home hero must present two paths: `Смотреть каталог` as the solid primary action and `Оптовикам` as the outlined secondary action.
- Until the assortment expands, expose only four catalog categories everywhere: `Платья`, `Блузки`, `Жакеты`, and the combined `Юбки и брюки` category.
- The featured collection on the home page is `Осень — Зима 2026`; keep the collection label synchronized with catalog filters.
- Home hero copy: top delivery bar says `Доставка по Беларуси и России`; season is `Осень — Зима 2026`; supporting line is `Женская одежда от производителя РБ`.
- Informational pages must not use tiny body copy: keep paragraphs and lists at a comfortably readable size (about 14px on desktop and mobile).
- Primary personal contact in informational callouts: `+375 44 790 03 59 — Ольга`.
- Keep the quick-contact panel visually generous: its panel, spacing, icons, and text are intentionally about 20% larger than the original compact version, with near-full-width presentation on mobile.
- Hero action buttons use restrained premium motion: staggered entrance, a soft non-directional light fade and slight lift on hover, tactile press feedback, plus a reduced-motion fallback. Never use a left-to-right sweep on these buttons.
- Featured collection copy and CTA are intentionally about 20% larger than the original collection-banner typography and button sizing.
- Newsletter and footer content, controls, typography, and spacing are intentionally about 25% larger than their original compact sizing.
- Empty-favorites state typography and CTA label are intentionally about 24% larger than their original sizing.
- Social links: Instagram is `https://www.instagram.com/garda_atelier?igsh=aWRocml2Z3pxbDkw`; Telegram is `https://t.me/+jDfbtw7BQg5kZGRi`. Use Telegram instead of WhatsApp in quick contact.
- Wholesale contact area must offer both a direct call to Olga at `+375 44 790 03 59` and a short callback phone form.

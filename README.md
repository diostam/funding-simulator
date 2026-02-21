# Startup Funding Simulator

An interactive tool that helps founders understand how different funding instruments affect their ownership and exit payouts. Built with SvelteKit and Tailwind CSS.

## What it does

Pick a funding type, drag the sliders, and instantly see how your cap table and exit payouts change.

**Funding types supported:**

- **SAFE** — Pre-money and post-money (YC standard) with a toggle to compare both
- **Convertible Note** — Models interest accrual and conversion mechanics
- **Priced Equity Round** — Traditional Series A-style with option pool carve-out

**Features:**

- Real-time ownership pie charts as you adjust parameters
- Exit payout scenarios across different company valuations
- Side-by-side comparison of any two funding types
- Founder-impact hints on every slider (green = good for you, red = watch out)
- Glossary tooltips explaining every term in plain English

## Getting started

```sh
# Clone and install
git clone <repo-url>
cd funding-simulator
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |
| `npm run check` | Run svelte-check for type errors |

## Tech stack

- [SvelteKit](https://svelte.dev/docs/kit) with Svelte 5 (runes)
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript

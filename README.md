# BYZANTINE MARKET

> **TERMINAL_PROTOCOL_1987** — A black-ops trading surveillance console.

You are a **Market Maker** governing a swarm of autonomous reinforcement-learning agents. Agents harvest **Wood**, **Iron**, and **Data**, trade resources, and use earnings to stay powered. Set tax rates, interest rates, and resource scarcity. Agents learn to hoard, evade taxes, or form black markets. **Hit the GDP target before revolt pressure reaches 100%.**

---

## Architecture

```
byzantine-market/
├── apps/
│   ├── client/   → React 18 + Vite + TypeScript + Tailwind + PixiJS
│   └── server/   → Fastify + TypeScript + Redis + WebSockets
├── packages/
│   └── shared/   → Shared types and constants
├── turbo.json    → Turborepo pipeline
└── pnpm-workspace.yaml
```

## Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 9
- **Redis** (for agent state persistence)

## Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/byzantine-market.git
cd byzantine-market

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Start development servers
pnpm dev
```

## Development Commands

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start all apps in development mode   |
| `pnpm build`   | Build all packages and apps          |
| `pnpm lint`    | Lint all packages                    |
| `pnpm test`    | Run all tests                        |
| `pnpm clean`   | Clean all build artifacts            |

## Tech Stack

| Layer      | Technology                                         |
| ---------- | -------------------------------------------------- |
| Frontend   | React 18, Vite, TypeScript, Tailwind CSS v3        |
| Canvas     | PixiJS v7 (sector map)                             |
| State      | Zustand (client), Redis (server)                   |
| Realtime   | WebSockets (ws)                                    |
| Backend    | Fastify, TypeScript                                |
| Monorepo   | pnpm workspaces, Turborepo                         |
| Testing    | Vitest, Playwright                                 |

## Design System

**TERMINAL_PROTOCOL_1987** — CRT monitor aesthetic with phosphor green, amber gold, scanline overlays, and flicker animations. All design tokens live in `apps/client/src/styles/tokens.css`.

## License

MIT

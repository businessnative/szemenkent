# Notes for AI agents

This is a demo project for a fictional business. All names, prices, contacts and data are sample data.

- Read `README.md` first. The site language is Hungarian; keep it unless the user asks otherwise.
- Before changing anything, ask the user one question at a time about their own business (`src/lib/site.ts`, `src/lib/products.ts`, `src/lib/producers.ts`, `src/app/globals.css` hold the content).
- Replace every sample name, address, price and contact. Never invent testimonials, results or numbers.
- Keep secrets in `.env.local`, never in the repository.
- Local address: http://localhost:3000
- Run after every change:

```bash
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:repo-agent-doctrine -->
# Repo doctrine (read first)

This site sits inside a larger git repo. The **binding** agent/developer rules are in the repo-root `AGENTS.md` (mandatory remote sync after ~1h+ idle, `DOMAINS.md` + GoDaddy MCP, think-twice gate, skills-first, learn from mistakes / open to feedback, simple Indian English with no em dashes, conversion optimisation (`CONVERSION.md`), continuous improvement of skills/docs, Gaia commit identity).

Follow that file. Do not develop blindly. Suggest and use project skills. Leave prompts/skills/docs better when you change code. Stay open to feedback and revise the path when a better one appears. Never use em dashes in copy. Keep language simple for Indian readers.

**Domain mapping for this site is in `DOMAIN.md`.** Primary: `ethiquerealty.com`. Redirects: `ethiquerealty.in`, `ethiquereality.com`, `ethiquereality.in` (and www variants) → `ethiquerealty.com`.

## Home page guardrails

- Phones must keep a Call action (`tel:` from `siteConfig`) and a WhatsApp action. The bottom bar stays on screen. Do not drop it when the header changes. Do not change the phone or WhatsApp number.
- Do not publish an investment total or a city comparison (Dubai, Singapore, Shanghai, or a crore figure) unless Sunil gives a source you can name on the page.
- Header scroll swaps a solid state. Do not scrub `backdrop-filter` on every scroll frame.
- Below-fold entrances use one intersection observer and transform or opacity. Do not add a ScrollTrigger on every block.
- Do not use the word "spine" in customer-facing copy.
<!-- END:repo-agent-doctrine -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

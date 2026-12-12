# Website skills workflow (required)

Operational standard for visitor-facing UI in this repo. Inspired by a skills-first website practice (designer → animator → library → plan → build → checks). Encode improvements here when the process drifts.

## Why

Without skills and a plan gate, agents default to generic AI layout (purple wash, identical cards, empty motion). We install skills per repo and require a short design plan before UI code.

## Install order (per repo / per app project)

Run from the git root (and again inside any site app you open as its own project). Do not copy `.agents/` between repos.

```bash
# Designer
npx skills add anthropics/skills --skill frontend-design --all
npx skills add Leonxlnx/taste-skill@design-taste-frontend --all
npx impeccable install
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --all

# Copy (required for visitor-facing text)
npx skills add miqdadbadjuber/anti-slop --skill antislop-copywriting --all
# dxiiren pack names the skill antislop-copywriting (optional). Install as antislop-copywriting-dxiiren
# so it does not overwrite miqdadbadjuber. Do not run bare `skills add ... project-skeleton --all`
# (that dumps unrelated scaffold skills). Prefer copying skills-optional/anti-slop/antislop-copywriting
# into .agents/skills/antislop-copywriting-dxiiren, or use the already-installed folder in this repo.
# npx skills add https://github.com/dxiiren/project-skeleton --skill antislop-copywriting --all

# Animator
npx skills add https://github.com/greensock/gsap-skills --all
npx skills@latest add emilkowalski/skills --all
npx skills add cloudai-x/threejs-skills --all

# Guidelines already used here
npx skills add vercel-labs/agent-skills@web-design-guidelines --all

# Library (optional; only when you need a specific Meng To / 3D piece)
# WARNING: MengTo/Skills is huge (~270 skills). Prefer installing one skill folder you need,
# or run this only once per repo when you truly want the full library:
# npx skills add MengTo/Skills --all
# React 3D sections when needed:
# npm install @designcodeio/threeui
```

If a command fails, follow that skill’s GitHub README and continue.

**Installed baseline in Dholera repos:** `frontend-design`, `design-taste-frontend`, `ui-ux-pro-max`, Impeccable, `antislop` + `antislop-copywriting` + `antislop-copywriting-dxiiren`, GSAP pack, Emil Kowalski skills, Three.js skills, `web-design-guidelines`, plus Meng To library where already present.

## Design plan gate

Before writing UI code for a new page or major redesign, output and wait for OK:

1. Display font + body font  
2. 4–6 colours that fit Ethique / the product brand  
3. Layout of each section  
4. The ONE special moment (scroll, motion, or visual)

Starter shape (fill brackets):

```text
I want a [page type] for [offer] for [audience].
Reference feel (optional): [link]. Study fonts, colour, spacing, motion. Do not copy content or brand.
Write a short design plan (fonts, colours, sections, one special moment). Wait for my OK.
Then build. Use GSAP for scroll motion when needed. Use Three.js / ThreeUI only if 3D is required.
Rules: real images or clear placeholders; no fake logos/numbers/reviews; respect reduce-motion; phone-first; follow CONVERSION.md and AGENTS.md.
When done: visual anti-slop + antislop-copywriting + antislop-copywriting-dxiiren pass, desktop + phone check.
```

## Idea sources (optional)

When stuck on feel: Details.so, Awwwards, recent.design, Codrops, Hover States, SiteInspire. Prefer one reference site and name what you love about it.

## Pre-share checks

1. Open on phone  
2. Reload with reduced motion enabled  
3. Impeccable / visual anti-slop pass if installed  
4. `antislop` + `antislop-copywriting` + `antislop-copywriting-dxiiren` pass on headlines, CTAs, and body copy  
5. Conversion job still clear in five words  

## Skill map (quick)

| Need | Skill |
|------|--------|
| Plan before code | `frontend-design` |
| Avoid generic AI look while building | `design-taste-frontend` |
| Pick a direction | `ui-ux-pro-max` |
| Fix AI-looking patterns | Impeccable |
| Kill generic AI marketing copy | `antislop` + `antislop-copywriting` + `antislop-copywriting-dxiiren` |
| Scroll / timeline motion | GSAP skills |
| Button / micro-interaction feel | Emil Kowalski skills |
| 3D / mouse-follow | Three.js skills / ThreeUI |

# Agent instructions

## Git commit identity (required)

Hobby Vercel blocks deploys when the commit author is not the Gaia GitHub user on these private / linked repos.

**Every commit in this repo must use:**

```bash
git config --local user.name "gaiarealestate"
git config --local user.email "gaia.dholerarealestate@gmail.com"
```

- `user.name`: `gaiarealestate`
- `user.email`: `gaia.dholerarealestate@gmail.com`

Do **not** commit as `vaibhavgt`, `ethiquerealtytech-collab`, or any other account.
Verify with `git log -1 --format='%an <%ae>'` before pushing.

## Project skills (install per repo)

Skills are **not** shared across repos. Install them separately inside each git repo (and each site app directory you open as a project), for example:

```bash
npx skills add https://github.com/greensock/gsap-skills --all
npx skills add vercel-labs/agent-skills@web-design-guidelines --all
npx skills add Leonxlnx/taste-skill@design-taste-frontend --all
```

Do not copy `.agents/` between repos as a substitute for `npx skills add` in that repo.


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

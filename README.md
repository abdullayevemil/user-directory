# User Directory

Search users, save favorites and read their posts.

Live: https://abdullayevemil.github.io/user-directory/

## Run locally

```bash
npm install
npm run dev
```

## Scripts

- `npm test` runs the unit tests
- `npm run lint` checks the code with ESLint
- `npm run format` formats the code with Prettier
- `npm run build` creates the production build in `dist/`

## Reflection

**Which SDLC phase was the hardest for you, and why?**

Deployment was the hardest phase. The app already worked on my computer, but the live site needed more than working code: the correct `base` path in Vite, the API URL in an environment file, and a workflow that deploys only after lint, tests and build pass. A mistake in any of these only shows up after the push, so it takes longer to find than a normal bug.

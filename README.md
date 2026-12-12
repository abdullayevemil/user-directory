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

For me the hardest phase was deployment. The app worked on my computer, but putting it online needed extra steps. I had to set the right `base` path in Vite, put the API link in an env file and write the GitHub Actions file. It was also slower, because I had to push and wait to see if everything worked.

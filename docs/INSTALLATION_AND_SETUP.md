# Installation and setup

## Requirements

- Node.js **20.9.0 or newer** (`node_modules/next/package.json` declares `>=20.9.0`).
- npm (the repository includes `package-lock.json`; use npm for reproducible installs).
- Git to clone or update the repository.

No database, external API credential or environment variable is currently required by the application source. The `.gitignore` excludes `.env*`; never commit secrets.

## Install and run

From the repository root:

```powershell
npm ci
npm run dev
```

Open <http://localhost:3000>. If port 3000 is occupied, Next.js will report the alternate local URL.

## Checks and production build

```powershell
npm run lint
npm run build
npm run start
```

`npm run start` serves the production output and should be run after a successful build.

## Environment variables

No `process.env` references or environment-variable template are present in the audited `src/` tree. If a future integration introduces variables, document names and safe example values in a separately reviewed `.env.example`; do not place real credentials there.

## Common issues

- **Unsupported Node version:** install Node 20.9+ or a compatible newer LTS release, then rerun `npm ci`.
- **Dependency mismatch:** use `npm ci` with the committed lockfile rather than mixing package managers.
- **Port in use:** stop the existing development server or use the alternate URL printed by Next.js.
- **Font/network access:** `next/font/google` loads font resources at build time; build environments may need access to the font provider or an intentional local-font migration.
- **Image attribution:** images are bundled locally, but licensing is not uniformly verified. See [Assets and attribution](./ASSETS_AND_ATTRIBUTION.md) before redistribution.
- **Build output in Git:** `.next/`, `node_modules/` and TypeScript build metadata are ignored; do not commit generated files.

## Deployment preparation

Run lint and a production build, serve the result with `npm run start`, and test all six routes, mobile layouts, reduced motion, dialogs, keyboard controls and direct hash URLs. The repository does not establish a deployment provider, domain, CI workflow or environment-specific hosting configuration; see [Deployment](./DEPLOYMENT.md).

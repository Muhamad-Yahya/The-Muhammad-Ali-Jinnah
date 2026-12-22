# Deployment

## What is established by the repository

The project provides the standard Next.js scripts:

- `npm run build` runs `next build`.
- `npm run start` runs `next start`.

`next.config.ts` enables Cache Components and Partial Prefetching and configures the Tailwind CSS Turbopack loader. No `vercel.json`, `netlify.toml`, Dockerfile, Wrangler file, hosting manifest or CI deployment workflow was found during the audit. The Git remote identifies the source repository, not a production deployment. Therefore the production host, deployment process, domain and DNS are **unknown** and are not asserted here.

## Generic Node.js production procedure

1. Use Node.js 20.9 or newer and install from the lockfile (`npm ci`).
2. Run `npm run lint` and `npm run build`.
3. Deploy the project to a Node.js host that supports the Next.js 16 runtime and this project's Next configuration.
4. Run `npm run start` using the platform's process manager and configured port.
5. Confirm every route, responsive layout, map intro, hash navigation, images and reduced-motion behavior in the deployed environment.

This is a generic procedure, not a description of the project's actual hosting setup.

## Configuration and environment

No runtime environment variables are read in the audited source code. No production domain or custom image remote host is configured; the application images are local. `next/font/google` may require font fetch access during the build unless fonts are served locally.

## Checks before release

- Verify build and lint on the exact commit to deploy.
- Confirm the map intro completes and releases scroll on first load; internal navigation should not replay it.
- Check direct route and `#hash` visits.
- Validate the external source links and attribution of every locally bundled image.
- Check mobile navigation, modal keyboard behavior, touch gestures and browser reduced-motion settings.
- Test on a clean production build; do not infer performance from the development server.

## Troubleshooting

- A failed production build should be diagnosed from the Next.js build output and TypeScript diagnostics before changing configuration.
- A host that does not support the project's Next.js runtime/configuration may not be compatible with the current output mode.
- If a font fetch fails during build, use an approved local font asset only after reviewing its license and updating the implementation accordingly.
- No host-specific deployment or rollback procedure can be documented until the actual provider and configuration are identified.

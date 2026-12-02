# Remote Repository and Deployment Setup

## Current state

The source folder is ready to import as a new GitHub repository named `blueprint-atlas`. The current authenticated GitHub connector did not expose the user's historical organisation or repositories and has no repository-creation action, so no remote repository was created from this session.

## Recommended GitHub setup

1. Sign into the GitHub account that owns the intended projects (historically the user has referred to `yqh-core`; confirm this is the correct owner before creating anything).
2. Create an empty repository named `blueprint-atlas`. Keep it private during development unless there is a deliberate open-source/repository publication decision.
3. Do not initialise it with a README, license or .gitignore; those files already exist in this source bundle.
4. Import/push this directory as the first commit and set `main` as the default branch.
5. Confirm GitHub Actions is enabled and the `CI` workflow runs on push.
6. Add branch protection after the first green CI run: require CI for pull requests; block force pushes/deletions; permit direct pushes only as needed by the owner's small-team workflow.

A connected automation identity must have access to the repository contents and Actions checks. It should never receive broad organisation administration permission merely to push source files.

## Cloudflare deployment

For the first static release, configure Cloudflare Pages Git integration with:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `22`
- Preview deployments: enabled for pull requests/branches if available in the chosen account setup

After the project is stable, compare Cloudflare Workers Static Assets/Workers Builds with Pages before introducing any server-side API. Use the current platform docs and project requirements; do not migrate solely because a newer product exists.

Do not add a custom domain until the production preview passes mobile and desktop checks and the DNS zone/target account is confirmed. After deployment verify the actual URL, status, HTTPS, assets, docs route and JavaScript interactions. Save the deployed commit SHA and preview/production URLs in `docs/CONTINUITY.md`.

# Vantrex templates

Starter projects for [Vantrex](https://vantrex.cloud). On **New project**, pick a template, name your repository and click **Deploy**: Vantrex copies the template into a new repository in your GitHub account, creates the project and starts the first deployment.

## Templates

| Template | Folder | Framework |
| --- | --- | --- |
| Next.js Boilerplate | [`examples/nextjs`](examples/nextjs) | Next.js (App Router) |
| Astro Starter | [`examples/astro`](examples/astro) | Astro |
| Vite + Vue | [`examples/vite`](examples/vite) | Vite, Vue 3 |
| React Starter | [`examples/react`](examples/react) | React, Vite |
| Svelte Starter | [`examples/svelte`](examples/svelte) | Svelte, Vite |
| Preact Starter | [`examples/preact`](examples/preact) | Preact, Vite |
| Planwise SaaS | [`examples/saas-nextjs`](examples/saas-nextjs) | Next.js |
| Metricly SaaS | [`examples/saas-vite`](examples/saas-vite) | React, Vite |
| Relay SaaS | [`examples/saas-static`](examples/saas-static) | HTML, CSS, JavaScript |

Each template is a complete project on its own: copy the folder and it builds.

## How the list is built

`templates.json` at the root is the catalogue the dashboard reads:

| Field | Meaning |
| --- | --- |
| `id` | Short, unique, lowercase (`a-z`, `0-9`, `-`). Used in the address `/new/template/<id>`. |
| `title` | Name on the card. |
| `description` | One sentence. |
| `framework` | One of `nextjs`, `astro`, `vite`, `static`. |
| `path` | Folder inside this repository that is copied. |
| `tags` | Optional, shown as chips. |
| `preview` | Optional image path in this repository (PNG or JPEG, 16:10, about 800×500). |

## Adding a template

1. Add a folder under `examples/` that builds with `npm install && npm run build`.
2. Add an entry to `templates.json`.
3. Keep it small: at most 500 files and 20 MB. No symlinks, no submodules, and nothing under `.github/workflows`.

## Using a template without the dashboard

```bash
npx degit vantrex-inc/templates/examples/nextjs my-app
cd my-app && vtx link && vtx deploy
```

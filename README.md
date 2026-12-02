# Southern Infrastructure Partners website

Astro and TypeScript source for Southern Infrastructure Partners, LLC. The site is statically generated and uses locally hosted Inter, Manrope, SVG logos and WebP imagery.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The development server defaults to port 3000. Astro generates the static production site in `dist/`. The GitHub Actions workflow runs the type check and build on pushes and pull requests. There is no separate lint command in this project.

## Edit the site

| Change | File or folder |
| --- | --- |
| Company identity, contact fields, approved mission, vision, values and approach | `src/data/site.ts` |
| Professional services, sectors, image references and related links | `src/data/expertise.ts` |
| Main menu organization | `src/data/navigation.ts` |
| Approved articles | `src/data/insights.ts` |
| Layout, tokens, type, spacing and breakpoints | `src/styles/global.css` |
| Page layouts and copy | `src/pages/` |
| Shared shell and SEO defaults | `src/layouts/Base.astro` |
| Wordmark variations | `public/brand/` |
| Image files and license records | `public/images/` and `docs/image-register.md` |

Insights stays out of the menu, footer and sitemap until the collection contains approved content. Dates should use ISO format. Review qualification-sensitive service copy before placing it in the collection.

## Deploy after approval

1. Review the redesign branch and [publication checklist](docs/publication-checklist.md).
2. Push the review branch to GitHub if a shared branch or Cloudflare branch preview is needed. A pull request against `main` can be reviewed before merging. Keep `main` pointed at the currently approved production release until sign-off.
3. After approval, merge to `main`. The existing Cloudflare Pages project builds using `npm run build` with `dist` as the output directory. Keep the project root blank, the production branch set to `main`, and `NODE_VERSION` set to `22`.
4. Verify the new release on the Pages hostname and `buildwithsip.com`. Check the sitemap, five service and five sector pages, the mobile menu, inquiry flow and a missing page.

The current inquiry tool supports a local text download or a visitor-controlled email draft when a verified inbox is configured. To adopt a server-backed form, obtain approval for the integration, update the privacy notice and Cloudflare policy, and verify delivery before claiming that the form submits messages.

For implementation details, see the [redesign notes](docs/redesign.md).

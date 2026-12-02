# Southern Infrastructure Partners

An Astro and TypeScript website for buildwithsip.com. The static build includes Home, About, Capabilities, Our Approach, Contact and a custom 404. Fonts and images are served locally.

## Develop locally

Use Node.js 22.12 or newer. Run these commands from the project root.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Astro writes the production site to `dist/`. The ZIP includes an already built copy. Serve it over HTTP to review it locally.

## Deploy to Cloudflare Pages from GitHub

1. Extract the ZIP. Commit the project files to your GitHub repository, including the dotfiles. The Git ignore file excludes the generated `dist/` directory.
2. In Cloudflare, open **Workers & Pages**, choose **Create application**, select **Pages**, then connect your GitHub repository.
3. Set the production branch to `main` or your preferred release branch. Use the repository root, build command `npm run build`, and build output directory `dist`. Set the build environment variable `NODE_VERSION` to `22`.
4. Deploy and review the generated `pages.dev` URL. Cloudflare Pages builds on pushes. GitHub Actions checks the source and build separately.
5. In the Pages project, open **Custom domains**, add `buildwithsip.com` and follow Cloudflare's DNS confirmation. For the apex domain, the domain and Pages project must be in the same Cloudflare account. Wait until the domain and TLS certificate are active. Check that mail DNS records still resolve if SIP uses email at this domain.
6. Verify the homepage, capabilities links, mobile menu, inquiry draft, sitemap and an unknown URL on the custom domain.

For a Cloudflare Pages Direct Upload project, upload the extracted `dist/` directory as the site root. Choose the GitHub workflow above when you want automatic builds and deployments.

## Before launch

- Confirm the proposed capabilities, positioning and regional coverage with SIP.
- Add SIP's verified contact email in `src/data/site.ts` and rebuild. With an address, the form opens a draft in the visitor's email app for them to send. With the address blank, it downloads a local draft. The site has no server-side form delivery or submission storage.
- The imagery is AI-generated and illustrative. Replace it with approved SIP project photography if available and update the matching alt text. The included Barlow Condensed and DM Sans fonts use the SIL Open Font License.
- The SIP mark is a proposed identity created for this design. Replace it with the approved mark if one exists.

## Where to make changes

| Change | Location |
| --- | --- |
| Company details, navigation, capability descriptions and approach | `src/data/site.ts` |
| Headings, page copy and section order | `src/pages/` |
| Logo, menus, footer and reusable sections | `src/components/` |
| Shared SEO metadata and page shell | `src/layouts/Base.astro` |
| Colors, typography, spacing and breakpoints | `src/styles/global.css` |
| Images, fonts, crawler policy and Cloudflare headers | `public/` |

For AI-assisted changes, share this repository and name the page or section, the new copy or visual reference, and any brand requirements. Example request: “On Capabilities, replace the Site Development description with the approved copy and update the associated photo and alt text. Run the Astro check and production build.”

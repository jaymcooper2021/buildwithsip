# Redesign implementation

- `src/pages/index.astro` introduces SIP as an electrical utility infrastructure consultancy and separates professional services from sectors. It adds the delivery framework, corporate values, SIP Standard and closing inquiry.
- `src/pages/about.astro`, `approach.astro`, `contact.astro`, `privacy.astro`, and `404.astro` cover company, delivery and functional pages.
- `src/pages/what-we-do/{index,[slug]}.astro` and `src/pages/sectors/{index,[slug]}.astro` generate the two overview pages and ten detail pages. `capabilities.astro` retains an entry point for the previous URL.
- `src/pages/insights/` and `src/data/insights.ts` provide an article framework. The empty overview is excluded from indexing.
- `src/components/` contains the navigation, page introductions, content sections, wordmark, inquiry calls to action and footer.
- `src/layouts/Base.astro`, `astro.config.mjs`, and `public/robots.txt` support titles, descriptions, canonicals, social sharing, organization data and sitemap generation.
- `src/styles/global.css`, `public/brand/`, `public/fonts/`, and `public/images/` implement the Industrial Heritage palette and imagery system.

## Deployment boundary

The redesign is worked on separately from `main`. A GitHub merge or live deployment requires SIP approval. See the repository README for the existing Cloudflare Pages build settings.

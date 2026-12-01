# Launch checklist

## Implemented in this repository

- [x] Responsive editorial pages, sections, search, article and author routes, mobile navigation.
- [x] WordPress REST reader for published posts, categories, tags and WordPress author profiles; `/admin` dashboard redirect.
- [x] Manuscript and contact API with server validation, honeypot, file limit and delivery error states. A submission never creates a post.
- [x] Substack newsletter and Instagram links supplied by the client.
- [x] Client confirmed `njerezprejletre@gmail.com` as the contact and submission inbox, PDF-only manuscripts, and the supplied publication-rights statement.
- [x] Metadata, Open Graph image, article structured data, sitemap, robots and opt-in indexing.
- [x] Rights/consent, copyright and provisional privacy pages.

## Chosen free services and external setup before public launch

- [ ] Client creates a WordPress.com Free account and site at `YOUR-SITE.wordpress.com` (none exists yet), keeps the site public for REST access, and selects "Discourage search engines" for the CMS copy. Add the five categories; verify draft, publish, unpublish and delete workflows.
- [ ] Developer creates a Netlify Free account and project (none exists yet), connects this GitHub repository, and adds `njerezprejletre.com` as a custom domain. Deploy the Next.js application with server routes enabled. Set all environment variables from `.env.example` in Netlify's environment settings. Record account and repository ownership for handover or later transfer.
- [ ] Client creates a Resend Free account (none exists yet), verifies `njerezprejletre.com` as a sending domain, and provides the API key through Netlify's secret settings. Test a real contact message and a real PDF attachment arriving at `njerezprejletre@gmail.com`. The Gmail address is the receiver, not the unverified sender.
- [ ] Provide approved launch articles and licensed images; replace illustrative samples and add bylines and confirm whether the Substack article may be republished here.
- [ ] Supply or approve final About, privacy and copyright text, including retention/withdrawal rules for emailed manuscripts. The supplied publication-rights statement and PDF-only submission format have been confirmed; the privacy page is explicitly provisional.
- [ ] Decide whether to use analytics. If GA4 is chosen, set its G- measurement ID and review the privacy wording and consent flow.
- [ ] End-to-end test login, article management, article URLs, both forms, newsletter flow and mobile navigation on the deployed staging URL.
- [ ] Only after the above, set `ENABLE_INDEXING=true`, deploy, verify sitemap and canonical URLs, and submit sitemap to search engines.

## DNS at Spaceship

The supplied who.is screenshots show two A records and AWS network attribution, but omit their values. Do **not** replace existing DNS based on that screenshot. For a standard Netlify project using external Spaceship DNS, Netlify documents `@` A `75.2.60.5` and `www` CNAME `<project-name>.netlify.app`. The CNAME value is project-specific; use the exact value in Netlify's **Pending DNS verification** screen. Remove conflicting old web A/AAAA/CNAME records only after checking their purpose, then verify HTTPS and redirects. Keep any MX/TXT records used for mail and add Resend's verification records separately. See [DEPLOY_NETLIFY.md](./DEPLOY_NETLIFY.md).

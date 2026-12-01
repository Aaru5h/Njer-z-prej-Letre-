# Njerëz prej Letre — Marginalia

Albanian literary magazine front end, built with Next.js 15. The established editorial design and components are retained. The chosen launch stack is **Netlify Free + WordPress.com Free + Resend Free**. Public articles come from published WordPress posts when `WORDPRESS_API_URL` is configured; without it the site displays clearly labelled sample content. WordPress owns authentication and article, category, tag and author management. `/admin` redirects to its dashboard. See [DEPLOY_NETLIFY.md](./DEPLOY_NETLIFY.md) for the account and DNS steps.

## Local run and checks

```bash
npm install
npm run dev
npm run build
```

Copy `.env.example` to `.env.local` and fill values locally. Do not commit `.env.local`. The free WordPress.com site uses `https://YOUR-SITE.wordpress.com/wp-json` as its public REST base. Keep its default `.wordpress.com` address; the magazine's custom domain points only to Netlify. Categories should use the slugs `letersi`, `zera-te-rinj`, `diaspora`, `kritike`, and `ide`. Published posts appear on the site within about 60 seconds. Drafts and private submissions are never queried or displayed. WordPress users who author posts supply the name and biography shown on author pages.

## Forms and newsletter

Contact and manuscript forms POST to `/api/message`, which validates input and sends email through Resend. Manuscripts must be PDFs: a file attachment up to 5 MB or a direct HTTPS link ending in `.pdf`. The email explicitly marks submissions as awaiting review; there is no code path from a submission to a public article. Configure `RESEND_API_KEY` and a verified `MAIL_FROM` to activate delivery. The newsletter button opens the supplied Substack page, where subscription and unsubscribe are handled.

## Release guard

The site remains `noindex` until `ENABLE_INDEXING=true` **and** `WORDPRESS_API_URL` is set. Confirm live content, forms, consent copy and privacy policy before setting it. See [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) and [HANDOVER.md](./HANDOVER.md).

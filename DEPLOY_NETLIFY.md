# Deploy the chosen free stack

The selected stack is **Netlify Free (website) + WordPress.com Free (editorial dashboard) + Resend Free (form email)**. The developer will create and operate the Netlify project for launch, with an ownership transfer possible later. Record account ownership and recovery access during handover. The domain remains registered at Spaceship. No service account or live site exists yet.

## 1. Create the WordPress.com editorial site

1. The client creates a free WordPress.com site with an available `YOUR-SITE.wordpress.com` address. Do **not** connect `njerezprejletre.com` to WordPress.com; that domain is for the Netlify front end.
2. In **Settings → Reading**, set the site **Public** so the public REST API can serve published posts, and select **Discourage search engines from indexing this site** to reduce duplicate indexing of the WordPress.com copy. This is a request to crawlers, not a guarantee. Enable two-factor authentication on editorial accounts.
3. Open `https://YOUR-SITE.wordpress.com/wp-json/wp/v2/posts` to confirm the API returns JSON. Remove the default sample post. In **Posts → Categories**, create the exact slugs `letersi`, `zera-te-rinj`, `diaspora`, `kritike`, and `ide`.
4. Use `https://YOUR-SITE.wordpress.com/wp-admin/` for the editorial dashboard. Add approved articles as drafts, then publish them after review. Only published posts appear on the magazine website. Give writers the least WordPress permissions needed for their role.

The free WordPress.com site has its own public address and may show WordPress.com ads to people who visit that address directly. The magazine design at `njerezprejletre.com` is hosted separately and does not load those ads.

## 2. Create and deploy the Netlify project

1. Create a Netlify Free account under the developer's email, as requested, and connect the GitHub repository currently configured as `https://github.com/Aaru5h/Njer-z-prej-Letre-`. Document the repository owner and arrange client access or a repository transfer at handover. Do not share GitHub passwords.
2. Let Netlify detect **Next.js**. Use build command `npm run build`; do not set a static publish directory. Netlify's Next.js adapter supplies the server function needed for `/api/message`, `/admin`, and dynamic pages.
3. In Netlify's project environment-variable settings, add:

   | Variable | Value |
   | --- | --- |
   | `WORDPRESS_API_URL` | `https://YOUR-SITE.wordpress.com/wp-json` |
   | `WORDPRESS_ADMIN_URL` | `https://YOUR-SITE.wordpress.com/wp-admin/` |
   | `EDITORIAL_EMAIL` | `njerezprejletre@gmail.com` |
   | `ENABLE_INDEXING` | `false` until launch approval |
   | `MAIL_FROM` | `Marginalia <redaksia@njerezprejletre.com>` after Resend domain verification |
   | `RESEND_API_KEY` | The key created in Resend, entered only in Netlify's secret settings |

4. Redeploy after adding or changing environment variables. Test the Netlify preview URL before changing DNS. The current sample articles and profiles are for preview only; do not enable indexing while they remain.

## 3. Configure Resend for the forms

1. The client creates a Resend Free account and adds `njerezprejletre.com` as a sending domain. Copy the exact verification DNS records shown by Resend into Spaceship, preserving existing mail records.
2. After verification, create a sending API key and enter it as `RESEND_API_KEY` in Netlify. The sender `redaksia@njerezprejletre.com` is an authenticated sending identity; the editorial inbox remains `njerezprejletre@gmail.com`.
3. Send one test contact message and one PDF manuscript through the Netlify preview. Confirm receipt in Gmail, reply-to behavior, attachment integrity, and the visible success/error states. Submissions only send an email marked for review; they never create published posts.

## 4. Connect the Spaceship domain only after staging is approved

In Netlify **Domain management**, add `njerezprejletre.com` and `www.njerezprejletre.com`, then read the project's **Pending DNS verification** instructions. For Netlify's standard external-DNS setup, the records are:

| Type | Host at Spaceship | Value |
| --- | --- | --- |
| A | `@` | `75.2.60.5` |
| CNAME | `www` | The exact `<project-name>.netlify.app` address assigned to this project |

Check for old web A/AAAA/CNAME records before replacing them. Keep MX/TXT records used by email. Netlify may show additional project-specific verification records; follow its dashboard if they differ from the standard values. Verify HTTPS and the chosen apex/`www` redirect after DNS propagates.

## 5. Release gate

Approve real launch articles, bylines, image rights, About text, privacy/copyright wording, and manuscript retention rules. Verify WordPress drafts, publishing and unpublishing; article pages and search; both forms; mobile navigation; newsletter link; and the sitemap. Then set `ENABLE_INDEXING=true` in Netlify and redeploy. Keep the WordPress.com editorial copy set to discourage indexing.

References: [Netlify Next.js](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/), [Netlify external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/), [WordPress.com REST URLs](https://developer.wordpress.com/docs/rest-api-urls-by-site-type/), [WordPress.com site visibility](https://wordpress.com/support/privacy-settings/make-your-website-public/), [Resend pricing](https://resend.com/pricing).

# Owner handover

## Publish and manage writing

Open `https://njerezprejletre.com/admin` after `WORDPRESS_ADMIN_URL` is configured; it opens the client's free WordPress.com editorial site. Log in with an Editor or Administrator account. In **Posts**, create a draft, add title, excerpt and body, choose one of the five section categories and any relevant tags, and assign the author. Preview and then publish. Edit or move a post back to Draft/Trash in WordPress to update or remove it from the public site. Changes are normally reflected within 60 seconds. Only published posts appear publicly.

## Authors, categories and pages

Edit a WordPress user's display name and biography for their public author profile. Give each writer a separate account with the least permissions needed. Use **Posts → Categories** for the five section slugs documented in README, and **Posts → Tags** for themes. Static About, privacy and rights text currently lives in the matching `src/app` pages; update and redeploy these files when approved copy changes.

## Review submissions and contact

Submitted PDF files/direct PDF links arrive at the configured editorial email as messages marked **for review**. Read and decide privately. To publish accepted work, create a separate WordPress draft and obtain the necessary approval. Never treat the email itself as a published post. Contact inquiries arrive in the same inbox. Monitor delivery, spam and mailbox storage. Set an agreed retention and withdrawal policy for attachments before launch.

## Newsletter and operations

The newsletter button opens the magazine's Substack page; manage subscribers, sender details and issues in Substack. Set environment variables in Netlify, not in Git. WordPress.com manages its hosted WordPress updates and backups; the client should maintain recovery access and exported copies of important content. Test the forms after deployment changes and confirm `sitemap.xml` after indexing is enabled. See [DEPLOY_NETLIFY.md](./DEPLOY_NETLIFY.md) for the chosen hosting and DNS workflow.

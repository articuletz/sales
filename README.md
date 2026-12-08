# Articuletz Website

A responsive React + Vite landing page for Articuletz. This first release is a **static frontend**: no API, database, login, server-side form processing or customer data storage is included.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

1. Extract the ZIP.
2. Open a terminal in the `articuletz-website` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Replace your contact details

Edit only:

`src/config/siteConfig.js`

Replace each `replaceOrignalHere` value with your real details.

- `email`: valid email address.
- `whatsappNumber`: digits only, with country code. Example format: `919876543210`.
- `displayPhone`: phone number displayed to visitors.
- `location`: business location text.
- Social values: full HTTPS profile URLs.

The WhatsApp and email buttons remain disabled until valid values are supplied. This avoids publishing broken or misleading contact links.

## Logo

The supplied logo is included at:

`public/assets/articuletz-logo.webp`

To replace it later, keep the same filename or update the image paths in the header and footer.

## Hosting on Cloudflare Pages

1. Push the project to a Git repository (GitHub or GitLab).
2. In Cloudflare Pages, create a project connected to that repository.
3. Set build command to `npm run build`.
4. Set build output directory to `dist`.
5. Deploy and test the generated `pages.dev` address.
6. Add `articuletz.com` as a custom domain in the Pages project.
7. Follow the DNS instructions shown by Cloudflare. Do not delete existing domain records unless you understand what they are used for.
8. Verify HTTPS, redirects, contact links, mobile layout and security headers after deployment.

The `public/_headers` file supplies security headers for Cloudflare Pages static hosting. If you use another host, configure equivalent response headers in that host's dashboard/configuration. Confirm the headers with browser developer tools or an HTTP header checker after deployment.

## Security design and limitations

This project follows a static-site, minimal-attack-surface approach:

- No database, authentication, admin panel, API or user-submitted form.
- React renders text as text by default; no `dangerouslySetInnerHTML` or direct HTML injection is used.
- No user-controlled HTML, URL, script or CSS is rendered.
- External links opened in a new tab use `rel="noopener noreferrer"`.
- Contact details are centralised in one configuration file.
- WhatsApp number and email are validated before enabling links.
- Security headers are provided in `public/_headers`, including CSP, HSTS, frame restrictions, MIME sniffing protection and a restrictive permissions policy.
- No third-party analytics, chat widget or tracking script is installed.

### Important security notes

No website can honestly be guaranteed “safe from all hacking”. Security depends on hosting, DNS/account security, dependency updates, deployment configuration and future code changes as well as the source code.

This is a static marketing site, not a security-certified system. Before launch:

1. Enable multi-factor authentication on GoDaddy, Cloudflare and your source-code account.
2. Use unique passwords and secure recovery methods.
3. Keep Node.js and npm dependencies updated; review `npm audit` output before upgrades.
4. Deploy only from a trusted repository and protect the production branch.
5. Verify CSP and all response headers on the live domain.
6. Keep domain registrar account lock and auto-renewal enabled.
7. Never commit API keys, passwords, private certificates or secrets to this repository.
8. If adding a backend or contact form later, implement server-side validation, output encoding, rate limiting, CSRF protections where applicable, abuse controls, secure secrets management, logging and dependency scanning.
9. Do not store sensitive customer information in browser local storage.
10. Reassess CSP if adding external videos, analytics, embeds or other third-party scripts. Do not weaken CSP with broad wildcards.

### CSP compatibility

The current CSP intentionally permits only local scripts and local images, while allowing Google Fonts styles/fonts. If you later add a video provider, embedded media, analytics or other external resource, update the policy narrowly for the exact trusted origin and verify it. Avoid `unsafe-eval` and broad `*` source rules.

## Current scope

Included:
- Home / hero
- Main services
- AI creations showcase
- Software and mobile app showcase
- Supporting creative services
- Portfolio concept cards
- About Articuletz
- Contact section
- Footer
- Responsive navigation
- Framer Motion reveal animations
- SEO metadata, robots.txt and sitemap.xml
- Cloudflare Pages security headers

Not included:
- ASP.NET Core API
- SQL Server
- Database-backed contact form
- Admin dashboard
- Login or customer portal
- Payment gateway

These can be added in a later phase when the requirements are defined.

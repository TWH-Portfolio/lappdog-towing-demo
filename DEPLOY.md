# Deploy — Lappdog Towing & Recovery

**Lovable project URL:** TBD (batch mode)
**GitHub repo:** https://github.com/TWH-Portfolio/lappdog-towing-demo
**Tier:** Starter ($1,500)
**Niche:** towing
**Style:** Iron Edge x brass-navy

---

## Deploy to Cloudflare Workers

```bash
cd "Demos/Business-Commerce/Lappdog Towing & Recovery/Demo 1"
npm run build
npx wrangler deploy
```

Requires `wrangler.toml` at project root (already configured).

### Custom domain

After deploy, add a custom domain in the Cloudflare dashboard:
1. Workers & Pages > lappdog-towing-demo > Settings > Domains & Routes
2. Add custom domain (e.g. `lappdogtowing.com`)
3. Cloudflare handles SSL automatically

---

## Post-Sale Checklist

### GA4

1. Create a GA4 property at analytics.google.com
2. Copy the Measurement ID (format: `G-XXXXXXXXXX`)
3. In `index.html`, uncomment the GA4 script block and replace `G-XXXXXXXXXX` with the real ID

### Contact Form

The form UI is built but submission is simulated. Wire it to one of:
- **Cloudflare Worker + Email Binding** (recommended, free, native)
- **Formspree** (`https://formspree.io/f/YOUR_FORM_ID`)
- **Web3Forms** (free tier available)

### Phone Number

Currently using the real business phone: (256) 539-0017. Verify with client before going live.

### Email

Currently showing `info@lappdogtowing.com`. Set up via Cloudflare Email Routing after domain is connected.

### Booking Widget

Contact page has a scheduling placeholder. If client wants online booking:
1. Create a Calendly account for the client
2. Embed the Calendly widget in the placeholder area on Contact page

---

## Pre-Launch Checklist

- [ ] GA4 measurement ID swapped in
- [ ] Contact form wired to real endpoint
- [ ] Phone number confirmed with client
- [ ] Email routing configured
- [ ] Custom domain connected
- [ ] SSL verified (automatic with Cloudflare)
- [ ] Google Business Profile linked to new domain
- [ ] JSON-LD schema reviewed for accuracy
- [ ] Search Console verification token added

---

## When the client says yes

If this lead converts and wants to move forward with this site as their production build:

1. Run `/demo-to-client lappdog-towing` — NOT `/build-client`
2. Have the Lovable project URL ready (or create one at that point)
3. `/demo-to-client` will preserve the approved design and swap in real content

Do NOT rebuild from scratch. The client approved this design — honor it.

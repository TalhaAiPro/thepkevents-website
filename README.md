# The PK Events — thepkevents.com

Inflatable mascot costumes **sale & rent** website for The PK Events, Faisalabad, Pakistan.
Next.js 15 (App Router) + TypeScript + Tailwind CSS. No database, no backend, every page is static.

---

## 1. Pehle ye 3 images daalein (zaroori)

Copy **only** these 3 files into `public/images/` (use these exact names):

```
public/images/gorilla.jpg
public/images/polar-bear.jpg
public/images/panda.jpg
```

- A portrait (tall) photo works best, 4:5 ratio, about 1200px tall, under 300KB.
- To change an image later, replace the file using the same name.
- To use a different name or size, edit the `images` section in `lib/site.ts`.
- The site uses no other image. Everything else is CSS gradients and simple SVG icons.

## 2. Saara data ek file mein: `lib/site.ts`

| What | Where in `lib/site.ts` |
|---|---|
| Phone / WhatsApp | `site.phoneDisplay`, `phoneRaw`, `phoneE164`, `whatsappNumber` |
| Shop address (**placeholder**) | `site.address` |
| Sale prices and sizes | `sizes` |
| Rent price | `rent.price` |
| Rent duration (**placeholder**) | `rent.rentUnitLabel` |
| Package list (**confirm this**) | `packageIncludes` |
| Products (text, use cases, FAQ) | `products` |
| 100+ design names (chips) | `designNames` |
| Home FAQ / Rent FAQ | `faqs`, `rentFaqs` |
| Real reviews / videos (empty for now) | `reviews`, `videos` |

Any text that starts with `[` is a placeholder. A placeholder is never sent to Google's JSON-LD data.
While `site.address` is still a placeholder, the website shows only "Faisalabad, Punjab, Pakistan".

> ⚠️ When you change a price, also update `public/llms.txt`. It is plain text for AI assistants.

Blog articles are in `lib/blog.ts`. They take their prices from `lib/site.ts`, so they update automatically.

## 3. Run it on your computer (VS Code)

You need Node.js 18.18 or newer (20 LTS is recommended).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Check it on mobile size too (DevTools → device toolbar).

To check the production build:

```bash
npm run build
```

## 4. Deploy (GitHub → Vercel)

1. Create a new repository on GitHub and push this folder to it:
   ```bash
   git init
   ```
   ```bash
   git add . && git commit -m "The PK Events website"
   ```
   ```bash
   git branch -M main && git remote add origin https://github.com/YOUR-USERNAME/thepkevents-website.git && git push -u origin main
   ```
2. On vercel.com, choose **Add New → Project**, import the repository, and click **Deploy**. Vercel detects Next.js by itself; no settings are needed.
3. **Domain (Cloudflare):** in Vercel, open Project → Settings → Domains and add `thepkevents.com` and `www.thepkevents.com`.
   In Cloudflare DNS, add exactly the records Vercel shows (usually an `A` record for `@` and a `CNAME` for `www`).
   Keep the Cloudflare proxy on **"DNS only" (grey cloud)** at first. Wait until Vercel shows "Valid Configuration" and HTTPS works.
   If you later switch the proxy on, set Cloudflare SSL/TLS to **Full (strict)**.
4. In **Google Search Console**, add the domain, verify it, and submit `https://thepkevents.com/sitemap.xml`.

## 5. Project structure

```
app/
  layout.tsx              # header, footer, sticky mobile bar, floating WhatsApp, business JSON-LD
  page.tsx                # Home
  costumes/page.tsx       # Catalog (100+ designs)
  costumes/[slug]/page.tsx# /costumes/gorilla, /costumes/polar-bear, /costumes/panda
  rent/page.tsx           # Rent Rs 15,000
  blog/page.tsx           # Blog list
  blog/[slug]/page.tsx    # 3 articles
  sitemap.ts, robots.ts   # sitemap.xml, robots.txt (AI crawlers allowed)
  icon.svg                # favicon
components/               # ProductCard, PriceTable, WhatsAppButton, CallButton, FAQ, Section, ...
components/sections/      # Home page sections
lib/site.ts               # ALL business data
lib/blog.ts               # Blog articles
lib/seo.ts                # Metadata + JSON-LD helpers
lib/format.ts             # Rs formatting (1,00,000), WhatsApp links
public/llms.txt           # Plain-text summary for AI assistants
public/images/            # Your 3 images go here
```

## 6. Design

- **Palette:** Deep Navy `#0B1F3A` (trust, headings), Amber Gold `#F5A524` (festive highlights and prices), Warm Cream `#FFF8EC` (soft backgrounds), WhatsApp Green `#15803D` (darkened so white text passes AA contrast).
- System fonts load nothing extra, so the site stays fast.
- The site uses no client-side JavaScript of its own. The FAQ uses native `<details>`, which aims for a Lighthouse score of 95+.
- Mobile has a sticky WhatsApp + Call bar. Desktop has a floating WhatsApp button.
- The only contact channels are the website, WhatsApp and Call. There are no social links, no email and no form.

## 7. SEO checklist

- [ ] **Google Search Console:** verify the domain, submit `sitemap.xml`, and use URL Inspection → "Request indexing" for the main pages.
- [ ] **Google Business Profile (Faisalabad):** create the profile with the same name, phone (03396224168) and category (e.g. "Costume store" / "Party equipment rental service"). Add real photos and videos, and ask happy customers for reviews.
- [ ] **Bing Webmaster Tools:** import from Search Console. Bing data also feeds some AI assistants.
- [ ] **Real reviews and videos:** after each order or rent, ask for a short review and a video. Add them in `lib/site.ts` → `reviews` / `videos` (never fake ones).
- [ ] Keep the name, phone and city exactly the same everywhere (NAP consistency).
- [ ] Add a new helpful blog post every month or two (e.g. city-wise rent guides).
- [ ] Run Google's Rich Results Test on a product page after you deploy.

## 8. Still needed from you

1. **Shop address:** `lib/site.ts` → `site.address`
2. **Rent duration:** `lib/site.ts` → `rent.rentUnitLabel` (e.g. "per event" or "per day"). It currently shows as a placeholder next to the rent price.
3. **Package list confirmation:** `lib/site.ts` → `packageIncludes`
4. **The 3 product photos:** `public/images/`
5. **Real photos and videos:** later, for the reviews/videos section
6. **Real customer reviews:** `lib/site.ts` → `reviews`
7. (Optional) Business email, if you want one added later

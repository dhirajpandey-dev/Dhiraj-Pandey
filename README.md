# Sensorise website – new design (light theme)

A static website: 18 HTML pages plus one shared stylesheet and one shared script.
No build tools are needed. Upload the whole folder to any web host
(cPanel, Netlify, Vercel, AWS S3, GitHub Pages, etc.) and it works.

## Files

| File | What it is |
|---|---|
| `index.html` | Homepage |
| `qosim.html`, `telecom-cards.html`, `track-and-trace.html`, `ais-140-backend.html` | Product pages |
| `connected-vehicles.html`, `healthcare.html`, `smart-utilities.html`, `surveillance.html`, `smart-infrastructure.html`, `smart-wearables.html` | Industry pages |
| `about-us.html`, `media-insights.html`, `intelligent-villages.html` | Company pages |
| `privacy-policy.html`, `terms-conditions.html`, `refund-and-cancellation-policy.html`, `whistleblower.html` | Legal pages |
| `assets/style.css` | All design and animation styles (shared by every page) |
| `assets/script.js` | All behaviour, Google Analytics and form settings (shared by every page) |
| `sitemap.xml`, `robots.txt` | For Google Search Console |

## 0. Admin portal for Careers and Media & Insights (CMS)

Your team can publish job openings and news from **https://sensorise.net/admin** without touching the website code.

### How it works
- The admin portal (Decap CMS) saves each job or news post as a small file in the `content/` folder of the website's GitHub repository, and photos in `assets/uploads/`.
- Every time someone publishes, Netlify rebuilds the site automatically (`scripts/build-content.mjs`), and the post appears on **careers.html** or **media-insights.html** in about a minute.
- Posts move through **Draft → In review → Ready → Publish**, so one person can write and another can approve.
- Jobs show on the site only while their status is **Open**. A job with an **Apply by** date disappears automatically after that date (at the next publish or deploy).
- Job applications (with the CV file) are collected by **Netlify Forms**: you can see them under *Netlify → Forms → job-application*, download CVs, and get each one by email.

### One-time setup (about 30 minutes, for whoever manages IT)
1. **Put the site on GitHub.** Create a repository (it can be private), for example `sensorise-website`, and upload everything in this folder.
2. **Connect Netlify.** In Netlify choose *Add new project → Import an existing project → GitHub* and pick the repository. The build settings are read from `netlify.toml` automatically. Then connect your domain (sensorise.net) under *Domain management*.
3. **Allow GitHub login for the admin portal.**
   - On GitHub: *Settings → Developer settings → OAuth Apps → New OAuth App*.
     Homepage URL: `https://sensorise.net` · Authorization callback URL: `https://api.netlify.com/auth/done`
   - Copy the Client ID and Client secret into Netlify: *Project configuration → Access & security → OAuth → Install provider → GitHub*.
4. **Point the admin portal at your repository.** In `admin/config.yml`, change `repo: YOUR-GITHUB-ACCOUNT/sensorise-website` to your repository name and commit.
5. **Give your team access.** Each editor needs a free GitHub account. Add them under *GitHub repository → Settings → Collaborators* with **Write** access. Remove someone the same way to revoke access.
6. **Turn on application emails.** In Netlify: *Forms* → enable form detection (if asked) → redeploy once → *Form notifications → Add notification → Email* → choose the form **job-application** and enter your HR email address. Do the same for any other form you want emailed.

### Day-to-day use (for editors)
1. Go to **sensorise.net/admin** and click *Login with GitHub*.
2. Choose **Careers – Job openings** or **Press – Media & Insights**, then *New*.
3. Fill in the fields, add photos (drag and drop), and check the preview on the right.
4. Click *Save*, then set the status to *Ready* and click **Publish**. The site updates in about a minute.
5. To take a job down, open it and set **Status → Closed**, then publish.

### Notes
- Your 25 existing news items were moved into `content/news/` so everything is managed in one place. Most only have a title and summary; open them in the admin to add full stories or photos.
- `content/careers/` contains one **example job** (set to Closed, so it does not show on the site). Use it as a template, then delete it.
- Optional: to give the portal its own address (for example `cms.sensorise.net`), add it as a domain alias in Netlify; the admin then also works at `cms.sensorise.net/admin`.
- Netlify Forms has monthly limits on submissions and uploaded file storage that depend on your Netlify plan; check *Netlify → Forms → Usage*. The Careers form accepts CVs up to 5 MB.
- `netlify.toml` also redirects the old Bubble page addresses (for example `/products/qo-sim`) to the new pages, so existing links and Google rankings keep working.

## 1. Turn on Google Analytics (5 minutes)

1. Go to https://analytics.google.com → **Admin** → **Create** → **Property** and name it "Sensorise".
2. Choose **Web**, enter `sensorise.net`, and create the data stream.
3. Copy the **Measurement ID** (looks like `G-AB12CD34EF`).
4. Open `assets/script.js` and replace `G-XXXXXXXXXX` on the line `const GA_ID = 'G-XXXXXXXXXX';`.

That's all. Every page is tracked automatically. The site also sends these events:

| Event | When |
|---|---|
| `generate_lead` | Enquiry form submitted (with use case and SIM quantity) |
| `click_buy_test_sim` | Any "Buy Test SIM" button clicked |
| `click_phone`, `click_email`, `click_whatsapp` | Phone, email or WhatsApp links clicked |

In GA4, go to Admin → Events and mark `generate_lead` as a **key event** so leads show in your reports.

## 2. Weekly visitor report by email

In GA4: **Reports → Acquisition → Traffic acquisition** → top-right **Share this report → Schedule email** → set **Frequency: Weekly** and add the recipients.
Only GA admins can schedule emails, and a schedule lasts up to 12 months — renew it once a year.

## 3. Connect the enquiry form

By default the form opens the visitor's email app addressed to `sales@sensorise.net`.
To receive enquiries directly, set `ENQUIRY_ENDPOINT` in `assets/script.js` to your form backend URL
(your CRM webhook, Formspree, or your own API). The form sends JSON with:
`name, email, company, phone, usecase, quantity, message, page`.

## 4. Connect the whistleblower form (required before going live)

The whistleblower form must post to a **secure** backend so reports stay anonymous.
Set `WHISTLEBLOWER_ENDPOINT` in `assets/script.js`. It sends `multipart/form-data` with
`type, date, description, evidence` (files). Until it's set, the form shows a notice pointing to legal@sensorise.net.

## 5. The homepage globe

The dotted globe is drawn in `assets/script.js` (section 12) with no extra libraries.
Partner operator cards and their positions are set in the `ops` list there; logos load from the image CDN.

## 6. Before going live – please check

- **Download brochure:** the button on Intelligent Villages links to the old page. Add the brochure PDF to `assets/uploads/` and update the link.
- **Leader photos:** the About page shows initials on coloured panels. Swap in photos if you'd like.
- **Globe animation:** the "Active network" card and highlighted operator card are an illustration of over-the-air switching, not live data.
- **Images** load from your existing Bubble image CDN. If you stop using Bubble, download them into `assets/` and update the URLs.
- **Legal pages** contain the exact text from the live site. Note that the Privacy and Refund policies name "Sensorise Mobility Solutions" as the company.
- After launch, submit `https://sensorise.net/sitemap.xml` in Google Search Console.
Updated 4 Dec.

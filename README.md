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

### One-time setup (in Netlify)
The site's repository is **github.com/dhirajpandey-dev/Dhiraj-Pandey**, linked to the Netlify project **sensorise**.
1. **Turn on logins.** In the project, open **Manage** and search "Identity" in *Find a setting*. Click **Enable Identity**, then set **Registration** to **Invite only**.
2. **Let logins publish.** In the Identity settings, under **Services → Git Gateway**, click **Enable Git Gateway**.
3. **Create logins.** Open the **Identity** tab → **Invite users** → enter each team member's email. They receive an email, click the link, choose a password, and land in the admin portal. To remove someone, open their name in the Identity list and delete the user.
4. **Email form submissions.** In **Project configuration → Notifications → Emails and webhooks → Form submission notifications**, click **Add notification → Email notification** three times:
   - Form **job-application** → **hr@sensorise.net**
   - Form **whistleblower** → **hr@sensorise.net**
   - Form **enquiry** → **sales@sensorise.net**
   Emails come from formresponses@netlify.com, so ask IT to allow that address (check spam the first time). Every submission is also kept in **Forms** in Netlify.

### Day-to-day use (for editors)
1. Go to **sensorise.net/admin** (or sensorise.netlify.app/admin) and log in with your email and password.
2. Choose **Careers – Job openings** or **Press – Media & Insights**, then *New*.
3. Fill in the fields, add photos (drag and drop), and check the preview on the right.
4. Click *Save*, then set the status to *Ready* and click **Publish**. The site updates in about a minute.
5. To take a job down, open it and set **Status → Closed**, then publish.

### Fix, hide, delete or repost a job or news post
- **Fix a mistake:** open the post, correct it, click *Save*, then **Publish** again. The live page updates in about a minute, with no need to delete it.
- **Hide without deleting:** jobs → set **Status → Closed**; news → turn on **Hide from website**. Publish. Turn it back on/Open any time to repost it.
- **Delete for good:** open the post and use the menu next to *Publish* (top right) → **Delete published entry**. For a post that was never published, use **Delete unpublished entry** (or *Delete changes* to drop only your latest edits).
- **Repost:** create a *New* entry (or open the old one, change the date, and publish).

### Repeat job applications (automatic)
- The Careers form allows **one application per person per position**. A person is recognised by their **email address or phone number**, so changing only one of them does not get round it. Applying for a *different* position is allowed.
- When someone tries to apply again, the form stops them and says they have already applied, with the date. HR does not receive the repeat.
- As a backstop (for example if someone submits by other means), a server function checks every application after it arrives and moves repeats to the form's **Spam** tab in *Netlify → Forms → job-application*. To turn this on, create a token in *Netlify → User settings → Applications → Personal access tokens → New access token* and add it under *Site configuration → Environment variables* as `NETLIFY_AUTH_TOKEN`, then redeploy. Without the token, repeats are still blocked at the form and are logged in *Logs → Functions*.
- If a repeat was genuine, open the Spam tab and mark it **Verified**; it will not be flagged again.
- The rule lasts **180 days** per position. To change this, add an environment variable `APPLY_COOLDOWN_DAYS` (for example `365`).
- Emails and phone numbers are stored only as one-way codes (hashes) in Netlify Blobs, not as readable text.

### Notes
- Your 25 existing news items were moved into `content/news/` so everything is managed in one place. Most only have a title and summary; open them in the admin to add full stories or photos.
- `content/careers/` contains one **example job** (set to Closed, so it does not show on the site). Use it as a template, then delete it.
- Optional: to give the portal its own address (for example `cms.sensorise.net`), add it as a domain alias in Netlify; the admin then also works at `cms.sensorise.net/admin`.
- Netlify Forms has monthly limits on submissions and uploaded file storage that depend on your Netlify plan; check *Netlify → Forms → Usage*. The Careers form accepts CVs up to 5 MB.
- `netlify.toml` also redirects the old Bubble page addresses (for example `/products/qo-sim`) to the new pages, so existing links and Google rankings keep working.

## Website photos (assets/img)
All photos on the pages come from `assets/img/`. To change one, upload your own photo to that folder on GitHub with exactly the same file name (see `assets/img/README.md` for the list). Any size works; Netlify resizes and crops it automatically. If a file is missing, the original stock photo is shown instead.

## 1. Turn on Google Analytics (5 minutes)

1. Go to https://analytics.google.com → **Admin** → **Create** → **Property** and name it "Sensorise".
2. Choose **Web**, enter `sensorise.net`, and create the data stream.
3. Copy the **Measurement ID** (looks like `G-AB12CD34EF`).
4. On GitHub, open `assets/site-config.js`, click the pencil (Edit), replace `G-XXXXXXXXXX` with your ID (keep the quotes), and click **Commit changes**.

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

## 3. Enquiry form
Connected to Netlify Forms (form name **enquiry**). Every enquiry is saved in **Netlify → Forms → enquiry** and emailed to sales@sensorise.net (see step 4 of the CMS setup). Fields: `name, email, company, phone, usecase, quantity, message, page`.

## 4. Whistleblower form
Connected to Netlify Forms (form name **whistleblower**) and emailed to hr@sensorise.net. Fields: `type, date, description, evidence` (one file, up to 8 MB). The form asks for no name or contact details. Note: like any website, Netlify records the sender's IP address with each submission; it is visible only to people with access to the Netlify account, so keep that access limited.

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

  

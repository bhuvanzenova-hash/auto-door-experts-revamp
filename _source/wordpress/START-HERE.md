# The Auto Door Experts: WordPress website

| In this folder | What it is |
|---|---|
| `website/` | The complete website: WordPress 7.2, the theme, every photo, and a `wp-config.php` to fill in |
| `database/1-autodoor-database.sql` | The finished site's database: every page, article, menu and setting |
| `database/2-create-admin.sql` | Creates your login after the database import |
| `autodoor.zip` | The theme on its own, for a WordPress that is already running. It also contains every page, article and photo. |

The theme needs WordPress 6.4 or newer and PHP 7.4 or newer. No paid plugins, no Elementor.

- **WordPress already running?** Use Option A.
- **Empty hosting?** Use Option B.

## Before you start

Set this up as a fresh WordPress site rather than copying an old one. If you do reuse an existing site, have the host scan it for malware first, change every WordPress, hosting and FTP password, and remove any users you do not recognise.

## Option A: upload the theme (recommended, about 5 minutes)

1. **Appearance > Themes > Add New > Upload Theme**. Choose `autodoor.zip`, install and activate.
2. Open **Appearance > Set up website** and press the button. It takes one to three minutes. Keep the tab open.
3. Done. Every page, article, photo and menu is in place.

On a site that already has content:

- Take a full backup first, and try it on a staging copy.
- A page that already uses the same address becomes a draft with "(old)" in its name.
- Articles with the same address are left as they are, and so is a published privacy policy.
- Nothing is deleted.

If the upload is refused for being too large, ask the host to raise the upload limit to 64 MB, or unzip `autodoor.zip` into `wp-content/themes/` using the hosting file manager.

## Option B: upload the complete website and its database

For empty hosting. Every table starts with `ade_`, so the import does not change tables that are already there.

1. In the hosting panel, create an empty MySQL database and a database user. Write down the database name, username, password and host.
2. Upload everything **inside** `website/` to the web folder (usually `public_html`). Include the hidden file `.htaccess`.
3. In phpMyAdmin, open the new database and import `database/1-autodoor-database.sql`.
4. Open `database/2-create-admin.sql` in a text editor. Fill in the site address, username, email and password at the top. Save it, then import it.
5. Open `wp-config.php` in the web folder. Fill in the database name, username, password and host. Replace the eight "put your unique phrase here" lines with the ones from https://api.wordpress.org/secret-key/1.1/salt/. Leave `$table_prefix = 'ade_';` as it is.
6. Log in at `your-site/wp-admin/`, then go to **Settings > Permalinks** and press **Save**.
7. Delete your edited copy of `2-create-admin.sql`. It contains your password.

Already have a fresh WordPress and only want the database? Copy `website/wp-content/themes/autodoor` and `website/wp-content/uploads` into it, follow steps 3 to 7, and set the table prefix in its own `wp-config.php` to `ade_`.

## After either option

- [ ] **Email.** Install an SMTP plugin (WP Mail SMTP or FluentSMTP) and connect a real mailbox. Many hosts drop email sent without one.
- [ ] **Test the form four times**, once for each service, and check each inbox.
- [ ] **Settings > Reading**: untick "Discourage search engines" when the site is ready for the public. Option B starts with it ticked.
- [ ] Add a security plugin and turn on two-step login.
- [ ] **Heading font.** Headings are set in Lazzer, a paid font from Displaay (displaay.net). Buy a web licence and copy its `.woff2` files into `wp-content/themes/autodoor/assets/fonts/lazzer/`, named like `Lazzer-Bold.woff2`. The theme finds them by itself. Until then headings use Sofia Sans Condensed, which looks close.
- [ ] **Photos.** Most people-and-building photos were made with an AI image tool to show the kind of shot each section needs. Swap in real photos of your team and your jobs when you have them: **Media**, then **Replace**, or edit the page. Keep them landscape, at least 1500 pixels wide. The five door-type pictures on New doors are 3D renders of real door types.
- [ ] **Check the promises.** Read the New doors, Servicing, Spare parts, Breakdowns and About pages once and make sure every promise matches how you work (for example "price before parts" and "compliance certificate at handover"). Change any that do not.
- [ ] **Facts on the home page** come from ABS (Survey of Disability, Ageing and Carers 2022), NSW Government 2024 population projections and PwC Australia (The Benefit of Design for Everyone, 2019). They live in `inc/facts.php`. Check them once a year.
- [ ] **Speed.** The theme saves finished pages and reuses them, so nothing needs setting up. If the host offers its own page cache (LiteSpeed, Nginx or Cloudflare), turn it on too: it answers before WordPress even starts. Ask for HTTP/2, compression and long browser caching for images.

## Changing things

| To change | Go to |
|---|---|
| Words and photos | **Pages**, then edit. What you see in the editor is what visitors see. |
| Phone number and department emails | **Appearance > Customize > Contact details** |
| Logo | **Appearance > Customize > Site Identity** |
| Menus | **Appearance > Menus** |
| Enquiries from the form | **Enquiries** in the left menu |
| Form questions and answers | `inc/quote.php`, at the top |
| Door names, descriptions and showcase text | `inc/doors.php`, at the top |
| Door showcase photos | `assets/img/doors/` |
| NSW facts on the home page | `inc/facts.php` |
| Door drawings | `inc/door-icons.php` |
| Colours | `assets/css/site.css`, at the top |

The contact form appears on every page by itself. To place it somewhere else on a page, add `[autodoor_quote]`. The walk-in 3D courtyard is `[autodoor_showroom]`, the opening picture is `[autodoor_hero]`, the door showcase is `[autodoor_styles]`, and the NSW facts are `[autodoor_facts]`.

## Where each enquiry goes

| Service chosen | Emailed to |
|---|---|
| Repair a door | service@theautodoorexperts.com.au |
| A new door | sales@theautodoorexperts.com.au |
| Regular servicing | maintenance@theautodoorexperts.com.au |
| Spare parts | spareparts@theautodoorexperts.com.au |

Each one is also saved in the dashboard, with a note if the email could not be sent.

Name, postcode and phone are required. The phone must be an Australian mobile (04) or a NSW landline (02). To accept other numbers, change the rule in two places: `autodoor_clean_phone()` in `inc/quote.php` and `phone` in `assets/js/site.js`.

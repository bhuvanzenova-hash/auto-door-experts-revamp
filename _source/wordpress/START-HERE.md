# The Auto Door Experts: WordPress website

| File | What it is |
|---|---|
| `autodoor.zip` | The WordPress theme. It also contains every page, article and photo. |
| `database/1-autodoor-database.sql` | The finished site as a database |
| `database/2-create-admin.sql` | Creates your login after a database import |
| `database/uploads.zip` | The photos that go with the database |

Needs WordPress 6.4 or newer and PHP 7.4 or newer. No paid plugins, no Elementor.

**Use Option A unless your host or developer asks for database files.**

## Before you start

Set this up as a fresh WordPress site rather than copying an old one. If you do reuse an existing site, have the host scan it for malware first, change every WordPress, hosting and FTP password, and remove any users you do not recognise.

## Option A: upload the theme (recommended, about 5 minutes)

1. **Appearance > Themes > Add New > Upload Theme**. Choose `autodoor.zip`, install and activate.
2. Open **Appearance > Set up website** and press the button. It takes about a minute.
3. Done. Every page, article, photo and menu is in place.

On a site that already has content:

- Take a full backup first, and try it on a staging copy.
- A page that already uses the same address becomes a draft with "(old)" in its name.
- Articles with the same address are left as they are, and so is a published privacy policy.
- Nothing is deleted.

If the upload is refused for being too large, ask the host to raise the upload limit to 32 MB, or unzip `autodoor.zip` into `wp-content/themes/` using the hosting file manager.

## Option B: import the database

For a new, empty site. Every table starts with `ade_`, so the import does not change tables that are already there.

1. Create a database and upload the WordPress files as usual.
2. In phpMyAdmin, import `1-autodoor-database.sql`.
3. Open `2-create-admin.sql` in a text editor. Fill in the site address, username, email and password at the top. Save it, then import it.
4. In `wp-config.php`, set your database details and change the prefix line to `$table_prefix = 'ade_';`
5. Unzip `autodoor.zip` into `wp-content/themes/`.
6. Unzip `uploads.zip` into `wp-content/`, so you have `wp-content/uploads/2026/12/`.
7. Log in, then go to **Settings > Permalinks** and press **Save**.

## After either option

- [ ] **Email.** Install an SMTP plugin (WP Mail SMTP or FluentSMTP) and connect a real mailbox. Many hosts drop email sent without one.
- [ ] **Test the form four times**, once for each service, and check each inbox.
- [ ] **Settings > Reading**: untick "Discourage search engines" when the site is ready for the public. Option B starts with it ticked.
- [ ] Add a security plugin and turn on two-step login.

## Changing things

| To change | Go to |
|---|---|
| Words and photos | **Pages**, then edit. What you see in the editor is what visitors see. |
| Phone number and department emails | **Appearance > Customize > Contact details** |
| Logo | **Appearance > Customize > Site Identity** |
| Menus | **Appearance > Menus** |
| Enquiries from the form | **Enquiries** in the left menu |
| Form questions and answers | `inc/quote.php`, at the top |
| Door names and descriptions | `inc/doors.php`, at the top |
| Colours | `assets/css/site.css`, at the top |

The contact form appears on every page by itself. To place it somewhere else on a page, add `[autodoor_quote]`. The 3D doors are `[autodoor_doors]`, and the door comparison is `[autodoor_styles]`.

## Where each enquiry goes

| Service chosen | Emailed to |
|---|---|
| Repair a door | service@theautodoorexperts.com.au |
| A new door | sales@theautodoorexperts.com.au |
| Regular servicing | maintenance@theautodoorexperts.com.au |
| Spare parts | spareparts@theautodoorexperts.com.au |

Each one is also saved in the dashboard, with a note if the email could not be sent.

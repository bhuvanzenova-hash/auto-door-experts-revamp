"""Builds auto-door-wordpress.zip: a complete website, its database and the theme on its own.

Usage: package.py <official wordpress-x.y.zip> <uploads.zip> <output.zip>
Run it after refreshing database/1-autodoor-database.sql from a fresh WordPress of the same version.
"""
import io, os, re, sys, zipfile

core, uploads, out = sys.argv[1:4]
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
TOP = 'auto-door-wordpress/'
STORED = ('.webp', '.png', '.jpg', '.jpeg', '.gif', '.mp4', '.woff2', '.zip')

HTACCESS = """# Keep pictures, films and fonts in the visitor's browser, and send text compressed.
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/webp "access plus 6 months"
ExpiresByType image/png "access plus 6 months"
ExpiresByType image/jpeg "access plus 6 months"
ExpiresByType video/mp4 "access plus 6 months"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType text/javascript "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>

# BEGIN WordPress
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
RewriteBase /
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>
# END WordPress
"""

def put(z, name, data):
    z.writestr(zipfile.ZipInfo(name, (2026, 12, 20, 12, 0, 0)), data, zipfile.ZIP_STORED if name.lower().endswith(STORED) else zipfile.ZIP_DEFLATED)

def theme_files():
    root = os.path.join(HERE, 'autodoor')
    for d, dirs, files in os.walk(root):
        dirs[:] = sorted(x for x in dirs if not x.startswith('.'))
        for f in sorted(files):
            if not f.startswith('.'):
                p = os.path.join(d, f)
                yield 'autodoor/' + os.path.relpath(p, root), open(p, 'rb').read()

theme, read = list(theme_files()), lambda p: open(os.path.join(HERE, p), 'rb').read()
with zipfile.ZipFile(out, 'w') as z:
    put(z, TOP + 'START-HERE.md', read('START-HERE.md'))
    for f in ('1-autodoor-database.sql', '2-create-admin.sql'):
        put(z, TOP + 'database/' + f, read('database/' + f))
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as t:
        for n, d in theme:
            put(t, n, d)
    put(z, TOP + 'autodoor.zip', buf.getvalue())
    site = TOP + 'website/'
    with zipfile.ZipFile(core) as c:
        for i in c.infolist():
            if not i.is_dir():
                put(z, site + i.filename.split('/', 1)[1], c.read(i))
        conf = c.read('wordpress/wp-config-sample.php').decode()
    conf, n = re.subn(r"\$table_prefix\s*=\s*'wp_';", "$table_prefix = 'ade_';", conf)
    assert n == 1, 'table prefix line not found'
    put(z, site + 'wp-config.php', conf)
    put(z, site + '.htaccess', HTACCESS)
    for n, d in theme:
        put(z, site + 'wp-content/themes/' + n, d)
    with zipfile.ZipFile(uploads) as u:
        for i in u.infolist():
            if not i.is_dir():
                put(z, site + 'wp-content/' + i.filename, u.read(i))
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    print(len(z.namelist()), 'files,', round(os.path.getsize(out) / 1e6, 1), 'MB, theme alone', round(len(buf.getvalue()) / 1e6, 1), 'MB')

# The Auto Door Experts

The website preview is at the top level. Open `index.html`, or deploy this folder as a static site. The preview's form sends nothing and says so.

The real site is a WordPress theme:

| Folder | What it is |
|---|---|
| `_source/wordpress/START-HERE.md` | How to install it |
| `_source/wordpress/autodoor/` | The theme, with every page, article and photo |
| `_source/wordpress/database/` | The finished site as SQL |
| `_source/wordpress/src/`, `tools/` | 3D door source and build scripts |
| `_source/src/blog/`, `_source/images/` | Original articles and photos |
| `_source/archive-2026-11/` | The November design and Elementor templates |

The preview pages are exported from WordPress, so do not edit them by hand. Change the theme, then export again:

1. `python3 _source/wordpress/tools/build-content.py` after changing page text in that file
2. `node _source/wordpress/tools/build-js.mjs` after changing the 3D doors
3. `node _source/wordpress/tools/export-static.mjs http://your-local-wordpress .`

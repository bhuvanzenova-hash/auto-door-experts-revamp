# The Auto Door Experts

The website preview is at the top level. Open `index.html`, or deploy this folder as a static site. The preview's form sends nothing and says so.

The real site is a WordPress theme:

| Folder | What it is |
|---|---|
| `_source/wordpress/START-HERE.md` | How to install it |
| `_source/wordpress/autodoor/` | The theme, with every page, article and photo |
| `_source/wordpress/database/` | The finished site as SQL |
| `_source/wordpress/tools/` | Build scripts |
| `_source/showroom/` | Blender source for the hero and the 3D courtyard |
| `_source/src/blog/`, `_source/images/` | Original articles and photos |
| `_source/archive-2026-11/` | The November design and Elementor templates |

The preview pages are exported from WordPress, so do not edit them by hand. Change the theme, then export again:

1. `python3 _source/wordpress/tools/build-content.py` after changing page text in that file
2. `_source/showroom/render-all.sh`, then `python3 _source/showroom/pack.py renders hero tour court`, after changing the 3D scene
3. `node _source/wordpress/tools/export-static.mjs http://your-local-wordpress .`
4. `python3 _source/wordpress/tools/package.py wordpress-7.2.zip uploads.zip auto-door-wordpress.zip` to build the complete zip

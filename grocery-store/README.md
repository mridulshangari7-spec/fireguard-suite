# FreshMart – Grocery Store (Django + Tailwind)

Stack: Python, Django, HTML, CSS (Tailwind via CDN), JavaScript.

## Features
- Consistent animated design on every page: Anton headings, saturated page colours that morph between pages, grain, white panels
- Home (3D hero carousel, aisles, fresh picks), Shop page (category chips, search, sort), product pages with related items
- Motion: page fade, scroll reveal, 3D card tilt, product-flies-to-cart, marquee, confetti on order success
- Session-based cart (AJAX "Add" button), stock-aware quantities
- Checkout (cash on delivery), order confirmation, order history for logged-in users
- Signup / login / logout
- Django admin for managing categories, products, stock and order status

## Run
```bash
cd grocery-store
pip install -r requirements.txt
python manage.py migrate
python manage.py seed            # sample products (safe to re-run after updates)
python manage.py createsuperuser # for /admin/
python manage.py runserver
```
Open http://127.0.0.1:8000/ (admin at /admin/). Run tests: `python manage.py test`.

## Hero carousel
The home page opens with a full-screen 4-slide carousel of real 3D grocery characters
(apple, broccoli, bread, milk) built procedurally with three.js and shown with pointer-follow rotation.
Files: `templates/store/_hero.html`, `static/js/hero.js` (carousel), `static/js/hero3d.js` (3D models),
`static/css/hero.css`, `static/js/vendor/` (three.js, MIT). Slide data lives in `HERO_SLIDES` in `store/views.py`.
If WebGL is unavailable the page falls back to flat Twemoji SVGs in `static/img/hero/` (CC-BY 4.0).

## Design system (minimal editorial)
White pages, soft grey tiles, lowercase Inter, photo-led category panels with vertical names and pill buttons.
Category panel backgrounds: drop `static/media/categories/<slug>.mp4` (video) or `static/img/categories/<slug>.jpg` (photo);
`python tools/fetch_photos.py --categories` downloads free photos. Without either, a colour gradient with product artwork is shown.

`static/css/theme.css` (colours, buttons, panels, cards, motion) and `static/js/app.js` (page transitions, reveal, tilt, cart animation).
Each page sets its accent colour with `{% block accent %}`; categories carry their own `color` (editable in admin).
After pulling updates run `python manage.py migrate` and `python manage.py seed`.

## Hosting
See `DEPLOY.md` for free hosting on PythonAnywhere.

## Real product photos
The site shows a real photo for a product when `static/img/products/<slug>.jpg` exists (artwork otherwise);
uploading an image in `/admin/` also works locally. To download free-licensed photos from Wikimedia Commons
(with credits shown at `/credits/`), run on a computer with internet:
```bash
python tools/fetch_photos.py
```
then commit the new files in `static/img/` and push, so the hosted site redeploys with them.

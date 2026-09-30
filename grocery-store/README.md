# FreshMart – Grocery Store (Django + Tailwind)

Stack: Python, Django, HTML, CSS (Tailwind via CDN), JavaScript.

## Features
- Product catalogue with categories, search, product pages
- Session-based cart (AJAX "Add" button), stock-aware quantities
- Checkout (cash on delivery), order confirmation, order history for logged-in users
- Signup / login / logout
- Django admin for managing categories, products, stock and order status

## Run
```bash
cd grocery-store
pip install -r requirements.txt
python manage.py migrate
python manage.py seed            # sample products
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

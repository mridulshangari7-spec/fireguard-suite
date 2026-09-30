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
The home page opens with a full-screen 4-slide product carousel (`templates/store/_hero.html`,
`static/js/hero.js`, `static/css/hero.css`; slide data in `HERO_SLIDES` in `store/views.py`).
Graphics in `static/img/hero/` are Twemoji SVGs (CC-BY 4.0). To use real 3D-rendered product images,
drop PNGs in `static/img/hero/` and point each slide's `image` at them.

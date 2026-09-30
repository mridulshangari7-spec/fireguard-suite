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

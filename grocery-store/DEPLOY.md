# Hosting FreshMart on PythonAnywhere (free)

Why PythonAnywhere: free, no credit card, keeps the SQLite database and uploaded images (free tiers on
Render/Railway wipe the disk on restart). Your site will be `https://<username>.pythonanywhere.com`.

## 1. Get the code
1. Create a free "Beginner" account at https://www.pythonanywhere.com.
2. Dashboard → **Consoles → Bash**, then run (replace nothing if the repo is public):
```bash
git clone https://github.com/mridulshangari7-spec/fireguard-suite.git
cd fireguard-suite && git checkout claude/grocery-store-project-od797j
cd grocery-store
python3.12 -m venv ~/venv && source ~/venv/bin/activate
pip install -r requirements.txt
```
(If the repo is private, make it public for now, or clone with a GitHub personal access token.)

## 2. Prepare the database and static files
```bash
python manage.py migrate
python manage.py seed
python manage.py createsuperuser
python manage.py collectstatic --noinput
python -c "import secrets; print(secrets.token_urlsafe(50))"   # copy this output for step 3
```

## 3. Create the web app
**Web tab → Add a new web app → Manual configuration → Python 3.12**, then set:
- **Virtualenv:** `/home/<username>/venv`
- **Static files:** `/static/` → `/home/<username>/fireguard-suite/grocery-store/staticfiles`
  and `/media/` → `/home/<username>/fireguard-suite/grocery-store/media`
- **WSGI configuration file** – replace everything with:
```python
import os, sys
path = '/home/<username>/fireguard-suite/grocery-store'
if path not in sys.path:
    sys.path.insert(0, path)
os.environ['DJANGO_SETTINGS_MODULE'] = 'config.settings'
os.environ['DEBUG'] = '0'
os.environ['SECRET_KEY'] = 'PASTE-THE-LONG-RANDOM-STRING-HERE'
os.environ['ALLOWED_HOSTS'] = '<username>.pythonanywhere.com'
os.environ['CSRF_TRUSTED_ORIGINS'] = 'https://<username>.pythonanywhere.com'
from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```
Click the green **Reload** button and open `https://<username>.pythonanywhere.com`. Admin: `/admin/`.

## Updating later
```bash
cd ~/fireguard-suite && git pull && cd grocery-store && source ~/venv/bin/activate
python manage.py migrate && python manage.py collectstatic --noinput
```
then press **Reload** on the Web tab.

## Notes
- Visitors need internet: Tailwind and Google Fonts load from their CDNs in the browser.
- Free accounts must press "Run until 3 months from today" on the Web tab now and then, or the site expires.
- Settings read `DEBUG`, `SECRET_KEY`, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS` from environment variables;
  with none set the project runs in local development mode.

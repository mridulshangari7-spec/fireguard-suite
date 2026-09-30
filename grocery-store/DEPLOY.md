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

---

# Alternative: Render.com (connects straight to GitHub, works with private repos)

Free plan caveats: the site sleeps after ~15 min idle (first visit takes ~50 s to wake), and the SQLite
database is reset on every restart/deploy (sample products are re-created; new orders are lost). Fine for a demo.

1. Sign up at https://render.com with your GitHub account and allow access to the `fireguard-suite` repo.
2. **New → Blueprint** → choose `fireguard-suite`. Render reads `render.yaml` (branch `claude/grocery-store-project-od797j`).
3. When asked, enter a value for `DJANGO_SUPERUSER_PASSWORD` (your admin password), then **Apply**.
4. Wait for the build to finish (~5 min). Your site is at `https://freshmart-xxxx.onrender.com`; admin is at `/admin/`
   (username `admin`).

Manual setup instead of a Blueprint: **New → Web Service**, Root Directory `grocery-store`, Build Command `./build.sh`,
Start Command `gunicorn config.wsgi`, and set env vars `DEBUG=0`, `SECRET_KEY`, `PYTHON_VERSION=3.12.3`,
`DJANGO_SUPERUSER_USERNAME`, `DJANGO_SUPERUSER_EMAIL`, `DJANGO_SUPERUSER_PASSWORD`.

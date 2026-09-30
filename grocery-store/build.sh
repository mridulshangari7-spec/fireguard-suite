#!/usr/bin/env bash
# Render build step: install, collect static files, create the database, load sample data, create admin.
set -o errexit
pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate --noinput
python manage.py seed
python manage.py createsuperuser --noinput || true   # uses DJANGO_SUPERUSER_* env vars; ignored if it already exists

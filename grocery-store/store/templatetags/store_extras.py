from functools import lru_cache

from django import template
from django.contrib.staticfiles import finders
from django.templatetags.static import static
from django.utils.html import format_html

register = template.Library()


@lru_cache(maxsize=None)
def _emoji_url(emoji):
    code = '-'.join(f'{ord(c):x}' for c in emoji if ord(c) != 0xFE0F)
    path = f'img/emoji/{code}.svg'
    return static(path) if code and finders.find(path) else ''


def photo_url(slug):
    """Real photo for a product slug, if one was added to static/img/products/ (not cached: files may be added later)."""
    path = f'img/products/{slug}.jpg'
    return static(path) if finders.find(path) else ''


@register.filter
def emoji_src(emoji):
    return _emoji_url(emoji or '')


@register.simple_tag
def art(obj, css=''):
    """Sharp product/category artwork: uploaded image, else Twemoji SVG, else plain emoji text."""
    if getattr(obj, 'image', None):
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', obj.image.url, css)
    photo = ''
    if hasattr(obj, 'price'):                        # Product
        photo = photo_url(obj.slug)
    elif hasattr(obj, 'products'):                   # Category: use a photo of one of its products
        for p in obj.products.filter(is_active=True).order_by('name')[:12]:
            photo = photo_url(p.slug)
            if photo:
                break
    if photo:
        return format_html('<img src="{}" alt="{}" class="{} photo" loading="lazy" draggable="false">', photo, getattr(obj, 'name', ''), css)
    url = _emoji_url(obj.emoji)
    if url:
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', url, css)
    return format_html('<span class="emoji-fallback {}">{}</span>', css, obj.emoji)

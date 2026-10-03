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
    """(url, kind) of a real photo in static/img/products/: transparent cut-out PNG first, else JPEG. Not cached (files may be added later)."""
    for ext, kind in (('png', 'cutout'), ('jpg', 'photo')):
        path = f'img/products/{slug}.{ext}'
        if finders.find(path):
            return static(path), kind
    return '', ''


@register.filter
def emoji_src(emoji):
    return _emoji_url(emoji or '')


@register.simple_tag
def art(obj, css=''):
    """Sharp product/category artwork: uploaded image, else Twemoji SVG, else plain emoji text."""
    if getattr(obj, 'image', None):
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', obj.image.url, css)
    photo, kind = '', ''
    if hasattr(obj, 'price'):                        # Product
        photo, kind = photo_url(obj.slug)
    elif hasattr(obj, 'products'):                   # Category: use a photo of one of its products
        for p in obj.products.filter(is_active=True).order_by('name')[:12]:
            photo, kind = photo_url(p.slug)
            if photo:
                break
    if photo:
        return format_html('<img src="{}" alt="{}" class="{} {}" loading="lazy" draggable="false">', photo, getattr(obj, 'name', ''), css, kind)
    url = _emoji_url(obj.emoji)
    if url:
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', url, css)
    return format_html('<span class="emoji-fallback {}">{}</span>', css, obj.emoji)


@register.simple_tag
def category_media(cat):
    """Background media for a category panel: static/media/categories/<slug>.mp4, else static/img/categories/<slug>.jpg."""
    out = {'video': '', 'photo': ''}
    for key, path in (('video', f'media/categories/{cat.slug}.mp4'), ('photo', f'img/categories/{cat.slug}.jpg')):
        if finders.find(path):
            out[key] = static(path)
    return out

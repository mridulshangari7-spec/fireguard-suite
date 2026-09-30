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


@register.filter
def emoji_src(emoji):
    return _emoji_url(emoji or '')


@register.simple_tag
def art(obj, css=''):
    """Sharp product/category artwork: uploaded image, else Twemoji SVG, else plain emoji text."""
    if getattr(obj, 'image', None):
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', obj.image.url, css)
    url = _emoji_url(obj.emoji)
    if url:
        return format_html('<img src="{}" alt="" class="{}" draggable="false">', url, css)
    return format_html('<span class="emoji-fallback {}">{}</span>', css, obj.emoji)

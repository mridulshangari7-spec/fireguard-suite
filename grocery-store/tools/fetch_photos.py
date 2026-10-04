#!/usr/bin/env python3
"""Download REAL, freely licensed product photos from Wikimedia Commons.

Run on a computer with internet, from the grocery-store folder:
    python tools/fetch_photos.py            # fetch photos for every product that has none yet
    python tools/fetch_photos.py --force    # re-download everything
    python tools/fetch_photos.py apple milk # only these products
    python tools/fetch_photos.py --remove avocado  # delete a product's photo (site shows its artwork again)
    python tools/fetch_photos.py --remove --categories snacks  # delete a category background photo
    python tools/fetch_photos.py --list milk    # show the choices for a product
    python tools/fetch_photos.py --why spinach  # explain why results were accepted / rejected
    python tools/fetch_photos.py --categories   # only the big category background photos for the home page
    python tools/fetch_photos.py --pick 3 milk  # use choice number 3

What it does
  * searches Commons for each product, keeping only photos licensed CC0 / public domain / CC BY / CC BY-SA
    (no "NC"/"ND"), skipping anything categorised as AI-generated;
  * tries up to 6 photos per product and prefers one with a plain white background, removes that background and saves a
    transparent PNG cut-out to static/img/products/<slug>.png (the "quick-commerce" look the site shows on a soft tile);
    if none has a clean background it saves a square JPEG instead (<slug>.jpg);
  * for apple/broccoli/bread/milk the cut-out is also used for the home hero (static/img/hero/photo_<name>.png);
  * writes static/img/products/credits.json, which feeds the site's "Photo credits" page (required by CC BY).
Always look at the results; delete any photo you don't like and re-run, or drop in your own <slug>.jpg.
"""
import argparse
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_DIR = ROOT / 'static' / 'img' / 'products'
HERO_DIR = ROOT / 'static' / 'img' / 'hero'
API = 'https://commons.wikimedia.org/w/api.php'
UA = 'FreshMartCollegeProject/1.0 (student project; https://github.com/mridulshangari7-spec)'

# slug -> (display name, search queries tried in order)
PRODUCTS = {
    'apple': ('Apple', ['red apple white background', 'apple fruit isolated']),
    'banana': ('Banana', ['bananas white background', 'banana fruit isolated']),
    'orange': ('Orange', ['orange fruit white background', 'oranges isolated']),
    'grapes': ('Grapes', ['grapes white background', 'bunch of grapes isolated']),
    'strawberry': ('Strawberry', ['strawberries white background', 'strawberry isolated']),
    'tomato': ('Tomato', ['tomato white background', 'tomatoes isolated']),
    'potato': ('Potato', ['potatoes white background', 'potato isolated']),
    'carrot': ('Carrot', ['carrots white background', 'carrot isolated']),
    'broccoli': ('Broccoli', ['broccoli white background', 'broccoli isolated']),
    'onion': ('Onion', ['onions white background', 'onion isolated']),
    'corn': ('Corn', ['sweet corn cob white background', 'corn on the cob isolated', 'maize cob', 'ear of corn']),
    'bread': ('Bread', ['loaf of bread white background', 'bread loaf isolated']),
    'croissant': ('Croissant', ['croissant white background', 'croissant isolated']),
    'cookies': ('Cookies', ['cookies white background', 'chocolate chip cookies']),
    'milk': ('Milk', ['glass of milk white background', 'milk bottle white background']),
    'cheese': ('Cheese', ['cheddar cheese block white background', 'cheese wedge white background', 'sliced cheese isolated', 'cheese white background']),
    'eggs': ('Eggs', ['eggs white background', 'chicken eggs isolated']),
    'butter': ('Butter', ['butter white background', 'block of butter']),
    'basmati-rice': ('Basmati rice', ['basmati rice pile white background', 'white rice grains white background', 'uncooked rice isolated', 'basmati rice']),
    'olive-oil': ('Olive oil', ['olive oil bottle white background', 'olive oil']),
    'honey': ('Honey', ['jar of honey white background', 'honey jar isolated']),
    'coffee': ('Coffee', ['coffee beans white background', 'coffee beans']),
    'mango': ('Mango', ['mango white background', 'mango fruit isolated']),
    'watermelon': ('Watermelon', ['watermelon white background', 'watermelon slice isolated']),
    'pineapple': ('Pineapple', ['pineapple white background', 'pineapple isolated']),
    'lemon': ('Lemon', ['lemon white background', 'lemons isolated']),
    'kiwi': ('Kiwi', ['kiwi fruit white background', 'kiwifruit isolated']),
    'peach': ('Peach', ['peach white background', 'peaches isolated']),
    'cherries': ('Cherries', ['cherries white background', 'cherry isolated']),
    'avocado': ('Avocado', ['avocado white background', 'avocado isolated']),
    'spinach': ('Spinach', ['spinach leaves white background', 'spinach isolated']),
    'capsicum': ('Capsicum', ['bell pepper white background', 'capsicum isolated']),
    'cucumber': ('Cucumber', ['cucumber white background', 'cucumber isolated']),
    'garlic': ('Garlic', ['garlic white background', 'garlic bulb isolated']),
    'mushroom': ('Mushroom', ['mushrooms white background', 'button mushroom isolated']),
    'brinjal': ('Brinjal', ['eggplant white background', 'aubergine isolated']),
    'green-chilli': ('Green chilli', ['green chilli white background', 'green chili pepper isolated']),
    'chocolate-cake': ('Chocolate cake', ['chocolate cake white background', 'chocolate cake slice isolated']),
    'cupcake': ('Cupcake', ['cupcake white background', 'cupcake isolated']),
    'ice-cream': ('Ice cream', ['ice cream cone white background', 'ice cream scoop isolated']),
    'paneer': ('Paneer', ['paneer white background', 'paneer cubes', 'cottage cheese cubes']),
    'salt': ('Salt', ['salt white background', 'sea salt isolated']),
    'noodles': ('Noodles', ['instant noodles white background', 'noodles isolated']),
    'spaghetti': ('Spaghetti', ['spaghetti pasta white background', 'dry spaghetti isolated']),
    'orange-juice': ('Orange juice', ['glass of orange juice white background', 'orange juice isolated']),
    'cold-drink': ('Cold drink', ['soft drink glass ice white background', 'cola glass isolated']),
    'green-tea': ('Green tea', ['cup of green tea white background', 'green tea isolated']),
    'coconut-water': ('Coconut water', ['coconut white background', 'coconut isolated']),
    'chocolate': ('Chocolate', ['chocolate bar white background', 'chocolate pieces isolated']),
    'candy': ('Candy', ['candy white background', 'hard candy isolated']),
    'popcorn': ('Popcorn', ['popcorn white background', 'popcorn isolated']),
    'peanuts': ('Peanuts', ['peanuts white background', 'peanuts isolated']),
}
# A photo's file name must contain one of these words for its product ...
REQUIRE = {
    'apple': ['apple'], 'banana': ['banana'], 'orange': ['orange', 'mandarin', 'citrus'], 'grapes': ['grape'],
    'strawberry': ['strawberr'], 'tomato': ['tomato'], 'potato': ['potato'], 'carrot': ['carrot'], 'broccoli': ['broccoli'],
    'onion': ['onion'], 'corn': ['corn', 'maize'], 'bread': ['bread', 'loaf'], 'croissant': ['croissant'],
    'cookies': ['cookie', 'biscuit'], 'milk': ['milk'], 'cheese': ['cheese'], 'eggs': ['egg'], 'butter': ['butter'],
    'basmati-rice': ['rice', 'basmati'], 'olive-oil': ['olive', 'oliwa', 'oliva', 'olio', 'aceite', 'huile'], 'honey': ['honey'], 'coffee': ['coffee'],
    'mango': ['mango'], 'watermelon': ['watermelon'], 'pineapple': ['pineapple'], 'lemon': ['lemon'], 'kiwi': ['kiwi'],
    'peach': ['peach'], 'cherries': ['cherr'], 'avocado': ['avocado'], 'spinach': ['spinach'], 'capsicum': ['capsicum', 'pepper'],
    'cucumber': ['cucumber'], 'garlic': ['garlic'], 'mushroom': ['mushroom'], 'brinjal': ['eggplant', 'aubergine', 'brinjal'],
    'green-chilli': ['chilli', 'chili', 'pepper'], 'chocolate-cake': ['cake'], 'cupcake': ['cupcake'], 'ice-cream': ['ice cream', 'icecream'],
    'paneer': ['paneer', 'cottage'], 'salt': ['salt'], 'noodles': ['noodle', 'ramen'], 'spaghetti': ['spaghetti', 'pasta'],
    'orange-juice': ['juice'], 'cold-drink': ['cola', 'soda', 'drink', 'ice'], 'green-tea': ['tea'], 'coconut-water': ['coconut'],
    'chocolate': ['chocolate'], 'candy': ['candy', 'candies', 'sweet'], 'popcorn': ['popcorn'], 'peanuts': ['peanut'],
}
# ... and must NOT contain these (busy scenes, people, other foods, old/historic pictures).
AVOID = ['sandwich', 'jelly', 'peanut', 'child', 'women', 'woman', 'girl', 'boy', 'people', 'man', 'cow', 'farm', 'market',
         'shop', 'bottles', 'alcohol', 'wine', 'beer', 'bowl', 'plate', 'table', 'soup', 'sauce', 'cake', 'pie', 'recipe',
         'tree', 'flower', 'drawing', 'painting', 'illustration', 'diagram', 'map', 'historic', 'museum', 'mead', 'brewing',
         'grinding', 'slnsw', 'easter', 'dish', 'salad', 'pizza', 'burger', 'cheese', 'bread', 'egg', 'toast', 'butter', 'honey', 'milk']
AVOID_FOR = {'cheese': ['goat', 'thymus', 'thyme', 'cheeseburger'], 'basmati-rice': ['grano', 'integral', 'brown', 'macro', 'field', 'paddy', 'plant'],
             'cherries': ['blossom'], 'cold-drink': ['bottle']}
# never acceptable for any product: animals, kitchen tools, brands/logos, alcohol, people
HARD_AVOID = ['hamster', 'pet', 'dog', 'cat', 'bird', 'rabbit', 'animal', 'insect', 'insects', 'cricket', 'crickets', 'grasshopper', 'grasshoppers',
              'press', 'knife', 'spoon', 'fork', 'tool', 'machine', 'grinder', 'oreo', 'kinder', 'bueno', 'nutella', 'pepsi', 'kitkat', 'snickers',
              'cadbury', 'nestle', 'maggi', 'champagne', 'mimosa', 'alcohol', 'wine', 'beer', 'cocktail', 'whisky', 'vodka', 'navy', 'army', 'soldier',
              'sailor', 'specialist', 'chef', 'cook', 'kitten', 'kittens', 'kitty', 'puppy', 'puppies', 'tabby', 'bunny', 'horse', 'monkey',
              'squirrel', 'mouse', 'mice', 'duckling', 'seedling', 'sapling',
              'drawing', 'painting', 'painted', 'illustration', 'porcelain', 'vessel', 'engraving', 'lithograph', 'sketch', 'diagram', 'design',
              'museum', 'antique', 'vintage', 'historic', 'catalogue', 'catalog', 'poster', 'advertisement', 'person', 'people', 'woman', 'women', 'man', 'men', 'girl', 'boy', 'child', 'children']
AVOID_FOR.update({'watermelon': ['syrian', 'hamster'], 'butter': ['wooden', 'knife', 'peanut'], 'garlic': ['press'],
                  'candy': ['apple', 'caramel', 'peanuts'], 'chocolate': ['blue', 'mousse', 'cake'], 'avocado': ['pepper', 'peppers'],
                  'ice-cream': ['kinder', 'bueno'], 'orange-juice': ['croissant', 'baked', 'cafe', 'plate', 'cozy', 'bread'],
                  'avocado': ['plant', 'tree', 'leaf', 'leaves', 'flower', 'pepper'], 'cookies': ['oreo'], 'green-tea': ['dessert', 'desserts', 'strawberry', 'cups']})
NICE = ('white', 'isolated', 'cutout', 'background')    # plain-background shots are preferred (and can become hero cut-outs)
# Big background photos for the home-page category panels -> static/img/categories/<slug>.jpg
CATEGORIES = {
    'fruits': ('Fruits', ['fresh fruits assortment', 'fruit basket', 'assorted fresh fruit']),
    'vegetables': ('Vegetables', ['fresh vegetables assortment', 'vegetables basket', 'assorted fresh vegetables']),
    'dairy': ('Dairy', ['milk bottles dairy products', 'cheese and milk', 'dairy products']),
    'bakery': ('Bakery', ['fresh baked bread bakery', 'assorted breads', 'baked goods bakery']),
    'pantry': ('Pantry', ['pantry jars grains', 'spices in jars', 'dry goods pantry shelf']),
    'beverages': ('Beverages', ['fruit juice glasses', 'assorted fruit juices', 'smoothies glasses']),
    'snacks': ('Snacks', ['snacks assortment', 'chocolate pieces', 'popcorn bowl']),
}
CAT_REQUIRE = {'fruits': ['fruit'], 'vegetables': ['vegetable', 'veggie'], 'dairy': ['milk', 'dairy', 'cheese', 'yogurt', 'yoghurt'],
               'bakery': ['bread', 'bakery', 'baked', 'pastry', 'loaf', 'loaves', 'croissant'], 'pantry': ['pantry', 'jar', 'spice', 'grain', 'legume', 'rice'],
               'beverages': ['juice', 'smoothie', 'drink', 'beverage'], 'snacks': ['snack', 'chocolate', 'popcorn', 'chips', 'nuts']}
CAT_AVOID = ['market', 'stall', 'bar', 'sign', 'menu', 'poster', 'logo', 'blackboard', 'chalkboard', 'shop', 'store', 'supermarket']
PEOPLE = ('person', 'people', 'woman', 'women', 'man', 'men', 'girl', 'boy', 'child', 'children', 'portrait', 'logo', 'poster', 'menu')
HERO = {'apple': 'apple', 'broccoli': 'broccoli', 'bread': 'bread', 'milk': 'milk'}   # slug -> hero model name
AI_WORDS = ('ai-generated', 'ai generated', 'stable diffusion', 'midjourney', 'dall-e', 'dall·e', 'artificial intelligence art')


def api_get(params):
    url = API + '?' + urllib.parse.urlencode({**params, 'format': 'json'})
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def license_ok(name):
    n = (name or '').strip().lower()
    if re.search(r'\b(nc|nd)\b|-nc|-nd', n):
        return False
    return n.startswith(('cc0', 'public domain', 'pd')) or n.startswith('cc by')


def strip_tags(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html or '')).strip() or 'Unknown'


def raw_results(query):
    """Every search hit with a 'why' field: '' if acceptable, else the reason it is rejected."""
    data = api_get({
        'action': 'query', 'generator': 'search', 'gsrsearch': query, 'gsrnamespace': 6, 'gsrlimit': 20,
        'prop': 'imageinfo|categories', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 1000, 'cllimit': 'max'})
    pages = sorted(data.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
    out = []
    for p in pages:
        info = (p.get('imageinfo') or [{}])[0]
        meta = info.get('extmetadata', {})
        lic = meta.get('LicenseShortName', {}).get('value', '')
        title = p.get('title', '')
        cats = ' '.join(c.get('title', '') for c in p.get('categories', [])).lower()
        blob = (title + ' ' + cats).lower()
        why = ''
        if info.get('mime') not in ('image/jpeg', 'image/png'):
            why = f'file type {info.get("mime", "?")}'
        elif not license_ok(lic):
            why = f'licence "{lic or "unknown"}"'
        elif any(w in blob for w in AI_WORDS):
            why = 'AI-generated'
        elif info.get('width', 0) < 700 or info.get('height', 0) < 500:
            why = f'too small ({info.get("width", 0)}x{info.get("height", 0)})'
        out.append({'title': title.replace('File:', ''), 'thumb': info.get('thumburl') or info.get('url'),
                    'license': lic, 'author': strip_tags(meta.get('Artist', {}).get('value')),
                    'url': info.get('descriptionurl', ''), 'why': why})
    return out


def candidates(query):
    return [{k: v for k, v in r.items() if k != 'why'} for r in raw_results(query) if not r['why']]


def _words(title):
    words = set(re.findall(r'[a-z0-9]+', title.lower()))
    return words | {w[:-1] for w in words if w.endswith('s')}          # "eggs" also counts as "egg"


def title_ok(slug, title, strict=True):
    t = title.lower()
    need = REQUIRE.get(slug, [])
    if need and not any(w in t for w in need):
        return False
    words = _words(title)
    own = lambda w: any(w in n for n in need)                          # a product's own name is never "avoided"
    banned = HARD_AVOID + AVOID_FOR.get(slug, []) + (AVOID if strict else [])
    return not any(w in words for w in banned if not own(w))


def ranked(slug, queries, log=print):
    """All acceptable photos for a product, best first. Strict title rules first; if nothing passes, a relaxed pass."""
    raw, seen = [], set()
    for q in queries:
        try:
            found = candidates(q)
        except Exception as e:
            log(f'  ! {slug}: search failed ({e})')
            continue
        time.sleep(.6)
        for c in found:
            if c['title'] not in seen:
                seen.add(c['title'])
                raw.append(c)
    for strict in (True, False):
        pool = [c for c in raw if title_ok(slug, c['title'], strict)]
        if pool:
            if not strict:
                log(f'  ~ {slug}: using relaxed matching (check the photo!)')
            return sorted(pool, key=lambda c: not any(w in c['title'].lower() for w in NICE))  # stable
    return []


def category_pool(slug, queries):
    """Large, people-free, acceptably licensed photos for a category panel (best first)."""
    pool, seen = [], set()
    for q in queries:
        try:
            found = candidates(q)
        except Exception as e:
            print(f'  ! search failed ({e})')
            continue
        time.sleep(.6)
        for c in found:
            words = _words(c['title'])
            need = CAT_REQUIRE.get(slug, [])
            if (c['title'] not in seen and not any(w in words for w in PEOPLE + tuple(HARD_AVOID) + tuple(CAT_AVOID))
                    and (not need or any(w in c['title'].lower() for w in need))):
                seen.add(c['title'])
                pool.append(c)
    return pool


def square(img, size=800):
    if img.mode in ('RGBA', 'LA', 'P'):
        rgba = img.convert('RGBA')
        flat = Image.new('RGB', rgba.size, 'white')
        flat.paste(rgba, mask=rgba.getchannel('A'))
        img = flat
    img = img.convert('RGB')
    w, h = img.size
    s = min(w, h)
    img = img.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
    return img.resize((size, size), Image.LANCZOS)


def cutout(img, max_side=900):
    """Remove a plain white studio background by flood-filling from the border. Returns RGBA or None."""
    if img.mode in ('RGBA', 'LA') or (img.mode == 'P' and 'transparency' in img.info):
        rgba = img.convert('RGBA')
        rgba.thumbnail((max_side, max_side))
        alpha = rgba.getchannel('A')
        w, h = rgba.size
        if all(alpha.getpixel(pt) < 12 for pt in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))):    # genuinely transparent
            box = alpha.point(lambda v: 255 if v > 24 else 0).getbbox()
            if not box or (box[2] - box[0]) * (box[3] - box[1]) < .08 * w * h:
                return None
            pad = 12
            return rgba.crop((max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, w), min(box[3] + pad, h)))
        flat = Image.new('RGB', rgba.size, 'white')
        flat.paste(rgba, mask=alpha)
        img = flat
    img = img.convert('RGB')
    img.thumbnail((max_side, max_side))
    w, h = img.size
    border = [img.getpixel((x, y)) for x in range(0, w, 4) for y in (0, h - 1)] + \
             [img.getpixel((x, y)) for y in range(0, h, 4) for x in (0, w - 1)]
    if sum(min(px) > 220 for px in border) / len(border) < .9:
        return None                                  # background is not plain white
    work = img.copy()
    for seed in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2)):
        if min(work.getpixel(seed)) > 220:
            ImageDraw.floodfill(work, seed, (255, 0, 255), thresh=38)
    bg = ImageChops.difference(work, img).convert('L').point(lambda v: 255 if v else 0)
    alpha = bg.point(lambda v: 255 - v).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))
    out = img.copy()
    out.putalpha(alpha)
    box = alpha.point(lambda v: 255 if v > 24 else 0).getbbox()
    if not box or (box[2] - box[0]) * (box[3] - box[1]) < .08 * w * h:
        return None
    pad = 12
    return out.crop((max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, w), min(box[3] + pad, h)))


def download(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return Image.open(io.BytesIO(r.read()))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('slugs', nargs='*')
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--categories', action='store_true', help='only fetch the home-page category background photos')
    ap.add_argument('--no-categories', action='store_true', help='skip the category background photos')
    ap.add_argument('--remove', action='store_true', help='delete the photos (and credits) of the given products, so the site shows its artwork again')
    ap.add_argument('--why', action='store_true', help='explain, for the given products, why each search result was accepted or rejected')
    ap.add_argument('--list', action='store_true', help='show the photo choices for the given products (no download)')
    ap.add_argument('--pick', type=int, help='use the Nth choice from --list for the given product (implies --force)')
    args = ap.parse_args()
    PRODUCTS_DIR.mkdir(parents=True, exist_ok=True)
    HERO_DIR.mkdir(parents=True, exist_ok=True)
    credits_path = PRODUCTS_DIR / 'credits.json'
    credits = {c['slug']: c for c in json.loads(credits_path.read_text(encoding='utf-8'))} if credits_path.exists() else {}
    if args.remove:
        for slug in args.slugs:
            if args.categories:                                  # --remove --categories bakery snacks
                (ROOT / 'static' / 'img' / 'categories' / f'{slug}.jpg').unlink(missing_ok=True)
                credits.pop(f'category-{slug}', None)
                print(f'removed the {slug} category photo')
                continue
            for ext in ('png', 'jpg'):
                (PRODUCTS_DIR / f'{slug}.{ext}').unlink(missing_ok=True)
            if slug in HERO:
                (HERO_DIR / f'photo_{HERO[slug]}.png').unlink(missing_ok=True)
            credits.pop(slug, None)
            print(f'removed photos for {slug}')
        credits_path.write_text(json.dumps(sorted(credits.values(), key=lambda c: c['name']), indent=2, ensure_ascii=False), encoding='utf-8')
        return 0
    missing = []
    for slug, (name, queries) in ({} if args.categories else PRODUCTS).items():
        if args.slugs and slug not in args.slugs:
            continue
        target = PRODUCTS_DIR / f'{slug}.jpg'
        if (target.exists() or target.with_suffix('.png').exists()) and not (args.force or args.pick or args.list or args.why):
            print(f'= {slug}: already has a photo (use --force to replace)')
            continue
        if args.why:
            print(f'\n=== {slug} ===')
            for q in queries:
                print(f'query: {q}')
                try:
                    rows = raw_results(q)
                except Exception as e:
                    print(f'  ! search failed: {e}')
                    continue
                time.sleep(.6)
                if not rows:
                    print('  (no results)')
                for r in rows:
                    why = r['why'] or ('' if title_ok(slug, r['title']) else ('title rule (relaxed ok)' if title_ok(slug, r['title'], False) else 'title rule'))
                    print(f'  {"OK  " if not why else "skip"} {r["title"][:90]}' + (f'   <- {why}' if why else ''))
            continue
        pool = ranked(slug, queries)
        if args.list:
            print(f'\n{slug}: {len(pool)} choices')
            for n, c in enumerate(pool[:10], 1):
                print(f'  {n}. {c["title"]}  [{c["license"]}]\n     {c["url"]}')
            continue
        if not pool:
            print(f'x {slug}: nothing suitable found - add static/img/products/{slug}.png (transparent) or .jpg yourself')
            missing.append(slug)
            continue
        # Store look: prefer a photo whose plain white background can be removed (transparent PNG cut-out).
        order = [pool[args.pick - 1]] if args.pick and args.pick <= len(pool) else pool[:6]
        picked = cut = fallback = None
        for cand in order:
            try:
                img = download(cand['thumb'])
            except Exception as e:
                print(f'  ! {slug}: download failed ({e})')
                continue
            time.sleep(.4)
            fallback = fallback or (cand, img)
            cut = cutout(img)
            if cut:
                picked = cand
                break
        if not picked:
            if not fallback:
                missing.append(slug)
                continue
            picked, img = fallback
            print(f'  - {slug}: no photo with a clean white background found, using a normal photo')
        for old in (target, PRODUCTS_DIR / f'{slug}.png'):
            old.unlink(missing_ok=True)
        if cut:
            cut.thumbnail((700, 700))
            cut.save(PRODUCTS_DIR / f'{slug}.png')
            if slug in HERO:
                cut.save(HERO_DIR / f'photo_{HERO[slug]}.png')
        else:
            square(img).save(target, 'JPEG', quality=86)
        credits[slug] = {'slug': slug, 'name': name, **{k: picked[k] for k in ('title', 'author', 'license', 'url')}}
        print(f'✓ {slug}: {picked["title"]} ({picked["license"]}){" [cut-out]" if cut else ""}')
        time.sleep(.6)
    if not (args.no_categories or args.list or (args.slugs and not args.categories)):
        cat_dir = ROOT / 'static' / 'img' / 'categories'
        cat_dir.mkdir(parents=True, exist_ok=True)
        for slug, (name, queries) in CATEGORIES.items():
            if args.categories and args.slugs and slug not in args.slugs:
                continue
            target = cat_dir / f'{slug}.jpg'
            if target.exists() and not args.force:
                print(f'= category {slug}: already has a photo')
                continue
            pool = category_pool(slug, queries)
            done = False
            for cand in pool[:6]:
                try:
                    img = download(cand['thumb']).convert('RGB')
                except Exception as e:
                    print(f'  ! category {slug}: download failed ({e})')
                    continue
                if min(img.size) < 600:
                    continue
                img.thumbnail((1600, 1600))
                img.save(target, 'JPEG', quality=82)
                credits[f'category-{slug}'] = {'slug': f'category-{slug}', 'name': f'{name} (home page)', **{k: cand[k] for k in ('title', 'author', 'license', 'url')}}
                print(f'✓ category {slug}: {cand["title"]} ({cand["license"]})')
                done = True
                break
            if not done:
                print(f'x category {slug}: nothing suitable - add static/img/categories/{slug}.jpg (or static/media/categories/{slug}.mp4) yourself')
                missing.append(f'category-{slug}')
    for key in list(credits):                                  # drop credits for photos that are gone
        if key.startswith('category-'):
            gone = not (ROOT / 'static' / 'img' / 'categories' / f'{key[9:]}.jpg').exists()
        else:
            gone = not ((PRODUCTS_DIR / f'{key}.png').exists() or (PRODUCTS_DIR / f'{key}.jpg').exists())
        if gone:
            credits.pop(key)
    credits_path.write_text(json.dumps(sorted(credits.values(), key=lambda c: c['name']), indent=2, ensure_ascii=False), encoding='utf-8')
    print('\nDone.', f'Missing: {", ".join(missing)}' if missing else 'All products have photos.')
    return 1 if missing else 0


if __name__ == '__main__':
    sys.exit(main())

from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.db import transaction
from django.db.models import F, Q
from django.urls import reverse
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, redirect, render
import json

from django.contrib.staticfiles import finders
from django.templatetags.static import static
from django.views.decorators.http import require_POST

from .cart import Cart
from .forms import CheckoutForm, SignupForm
from .models import Category, Order, OrderItem, Product


HERO_SLIDES = [
    {'emoji': '🍎', 'model': 'apple', 'image': static('img/hero/apple.svg'), 'bg': '#EFE7E2', 'title': 'Fresh Fruits', 'href': '/shop/?category=fruits',
     'text': 'Juicy apples, bananas and oranges picked fresh every morning. Order now.'},
    {'emoji': '🥦', 'model': 'broccoli', 'image': static('img/hero/broccoli.svg'), 'bg': '#E5EBE3', 'title': 'Farm Vegetables', 'href': '/shop/?category=vegetables',
     'text': 'Crisp, green and full of flavour, straight from the farm. Order now.'},
    {'emoji': '🍞', 'model': 'bread', 'image': static('img/hero/bread.svg'), 'bg': '#EFE9DF', 'title': 'Warm Bakery', 'href': '/shop/?category=bakery',
     'text': 'Soft bread and buttery croissants, baked fresh every day. Order now.'},
    {'emoji': '🥛', 'model': 'milk', 'image': static('img/hero/milk.svg'), 'bg': '#E3E9F0', 'title': 'Daily Dairy', 'href': '/shop/?category=dairy',
     'text': 'Milk, cheese and eggs delivered cold and fresh to your door. Order now.'},
]


FEATURES = [
    ('img/emoji/1f69a.svg', 'Fast delivery', 'Order before noon and get it the same day, right to your door.'),
    ('img/emoji/1f331.svg', 'Always fresh', 'Produce is picked each morning and never sits in a warehouse.'),
    ('img/emoji/1f4b0.svg', 'Fair prices', 'Straight from the farm, so you pay for food, not middlemen.'),
]


CATEGORY_ORDER = ['fruits', 'vegetables', 'dairy', 'bakery', 'pantry', 'beverages', 'snacks']


def hero_slides():
    """HERO_SLIDES, using a real cut-out photo (static/img/hero/photo_<model>.png) when one exists."""
    out = []
    for s in HERO_SLIDES:
        path = f"img/hero/photo_{s['model']}.png"
        real = bool(finders.find(path))
        out.append({**s, 'real': real, 'image': static(path) if real else s['image']})
    return out


def credits(request):
    path = finders.find('img/products/credits.json')
    items = json.load(open(path, encoding='utf-8')) if path else []
    return render(request, 'store/credits.html', {'items': items})


def home(request):
    featured = Product.objects.filter(is_active=True, stock__gt=0).select_related('category').order_by('?')[:8]
    order = {slug: n for n, slug in enumerate(CATEGORY_ORDER)}
    cats = sorted(Category.objects.all(), key=lambda c: (order.get(c.slug, 99), c.name))
    return render(request, 'store/home.html', {
        'hero_slides': hero_slides(), 'big_categories': cats[:3], 'more_categories': cats[3:], 'featured': featured, 'features': FEATURES})


SORTS = {'name': ('name', 'A – Z'), 'price_asc': ('price', 'Price: low to high'), 'price_desc': ('-price', 'Price: high to low')}


def shop(request):
    products = Product.objects.filter(is_active=True).select_related('category')
    category = None
    if slug := request.GET.get('category'):
        category = get_object_or_404(Category, slug=slug)
        products = products.filter(category=category)
    q = request.GET.get('q', '').strip()
    if q:
        products = products.filter(Q(name__icontains=q) | Q(description__icontains=q))
    sort = request.GET.get('sort', 'name')
    if sort not in SORTS:
        sort = 'name'
    products = products.order_by(SORTS[sort][0])
    return render(request, 'store/shop.html', {
        'products': products, 'category': category, 'q': q, 'sort': sort,
        'sorts': [(k, v[1]) for k, v in SORTS.items()]})


def product_detail(request, slug):
    product = get_object_or_404(Product.objects.select_related('category'), slug=slug, is_active=True)
    related = Product.objects.filter(category=product.category, is_active=True).exclude(pk=product.pk)[:4]
    return render(request, 'store/product.html', {'product': product, 'related': related})


def cart_detail(request):
    cart = Cart(request)
    return render(request, 'store/cart.html', {'items': list(cart.items()), 'total': cart.total()})


@require_POST
def cart_add(request, product_id):
    product = get_object_or_404(Product, id=product_id, is_active=True)
    try:
        qty = max(1, int(request.POST.get('quantity', 1)))
    except ValueError:
        qty = 1
    cart = Cart(request)
    cart.add(product, qty)
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({'count': cart.count(), 'name': product.name})
    messages.success(request, f'Added {product.name} to cart.')
    return redirect(request.POST.get('next') or 'store:cart')


@require_POST
def cart_update(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    try:
        qty = int(request.POST.get('quantity', 0))
    except ValueError:
        qty = 0
    Cart(request).set(product, qty)
    return redirect('store:cart')


@transaction.atomic
def checkout(request):
    cart = Cart(request)
    items = list(cart.items())
    if not items:
        messages.info(request, 'Your cart is empty.')
        return redirect('store:home')
    initial = {'full_name': request.user.get_full_name() or request.user.username} if request.user.is_authenticated else {}
    form = CheckoutForm(request.POST or None, initial=initial)
    if request.method == 'POST' and form.is_valid():
        order = form.save(commit=False)
        if request.user.is_authenticated:
            order.user = request.user
        order.save()
        for it in items:
            p = Product.objects.select_for_update().get(pk=it['product'].pk)
            if p.stock < it['quantity']:
                transaction.set_rollback(True)
                messages.error(request, f'Sorry, only {p.stock} of {p.name} left.')
                return redirect('store:cart')
            OrderItem.objects.create(order=order, product=p, price=p.price, quantity=it['quantity'])
            Product.objects.filter(pk=p.pk).update(stock=F('stock') - it['quantity'])
        cart.clear()
        request.session['last_order'] = order.pk
        return redirect('store:order_done', order.pk)
    return render(request, 'store/checkout.html', {'form': form, 'items': items, 'total': cart.total()})


def order_done(request, pk):
    order = get_object_or_404(Order, pk=pk)
    owner = request.user.is_authenticated and order.user_id == request.user.id
    if request.session.get('last_order') != order.pk and not owner:
        return redirect('store:home')
    return render(request, 'store/order_done.html', {'order': order})


@login_required
def my_orders(request):
    return render(request, 'store/orders.html', {'orders': request.user.orders.prefetch_related('items__product')})


def signup(request):
    form = SignupForm(request.POST or None)
    if request.method == 'POST' and form.is_valid():
        login(request, form.save())
        return redirect('store:home')
    return render(request, 'registration/signup.html', {'form': form})

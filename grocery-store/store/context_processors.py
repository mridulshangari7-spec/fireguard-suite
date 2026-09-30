from .cart import Cart
from .models import Category


def cart(request):
    return {'cart_count': Cart(request).count(), 'nav_categories': Category.objects.all()}

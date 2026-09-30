from decimal import Decimal

from .models import Product


class Cart:
    """Session-backed cart: {product_id: quantity}."""

    def __init__(self, request):
        self.session = request.session
        self.data = self.session.setdefault('cart', {})

    def _save(self):
        self.session.modified = True

    def add(self, product, qty=1):
        key = str(product.id)
        new = min(self.data.get(key, 0) + qty, product.stock)
        if new > 0:
            self.data[key] = new
        self._save()

    def set(self, product, qty):
        if qty <= 0:
            self.data.pop(str(product.id), None)
        else:
            self.data[str(product.id)] = min(qty, product.stock)
        self._save()

    def clear(self):
        self.session['cart'] = {}
        self._save()

    def items(self):
        products = Product.objects.filter(id__in=self.data.keys(), is_active=True)
        for p in products:
            q = min(self.data[str(p.id)], p.stock)
            if q:
                yield {'product': p, 'quantity': q, 'subtotal': p.price * q}

    def count(self):
        return sum(self.data.values())

    def total(self):
        return sum((i['subtotal'] for i in self.items()), Decimal('0'))

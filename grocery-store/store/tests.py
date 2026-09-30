from django.test import TestCase
from django.urls import reverse

from .models import Category, Order, Product


class StoreFlowTests(TestCase):
    def setUp(self):
        cat = Category.objects.create(name='Fruits')
        self.p = Product.objects.create(category=cat, name='Apple', price=10, stock=5)

    def test_browse_and_search(self):
        self.assertContains(self.client.get(reverse('store:home')), 'Apple')
        self.assertNotContains(self.client.get(reverse('store:home'), {'q': 'zzz'}), 'Apple</h3>')

    def test_cart_caps_at_stock_and_checkout_reduces_stock(self):
        self.client.post(reverse('store:cart_add', args=[self.p.id]), {'quantity': 99})
        r = self.client.post(reverse('store:checkout'), {'full_name': 'A', 'phone': '1', 'address': 'x'})
        order = Order.objects.get()
        self.assertRedirects(r, reverse('store:order_done', args=[order.pk]))
        self.assertEqual(order.total, 50)
        self.p.refresh_from_db()
        self.assertEqual(self.p.stock, 0)

    def test_guest_cannot_view_others_order(self):
        order = Order.objects.create(full_name='A', phone='1', address='x')
        r = self.client.get(reverse('store:order_done', args=[order.pk]))
        self.assertRedirects(r, reverse('store:home'))

from django.test import TestCase
from django.urls import reverse

from .models import Category, Order, Product


class StoreFlowTests(TestCase):
    def setUp(self):
        cat = Category.objects.create(name='Fruits')
        self.p = Product.objects.create(category=cat, name='Apple', price=10, stock=5)

    def test_browse_and_search(self):
        self.assertContains(self.client.get(reverse('store:shop')), 'Apple')
        self.assertNotContains(self.client.get(reverse('store:shop'), {'q': 'zzz'}), 'Apple</h3>')
        self.assertContains(self.client.get(reverse('store:shop'), {'category': 'fruits', 'sort': 'price_desc'}), 'Apple')
        self.assertEqual(self.client.get(reverse('store:home')).status_code, 200)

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


class PageRenderTests(TestCase):
    def setUp(self):
        cat = Category.objects.create(name='Dairy', color='#6EB5FF', emoji='🥛')
        self.p = Product.objects.create(category=cat, name='Milk', price=56, stock=3, emoji='🥛')

    def test_all_public_pages_render(self):
        for url in (reverse('store:home'), reverse('store:shop'), reverse('store:shop') + '?category=dairy&sort=price_asc',
                    self.p.get_absolute_url(), reverse('store:cart'), reverse('login'), reverse('store:signup')):
            self.assertEqual(self.client.get(url).status_code, 200, url)

    def test_signup_then_orders_page(self):
        self.client.post(reverse('store:signup'), {'username': 'sam', 'password1': 'S3cure-pass-99', 'password2': 'S3cure-pass-99'})
        self.assertContains(self.client.get(reverse('store:orders')), 'No orders yet')


class PhotoTests(TestCase):
    def test_product_photo_used_when_file_exists(self):
        from pathlib import Path

        from django.conf import settings

        cat = Category.objects.create(name='Veg', color='#6BBF7A', emoji='🥦')
        p = Product.objects.create(category=cat, name='Zucchini Test', price=10, stock=1, emoji='🥒')
        html = self.client.get(reverse('store:shop')).content.decode()
        self.assertNotIn('products/zucchini-test.jpg', html)          # no photo yet: falls back to artwork
        folder = Path(settings.STATICFILES_DIRS[0]) / 'img' / 'products'
        folder.mkdir(parents=True, exist_ok=True)
        jpg, png = folder / 'zucchini-test.jpg', folder / 'zucchini-test.png'
        jpg.write_bytes(b'\xff\xd8\xff')
        try:
            self.assertIn('products/zucchini-test.jpg', self.client.get(reverse('store:shop')).content.decode())
            png.write_bytes(b'\x89PNG')                     # a cut-out wins over the plain photo
            page = self.client.get(p.get_absolute_url()).content.decode()
            self.assertIn('products/zucchini-test.png', page)
            self.assertIn('cutout', page)
            self.assertNotIn('products/zucchini-test.jpg', page)
        finally:
            jpg.unlink(missing_ok=True)
            png.unlink(missing_ok=True)

    def test_credits_page(self):
        self.assertEqual(self.client.get(reverse('store:credits')).status_code, 200)


class SeedTests(TestCase):
    def test_seed_data_complete(self):
        from django.core.management import call_command

        from .templatetags.store_extras import emoji_src

        call_command('seed')
        self.assertGreaterEqual(Product.objects.count(), 50)
        self.assertGreaterEqual(Category.objects.count(), 7)
        for p in Product.objects.all():
            self.assertTrue(emoji_src(p.emoji), f'no artwork file for {p.name} {p.emoji}')
        call_command('seed')                                   # safe to re-run
        self.assertEqual(Product.objects.filter(name='Cheese').count(), 1)


class HomeCategoryPanelTests(TestCase):
    def test_home_shows_a_panel_per_category(self):
        from django.core.management import call_command
        call_command('seed')
        html = self.client.get(reverse('store:home')).content.decode()
        self.assertEqual(html.count('class="cat-card'), Category.objects.count())
        for text in ('shop fruits', 'shop vegetables', 'shop dairy', 'shop snacks'):
            self.assertIn(text, html)
        self.assertIn('cat-vertical', html)

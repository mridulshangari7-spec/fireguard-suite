from django.core.management.base import BaseCommand

from store.models import Category, Product

DATA = {
    ('Fruits', '🍎', '#F4845F'): [('Apple', '🍎', 180, '1 kg'), ('Banana', '🍌', 60, '1 dozen'), ('Orange', '🍊', 90, '1 kg'),
                                  ('Grapes', '🍇', 110, '500 g'), ('Strawberry', '🍓', 140, '250 g')],
    ('Vegetables', '🥦', '#6BBF7A'): [('Tomato', '🍅', 40, '1 kg'), ('Potato', '🥔', 30, '1 kg'), ('Carrot', '🥕', 50, '1 kg'),
                                      ('Broccoli', '🥦', 80, '500 g'), ('Onion', '🧅', 35, '1 kg'), ('Corn', '🌽', 25, '2 pcs')],
    ('Bakery', '🍞', '#E882B4'): [('Bread', '🍞', 45, '1 loaf'), ('Croissant', '🥐', 35, '1 pc'), ('Cookies', '🍪', 60, '200 g')],
    ('Dairy', '🥛', '#6EB5FF'): [('Milk', '🥛', 56, '1 L'), ('Cheese', '🧀', 120, '200 g'), ('Eggs', '🥚', 84, '12 pcs'), ('Butter', '🧈', 55, '100 g')],
    ('Pantry', '🍚', '#F5B83D'): [('Basmati Rice', '🍚', 130, '1 kg'), ('Olive Oil', '🫒', 450, '500 ml'), ('Honey', '🍯', 220, '250 g'),
                                  ('Coffee', '☕', 320, '200 g')],
}


class Command(BaseCommand):
    help = 'Load sample categories and products (safe to re-run)'

    def handle(self, *args, **opts):
        for (cname, cemoji, ccolor), products in DATA.items():
            cat, _ = Category.objects.update_or_create(name=cname, defaults={'emoji': cemoji, 'color': ccolor})
            for name, emoji, price, unit in products:
                Product.objects.get_or_create(name=name, defaults=dict(
                    category=cat, emoji=emoji, price=price, unit=unit, stock=50,
                    description=f'Fresh {name.lower()}, sourced daily and delivered to your door.'))
        self.stdout.write(self.style.SUCCESS('Sample data loaded.'))

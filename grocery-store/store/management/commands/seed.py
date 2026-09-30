from django.core.management.base import BaseCommand

from store.models import Category, Product

DATA = {
    ('Fruits', '🍎'): [('Apple', '🍎', 180, '1 kg'), ('Banana', '🍌', 60, '1 dozen'), ('Orange', '🍊', 90, '1 kg')],
    ('Vegetables', '🥦'): [('Tomato', '🍅', 40, '1 kg'), ('Potato', '🥔', 30, '1 kg'), ('Carrot', '🥕', 50, '1 kg'), ('Broccoli', '🥦', 80, '500 g')],
    ('Dairy', '🥛'): [('Milk', '🥛', 56, '1 L'), ('Cheese', '🧀', 120, '200 g'), ('Eggs', '🥚', 84, '12 pcs')],
    ('Bakery', '🍞'): [('Bread', '🍞', 45, '1 loaf'), ('Croissant', '🥐', 35, '1 pc')],
    ('Pantry', '🍚'): [('Basmati Rice', '🍚', 130, '1 kg'), ('Olive Oil', '🫒', 450, '500 ml'), ('Honey', '🍯', 220, '250 g')],
}


class Command(BaseCommand):
    help = 'Load sample categories and products'

    def handle(self, *args, **opts):
        for (cname, cemoji), products in DATA.items():
            cat, _ = Category.objects.get_or_create(name=cname, defaults={'emoji': cemoji})
            for name, emoji, price, unit in products:
                Product.objects.get_or_create(name=name, defaults=dict(
                    category=cat, emoji=emoji, price=price, unit=unit, stock=50,
                    description=f'Fresh {name.lower()}, sourced daily.'))
        self.stdout.write(self.style.SUCCESS('Sample data loaded.'))

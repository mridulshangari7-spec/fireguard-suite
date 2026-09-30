from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User

from .models import Order

_INPUT = 'w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-green-600 focus:outline-none'


class StyledMixin:
    def __init__(self, *a, **kw):
        super().__init__(*a, **kw)
        for f in self.fields.values():
            f.widget.attrs['class'] = _INPUT


class CheckoutForm(StyledMixin, forms.ModelForm):
    class Meta:
        model = Order
        fields = ('full_name', 'phone', 'address')
        widgets = {'address': forms.Textarea(attrs={'rows': 3})}


class SignupForm(StyledMixin, UserCreationForm):
    class Meta:
        model = User
        fields = ('username',)

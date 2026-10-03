from django.urls import path

from . import views

app_name = 'store'
urlpatterns = [
    path('', views.home, name='home'),
    path('shop/', views.shop, name='shop'),
    path('product/<slug:slug>/', views.product_detail, name='product'),
    path('cart/', views.cart_detail, name='cart'),
    path('cart/add/<int:product_id>/', views.cart_add, name='cart_add'),
    path('cart/update/<int:product_id>/', views.cart_update, name='cart_update'),
    path('checkout/', views.checkout, name='checkout'),
    path('order/<int:pk>/done/', views.order_done, name='order_done'),
    path('orders/', views.my_orders, name='orders'),
    path('credits/', views.credits, name='credits'),
    path('signup/', views.signup, name='signup'),
]

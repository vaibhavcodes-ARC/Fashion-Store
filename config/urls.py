from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from core import views
from core.views import journal_view
from users import views as user_views
from cart import views as cart_views
from cart.views import update_cart_item
from orders import views as order_views
from products import views as product_views
from products.views import curated_gallery_view, mens_wear_view, womens_wear_view, accessories_view, footwear_view, collection_view, lookbook_view, beauty_view, lifestyle_view

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.index, name='index'),
    path('about/', views.about_view, name='about'),
    path('journal/', journal_view, name='journal'),
    path('pages/<slug:page_name>/', views.footer_page_view, name='footer_page'),
    path('category/<slug:slug>/', views.category_view, name='category'),
    path('login/', user_views.login_view, name='login'),
    path('signup/', user_views.signup_view, name='signup'),
    path('cart/', cart_views.view_cart, name='cart'),
    path('cart/add/<int:product_id>/', cart_views.add_to_cart, name='add_to_cart'),
    path('cart/remove/<int:item_id>/', cart_views.remove_from_cart, name='remove_from_cart'),
    path('cart/update/<int:item_id>/', update_cart_item, name='update_cart_item'),
    path('checkout/', order_views.checkout_view, name='checkout'),
    path('success/', order_views.success_view, name='success'),
    path('profile/', user_views.profile_view, name='profile'),
    path('logout/', user_views.logout_view, name='logout'),
    path('product/<slug:slug>/', views.product_detail, name='product-detail'),
    path('search/', product_views.search_view, name='search'),
    path('men/', mens_wear_view, name='mens_wear'),
    path('women/', womens_wear_view, name='womens_wear'),
    path('accessories/', accessories_view, name='accessories'),
    path('footwear/', footwear_view, name='footwear'),
    path('lookbook/', lookbook_view, name='lookbook'),
    path('curated/', curated_gallery_view, name='curated_gallery'),
    path('beauty/', beauty_view, name='beauty'),
    path('lifestyle/', lifestyle_view, name='lifestyle'),
    path('collection/<slug:slug>/', collection_view, name='collection'),

    path('wishlist/', product_views.view_wishlist, name='wishlist'),
    path('wishlist/add/<int:product_id>/', product_views.add_to_wishlist, name='add_to_wishlist'),
    path('wishlist/remove/<int:product_id>/', product_views.remove_from_wishlist, name='remove_from_wishlist'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

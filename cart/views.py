from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from products.models import Product
from .models import Cart, CartItem
from django.contrib.auth.decorators import login_required

def get_or_create_cart(request):
    if request.user.is_authenticated:
        cart, created = Cart.objects.get_or_create(user=request.user)
        return cart
    return None

def view_cart(request):
    cart = get_or_create_cart(request)
    subtotal = 0
    if cart:
        items = cart.items.all()
        subtotal = sum(item.product.price * item.quantity for item in items)
    else:
        # Session cart for guests (simplified version)
        items = []
        
    total = subtotal + 500 if subtotal > 0 else 0  # 500 flat shipping for example
        
    return render(request, 'cart.html', {'cart_items': items, 'subtotal': subtotal, 'total': total})

def add_to_cart(request, product_id):
    if request.method == 'POST':
        product = get_object_or_404(Product, id=product_id)
        quantity = int(request.POST.get('quantity', 1))
        size = request.POST.get('size', '')
        color = request.POST.get('color', '')
        
        if request.user.is_authenticated:
            cart = get_or_create_cart(request)
            
            # Check if an identical item exists in the cart
            cart_item = CartItem.objects.filter(cart=cart, product=product, size=size, color=color).first()
            if cart_item:
                cart_item.quantity += quantity
                cart_item.save()
            else:
                cart_item = CartItem.objects.create(cart=cart, product=product, quantity=quantity, size=size, color=color, price_at_purchase=product.price)
                
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'status': 'success', 'cart_count': sum(item.quantity for item in cart.items.all())})
            return redirect('cart')
        else:
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'status': 'error', 'redirect': '/login/'})
            return redirect('login')
    return redirect('index')

def remove_from_cart(request, item_id):
    if request.user.is_authenticated:
        cart_item = get_object_or_404(CartItem, id=item_id, cart__user=request.user)
        cart_item.delete()
    return redirect('cart')

def update_cart_item(request, item_id):
    if request.method == 'POST' and request.user.is_authenticated:
        cart_item = get_object_or_404(CartItem, id=item_id, cart__user=request.user)
        action = request.POST.get('action')
        
        if action == 'increase':
            cart_item.quantity += 1
            cart_item.save()
        elif action == 'decrease':
            if cart_item.quantity > 1:
                cart_item.quantity -= 1
                cart_item.save()
            else:
                cart_item.delete()
        
        cart = cart_item.cart
        subtotal = sum(item.subtotal() for item in cart.items.all())
        total = subtotal + 500 if subtotal > 0 else 0
        
        return JsonResponse({
            'status': 'success',
            'item_quantity': cart_item.quantity if cart_item.id else 0,
            'item_subtotal': cart_item.subtotal() if cart_item.id else 0,
            'cart_subtotal': subtotal,
            'cart_total': total,
            'cart_count': sum(item.quantity for item in cart.items.all())
        })
    return JsonResponse({'status': 'error'})

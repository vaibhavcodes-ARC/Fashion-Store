from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from cart.models import Cart
from .models import Order, OrderItem


import uuid
from django.shortcuts import get_object_or_404

@login_required(login_url='/login/')
def checkout_view(request):
    try:
        cart = Cart.objects.get(user=request.user)
        items = cart.items.all()
    except Cart.DoesNotExist:
        items = []
        
    if not items:
        return redirect('cart')
        
    subtotal = sum(item.subtotal() for item in items)
    total = subtotal + 500  # flat shipping
    
    if request.method == 'POST':
        # Create Order
        address = f"{request.POST.get('address')}, {request.POST.get('city')}, {request.POST.get('state')} {request.POST.get('zip')}"
        
        invoice_num = 'INV-' + str(uuid.uuid4())[:8].upper()
        
        order = Order.objects.create(
            user=request.user,
            total_amount=total,
            shipping_address=address,
            payment_method=request.POST.get('payment_method', 'Card'),
            invoice_number=invoice_num,
            status='Pending'
        )
        
        for item in items:
            OrderItem.objects.create(
                order=order,
                product=item.product,
                size=item.size,
                color=item.color,
                quantity=item.quantity,
                price=item.product.price
            )
            
        # Clear Cart
        cart.delete()
        
        return redirect('order_success', order_id=order.id)
        
    return render(request, 'checkout.html', {
        'items': items,
        'subtotal': subtotal,
        'total': total
    })

@login_required(login_url='/login/')
def success_view(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    return render(request, 'success.html', {'order': order})

@login_required(login_url='/login/')
def cancel_order(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    if order.status == 'Pending':
        order.status = 'Cancelled'
        order.save()
        messages.success(request, 'Order cancelled successfully.')
    else:
        messages.error(request, 'Order cannot be cancelled.')
    return redirect('profile')

@login_required(login_url='/login/')
def return_order(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    if order.status == 'Delivered':
        order.status = 'Returned'
        order.save()
        messages.success(request, 'Order return initiated.')
    else:
        messages.error(request, 'Only delivered orders can be returned.')
    return redirect('profile')

from django.shortcuts import render, get_object_or_404
from products.models import Product, Collection, Category

def index(request):
    products = Product.objects.filter(is_featured=True)[:4]
    categories = Category.objects.all()
    context = {
        'featured_products': products,
        'categories': categories
    }
    return render(request, 'index.html', context)

def category_view(request, slug):
    # This acts as a generic view for men's, women's etc. if mapped correctly, or we can just render the static ones for now
    template_map = {
        'mens-wear': 'mens-wear.html',
        'womens-wear': 'womens-wear.html',
        'accessories': 'accessories.html',
        'footwear': 'footwear.html',
    }
    template = template_map.get(slug, 'product.html')
    products = Product.objects.all()
    return render(request, template, {'products': products})

def login_view(request):
    return render(request, 'login.html')

def signup_view(request):
    return render(request, 'signup.html')

def cart_view(request):
    return render(request, 'cart.html')

def checkout_view(request):
    return render(request, 'checkout.html')

def profile_view(request):
    return render(request, 'profile.html')

from django.shortcuts import redirect
from products.models import Review

def product_detail(request, slug):
    product = get_object_or_404(Product, slug=slug)
    
    if request.method == 'POST' and request.user.is_authenticated:
        rating = int(request.POST.get('rating', 5))
        comment = request.POST.get('comment', '')
        if comment:
            Review.objects.create(product=product, user=request.user, rating=rating, comment=comment)
        return redirect('product-detail', slug=slug)
        
    related_products = Product.objects.filter(category=product.category).exclude(id=product.id).order_by('?')[:4]
    reviews = product.reviews.all().order_by('-created_at')
    
    return render(request, 'product-details.html', {
        'product': product, 
        'related_products': related_products,
        'reviews': reviews
    })


def about_view(request):
    return render(request, 'about.html')

def footer_page_view(request, page_name):
    title = page_name.replace('-', ' ').title()
    return render(request, 'footer_pages.html', {'title': title})


def journal_view(request):
    return render(request, 'journal.html')

from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from .models import Product, Brand, Category, Wishlist

@login_required(login_url='/login/')
def add_to_wishlist(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    Wishlist.objects.get_or_create(user=request.user, product=product)
    # Redirect back to where the user came from (HTTP_REFERER) or index
    return redirect(request.META.get('HTTP_REFERER', 'index'))

@login_required(login_url='/login/')
def remove_from_wishlist(request, product_id):
    product = get_object_or_404(Product, id=product_id)
    Wishlist.objects.filter(user=request.user, product=product).delete()
    return redirect(request.META.get('HTTP_REFERER', 'index'))

@login_required(login_url='/login/')
def view_wishlist(request):
    wishlist_items = Wishlist.objects.filter(user=request.user).select_related('product')
    return render(request, 'wishlist.html', {'wishlist_items': wishlist_items})

from django.db.models import Q

from django.core.paginator import Paginator

def search_view(request):
    query = request.GET.get('q', '')
    brand = request.GET.getlist('brand') # Handle multiple brands
    category = request.GET.getlist('category') # Handle multiple categories
    sort_by = request.GET.get('sort')
    min_price = request.GET.get('min_price')
    max_price = request.GET.get('max_price')
    collection = request.GET.get('collection')
    
    products = Product.objects.all()
    
    if query:
        products = products.filter(
            Q(name__icontains=query) | 
            Q(description__icontains=query) |
            Q(brand__name__icontains=query) |
            Q(category__name__icontains=query)
        )
        
    if brand:
        products = products.filter(brand__name__in=[b for b in brand if b])
        
    if category:
        products = products.filter(category__name__in=[c for c in category if c])

    if collection:
        products = products.filter(collection__slug=collection)
        
    if min_price:
        products = products.filter(price__gte=min_price)
    if max_price:
        products = products.filter(price__lte=max_price)
        
    if sort_by == 'price_asc':
        products = products.order_by('price')
    elif sort_by == 'price_desc':
        products = products.order_by('-price')
    elif sort_by == 'newest':
        products = products.order_by('-created_at')
        
    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    # Fetch all brands and categories for the sidebar filter
    all_brands = Brand.objects.all()
    all_categories = Category.objects.all()
        
    return render(request, 'search.html', {
        'products': page_obj, 
        'query': query,
        'all_brands': all_brands,
        'all_categories': all_categories,
        'selected_brands': brand,
        'selected_categories': category,
        'min_price': min_price,
        'max_price': max_price,
        'sort_by': sort_by,
        'collection': collection
    })


def category_page_view(request, category_name, template_name):
    # This is a generic view to serve men, women, accessories, footwear with their dedicated templates
    query = request.GET.get('q', '')
    brand = request.GET.getlist('brand')
    sort_by = request.GET.get('sort')
    
    products = Product.objects.filter(category__name__iexact=category_name)
    
    if query:
        products = products.filter(
            Q(name__icontains=query) | 
            Q(description__icontains=query) |
            Q(brand__name__icontains=query)
        )
        
    if brand:
        products = products.filter(brand__name__in=[b for b in brand if b])
        
    if sort_by == 'price_asc':
        products = products.order_by('price')
    elif sort_by == 'price_desc':
        products = products.order_by('-price')
    elif sort_by == 'newest':
        products = products.order_by('-created_at')
        
    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    all_brands = Brand.objects.filter(products__category__name__iexact=category_name).distinct()
        
    return render(request, template_name, {
        'products': page_obj, 
        'query': query,
        'all_brands': all_brands,
        'selected_brands': brand,
        'sort_by': sort_by,
        'total_count': products.count()
    })

def mens_wear_view(request):
    return category_page_view(request, 'Mens Wear', 'mens-wear.html')

def womens_wear_view(request):
    return category_page_view(request, 'Womens Wear', 'womens-wear.html')

def accessories_view(request):
    return category_page_view(request, 'Accessories', 'accessories.html')

def footwear_view(request):
    return category_page_view(request, 'Footwear', 'footwear.html')

def collection_view(request, slug):
    collection = get_object_or_404(Collection, slug=slug)
    products = Product.objects.filter(collection=collection)
    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    return render(request, 'search.html', { # Fallback to search template for generic collections
        'products': page_obj,
        'collection': collection,
        'all_brands': Brand.objects.filter(products__collection=collection).distinct(),
        'all_categories': Category.objects.filter(products__collection=collection).distinct(),
    })

def lookbook_view(request):
    collections = Collection.objects.all()
    return render(request, 'lookbook.html', {'collections': collections})

def beauty_view(request):
    return category_page_view(request, 'Beauty', 'beauty.html')

def lifestyle_view(request):
    return category_page_view(request, 'Lifestyle', 'lifestyle.html')

def curated_gallery_view(request):
    products = Product.objects.filter(is_featured=True)
    return render(request, 'search.html', {'products': products, 'category_name': 'Curated Gallery'})

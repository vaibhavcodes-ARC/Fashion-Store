from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from django.contrib.auth.decorators import login_required

def login_view(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        
        try:
            # We use email as username or we look up the user by email
            user_obj = User.objects.get(email=email)
            user = authenticate(request, username=user_obj.username, password=password)
            if user is not None:
                login(request, user)
                return redirect('index')
            else:
                messages.error(request, 'Invalid credentials.')
        except User.DoesNotExist:
            messages.error(request, 'User with this email does not exist.')
            
    return render(request, 'login.html')

def signup_view(request):
    if request.method == 'POST':
        first_name = request.POST.get('first_name', '')
        last_name = request.POST.get('last_name', '')
        email = request.POST.get('email')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')
        
        if password != confirm_password:
            messages.error(request, 'Passwords do not match.')
            return render(request, 'signup.html')
            
        if User.objects.filter(email=email).exists():
            messages.error(request, 'Email already exists.')
            return render(request, 'signup.html')
            
        username = email.split('@')[0]
        # ensure uniqueness
        if User.objects.filter(username=username).exists():
            username = f"{username}_{User.objects.count()}"
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )
        # Create UserProfile
        from .models import UserProfile
        phone = request.POST.get('phone', '')
        UserProfile.objects.create(user=user, phone_number=phone)
        login(request, user)
        return redirect('index')

        
    return render(request, 'signup.html')

def logout_view(request):
    logout(request)
    return redirect('index')

from orders.models import Order
from django.contrib import messages


def profile_view(request):
    if not request.user.is_authenticated:
        return render(request, 'profile.html')
        
    from .models import UserProfile
    profile, created = UserProfile.objects.get_or_create(user=request.user)
    
    if request.method == 'POST':
        user = request.user
        user.first_name = request.POST.get('first_name', user.first_name)
        user.last_name = request.POST.get('last_name', user.last_name)
        
        # Profile fields
        profile.phone_number = request.POST.get('phone', profile.phone_number)
        profile.address = request.POST.get('address', profile.address)
        if 'profile_picture' in request.FILES:
            profile.profile_picture = request.FILES['profile_picture']
        profile.save()

        # Handle password change if provided
        new_password = request.POST.get('new_password')
        if new_password:
            user.set_password(new_password)
        user.save()
        messages.success(request, 'Profile updated successfully.')
        if new_password:
            login(request, user) # re-authenticate after password change
        return redirect('profile')

    orders = Order.objects.filter(user=request.user).order_by('-created_at')
    return render(request, 'profile.html', {'orders': orders, 'profile': profile})



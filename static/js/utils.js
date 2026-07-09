const Storage = {
    get: (key) => {
        const item = localStorage.getItem(key);
        try { return item ? JSON.parse(item) : null; } 
        catch (e) { return null; }
    },
    set: (key, data) => localStorage.setItem(key, JSON.stringify(data)),
    remove: (key) => localStorage.removeItem(key)
};

function showToast(message, type = 'success') {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'fixed bottom-4 right-4 flex flex-col gap-2 z-50';
        document.body.appendChild(toastContainer);
    }
    const toast = document.createElement('div');
    toast.className = `px-6 py-3 rounded shadow-lg text-white transition-opacity duration-300 opacity-0 ${type === 'success' ? 'bg-primary' : 'bg-error'}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    // Trigger reflow
    void toast.offsetWidth;
    toast.classList.remove('opacity-0');
    toast.classList.add('opacity-100');
    
    setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

const Cart = {
    getItems: () => Storage.get("cart") || [],
    addItem: (product, size = null, color = null, quantity = 1) => {
        const cart = Cart.getItems();
        const cartId = `${product.id}-${size || 'default'}-${color || 'default'}`;
        const existing = cart.find(item => item.cartId === cartId);
        
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, cartId, size, color, quantity });
        }
        Storage.set("cart", cart);
        Cart.updateUI();
        showToast(`${product.name} added to cart`);
    },
    removeItem: (cartId) => {
        const cart = Cart.getItems().filter(item => item.cartId !== cartId);
        Storage.set("cart", cart);
        Cart.updateUI();
        showToast(`Item removed from cart`, 'error');
    },
    updateQuantity: (cartId, change) => {
        const cart = Cart.getItems();
        const item = cart.find(i => i.cartId === cartId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                Cart.removeItem(cartId);
                return;
            }
            Storage.set("cart", cart);
            Cart.updateUI();
        }
    },
    clear: () => Storage.remove("cart"),
    updateUI: () => {
        const cartBadge = document.getElementById("cart-badge");
        if (cartBadge) {
            const count = Cart.getItems().reduce((acc, item) => acc + item.quantity, 0);
            cartBadge.textContent = count;
            if (count > 0) {
                cartBadge.classList.remove("hidden");
            } else {
                cartBadge.classList.add("hidden");
            }
        }
        document.dispatchEvent(new Event('cartUpdated'));
    },
    getTotal: () => {
        const items = Cart.getItems();
        const subtotal = items.reduce((acc, item) => acc + ((item.price || 0) * item.quantity), 0);
        const shipping = subtotal > 0 ? (subtotal > 5000 ? 0 : 50) : 0; // Free shipping over 5000
        const tax = subtotal * 0.05; // 5% tax
        return { subtotal, shipping, tax, total: subtotal + shipping + tax };
    }
};

const Wishlist = {
    getItems: () => Storage.get("wishlist") || [],
    toggle: (product) => {
        let wishlist = Wishlist.getItems();
        const exists = wishlist.find(item => item.id === product.id);
        if (exists) {
            wishlist = wishlist.filter(item => item.id !== product.id);
            showToast(`${product.name} removed from wishlist`, "error");
        } else {
            wishlist.push(product);
            showToast(`${product.name} added to wishlist`);
        }
        Storage.set("wishlist", wishlist);
    }
};

const Auth = {
    getUser: () => Storage.get("user"),
    getUsers: () => Storage.get("users") || [],
    signup: (name, email, phone, password) => {
        const users = Auth.getUsers();
        if (users.find(u => u.email === email)) {
            showToast("Email already registered", "error");
            return false;
        }
        users.push({ name, email, phone, password });
        Storage.set("users", users);
        Auth.login(email, password);
        return true;
    },
    login: (email, password) => {
        const users = Auth.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            Storage.set("user", { name: user.name, email: user.email, phone: user.phone });
            showToast("Login successful!");
            
            const redirect = sessionStorage.getItem('redirectAfterLogin') || 'index.html';
            sessionStorage.removeItem('redirectAfterLogin');
            setTimeout(() => window.location.href = redirect, 1000);
            return true;
        } else {
            showToast("Invalid credentials", "error");
            return false;
        }
    },
    logout: () => {
        Storage.remove("user");
        showToast("Logged out successfully");
        setTimeout(() => window.location.href = 'index.html', 1000);
    },
    isLoggedIn: () => {
        return !!Auth.getUser();
    },
    requireAuth: (redirectUrl = null) => {
        if (!Auth.isLoggedIn()) {
            if (redirectUrl) sessionStorage.setItem('redirectAfterLogin', redirectUrl);
            else sessionStorage.setItem('redirectAfterLogin', window.location.href);
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
};

const Orders = {
    getOrders: () => Storage.get("orders") || [],
    placeOrder: (orderData) => {
        const orders = Orders.getOrders();
        orders.push({
            ...orderData,
            orderId: 'ORD-' + Math.floor(Math.random() * 1000000),
            date: new Date().toISOString(),
            status: 'Confirmed'
        });
        Storage.set("orders", orders);
    }
};

document.addEventListener("DOMContentLoaded", () => {
    Cart.updateUI();
    
    // Update Navbar if elements exist
    const user = Auth.getUser();
    
    // Try to find a place to put auth links in navbar
    const navRight = document.querySelector('nav .flex-1.flex.justify-end');
    if (navRight) {
        if (user) {
            // Logged in state
            const profileBtn = document.createElement('button');
            profileBtn.className = 'font-label-caps text-label-caps text-primary hover:text-secondary hidden md:block mx-4';
            profileBtn.textContent = 'PROFILE';
            profileBtn.onclick = () => window.location.href = 'profile.html';
            
            const logoutBtn = document.createElement('button');
            logoutBtn.className = 'font-label-caps text-label-caps text-primary hover:text-error hidden md:block';
            logoutBtn.textContent = 'LOGOUT';
            logoutBtn.onclick = () => Auth.logout();
            
            navRight.insertBefore(profileBtn, navRight.firstChild);
            navRight.insertBefore(logoutBtn, navRight.firstChild);
        } else {
            // Logged out state
            const loginBtn = document.createElement('button');
            loginBtn.className = 'font-label-caps text-label-caps text-primary hover:text-secondary hidden md:block mx-4';
            loginBtn.textContent = 'LOGIN';
            loginBtn.onclick = () => window.location.href = 'login.html';
            
            navRight.insertBefore(loginBtn, navRight.firstChild);
        }
    }
});
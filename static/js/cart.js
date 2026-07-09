const cartItemsContainer = document.getElementById("cart-items");

function renderCart() {
    if(!cartItemsContainer) return;
    const items = Cart.getItems();
    if (items.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-on-surface-variant py-8 text-center bg-surface-container-low rounded-lg">Your cart is completely empty. Explore our <a href="product.html" class="text-primary underline font-bold">curated collections</a>.</p>';
        document.getElementById("cart-subtotal").textContent = '₹0.00';
        document.getElementById("cart-tax").textContent = '₹0.00';
        document.getElementById("cart-total").textContent = '₹0.00';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    items.forEach(item => {
        cartItemsContainer.innerHTML += `
        <div class="flex items-center justify-between border border-outline-variant p-4 rounded-lg bg-surface">
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded product-card-shadow">
                <div>
                    <h3 class="font-body-md font-bold uppercase tracking-wider">${item.name}</h3>
                    <p class="font-label-caps text-xs text-gray-500 mt-1">Size: ${item.size} | Color: ${item.color}</p>
                    <p class="text-on-surface-variant text-sm mt-1">₹${item.price}</p>
                </div>
            </div>
            <div class="flex items-center space-x-6">
                <div class="flex items-center border border-outline-variant rounded">
                    <button onclick="Cart.updateQuantity('${item.cartId}', -1)" class="px-3 py-1 hover:bg-surface-dim transition-colors">-</button>
                    <span class="px-3 py-1 border-x border-outline-variant font-bold">${item.quantity}</span>
                    <button onclick="Cart.updateQuantity('${item.cartId}', 1)" class="px-3 py-1 hover:bg-surface-dim transition-colors">+</button>
                </div>
                <button onclick="Cart.removeItem('${item.cartId}')" class="text-error hover:opacity-70 transition-opacity material-symbols-outlined">delete</button>
            </div>
        </div>
        `;
    });
    
    const totals = Cart.getTotal();
    
    document.getElementById("cart-subtotal").textContent = '₹' + totals.subtotal.toFixed(2);
    document.getElementById("cart-tax").textContent = '₹' + totals.tax.toFixed(2);
    document.getElementById("cart-total").textContent = '₹' + totals.total.toFixed(2);
}

document.addEventListener("DOMContentLoaded", renderCart);
document.addEventListener("cartUpdated", renderCart);
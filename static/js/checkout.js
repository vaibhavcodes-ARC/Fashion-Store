document.addEventListener("DOMContentLoaded", () => {
    const cart = Cart.getItems();

    const itemsContainer = document.getElementById("checkout-items");
    const subtotalEl = document.getElementById("checkout-subtotal");
    const shippingEl = document.getElementById("checkout-shipping");
    const taxEl = document.getElementById("checkout-tax");
    const totalEl = document.getElementById("checkout-total");

    function renderCheckout() {

        if (!itemsContainer) return;

        itemsContainer.innerHTML = "";

        if (cart.length === 0) {
            itemsContainer.innerHTML = `
                <div class="text-center py-10 text-gray-500">
                    <p>Your cart is empty.</p>
                </div>
            `;

            subtotalEl.textContent = "₹0.00";
            shippingEl.textContent = "₹0.00";
            taxEl.textContent = "₹0.00";
            totalEl.textContent = "₹0.00";
            return;
        }

        let subtotal = 0;

        cart.forEach(item => {

            subtotal += item.price * item.quantity;

            itemsContainer.innerHTML += `
                <div class="flex items-center gap-4 py-4 border-b border-gray-200">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        class="w-20 h-24 rounded-xl object-cover"
                    >

                    <div class="flex-1">

                        <h3 class="font-semibold text-sm">
                            ${item.name}
                        </h3>

                        <p class="text-xs text-gray-500 mt-1">
                            ${item.color} • ${item.size}
                        </p>

                        <p class="text-xs text-gray-500">
                            Qty : ${item.quantity}
                        </p>

                    </div>

                    <p class="font-semibold">
                        ₹${(item.price * item.quantity).toFixed(2)}
                    </p>

                </div>
            `;
        });

        const shipping = subtotal > 0 ? 50 : 0;
        const tax = subtotal * 0.05;
        const total = subtotal + shipping + tax;

        subtotalEl.textContent = "₹" + subtotal.toFixed(2);
        shippingEl.textContent = "₹" + shipping.toFixed(2);
        taxEl.textContent = "₹" + tax.toFixed(2);
        totalEl.textContent = "₹" + total.toFixed(2);
    }

    renderCheckout();

    const form = document.getElementById("checkout-form");

    if (form) {
        form.addEventListener("submit", function(e) {

            e.preventDefault();

            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            Cart.clear();

            window.location.href = "success.html";
        });
    }
});
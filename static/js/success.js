document.addEventListener("DOMContentLoaded", () => {
    const orderIdElement = document.getElementById("order-id");
    if (!orderIdElement) return;
    
    const lastOrder = Storage.get("lastOrder");
    if (lastOrder && lastOrder.id) {
        orderIdElement.textContent = lastOrder.id;
    } else {
        orderIdElement.textContent = "UNKNOWN-ORDER";
    }
});
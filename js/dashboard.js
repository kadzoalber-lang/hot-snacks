let meals = [
    {
        name: "Family Pilau Feast",
        price: 1800,
        quantity: 0
    },
    {
        name: "Juicy Grill Feast",
        price: 2500,
        quantity: 0
    },
    {
        name: "Ultimate Surf Platter",
        price: 3500,
        quantity: 0
    }
];

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

function renderCart() {
    const itemsInCart = meals.filter(item => item.quantity > 0);

    if (!cartItemsContainer) return;

    if (itemsInCart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-red-800">Your cart is empty.</p>';
        if (cartCount) cartCount.textContent = "0";
        return;
    }

    const totalItems = itemsInCart.reduce((sum, item) => sum + item.quantity, 0);

    if (cartCount) {
        cartCount.textContent = String(totalItems);
    }

    cartItemsContainer.innerHTML = itemsInCart.map(item => `
        <div class="flex justify-between items-center border-b border-gray-200 py-3">
            <div>
                <p class="font-semibold text-gray-800">${item.name}</p>
                <p class="text-sm text-gray-500">Qty: ${item.quantity}</p>
            </div>
            <p class="font-bold text-red-800">KSh ${item.price * item.quantity}</p>
        </div>
    `).join("");
}

const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

addToCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const index = Number(button.dataset.index);

        if (Number.isNaN(index) || index < 0 || index >= meals.length) {
            return;
        }

        meals[index].quantity++;

        const subtotal = meals[index].price * meals[index].quantity;

        console.log("Item added to cart!");
        console.log(meals[index].name);
        console.log("Quantity:", meals[index].quantity);
        console.log("Subtotal:", subtotal);
       

        renderCart();
    });
});

renderCart();
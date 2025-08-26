document.addEventListener("DOMContentLoaded", () => {

    const products = [
        { id: 1, name: "product1", price: 199 },
        { id: 2, name: "product2", price: 19 },
        { id: 3, name: "product3", price: 123 },
    ];

    const cart = JSON.parse(localStorage.getItem("task")) || [];

    const product_List = document.querySelector("#product-List");
    const cart_item = document.querySelector("#cart_item");
    const empty_cart = document.querySelector("#empty_cart");
    const checkout_btn = document.querySelector("#checkout_btn");
    const total_price = document.querySelector("#total_price");
    const cart_total_msg = document.querySelector("#cart_total_msg");

    // Show product list
    products.forEach((product) => {
        const productdiv = document.createElement("div");
        productdiv.classList.add("product");
        productdiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}
            <button data-id="${product.id}">add</button></span>
        `;
        product_List.appendChild(productdiv);
    });

    // Add to cart
    product_List.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const productid = parseInt(e.target.getAttribute("data-id"));
            const product = products.find((p) => p.id === productid);
            addToCart(product);
        }
    });

    function addToCart(product) {
        cart.push(product);
        saveTasks();
        renderCart();
    }

    // Render cart
    function renderCart() {
        cart_item.innerHTML = "";
        let total = 0;

        if (cart.length > 0) {
            empty_cart.classList.add("hidden");
            cart_total_msg.classList.remove("hidden");

            cart.forEach((item, index) => {
                total += item.price;
                const cartItem = document.createElement("div");
                cartItem.classList.add("product");
                cartItem.innerHTML = `
                    ${item.name} - $${item.price.toFixed(2)}
                    <button class="remove-btn" data-index="${index}">remove</button>
                `;
                cart_item.appendChild(cartItem);
            });

            total_price.textContent = total.toFixed(2);
        } else {
            empty_cart.classList.remove("hidden");
            cart_total_msg.classList.add("hidden");
            total_price.textContent = "0.00";
        }
    }

    // Remove from cart
    cart_item.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const index = parseInt(e.target.getAttribute("data-index"));
            cart.splice(index, 1);
            saveTasks();
            renderCart();
        }
    });

    // Checkout
    checkout_btn.addEventListener("click", () => {
        cart.length = 0;
        alert("Checkout successful");
        saveTasks();
        renderCart();
    });

    function saveTasks() {
        localStorage.setItem("task", JSON.stringify(cart));
    }

    // ✅ Load cart from localStorage on page load
    renderCart();
});

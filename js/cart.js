function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContainer = document.querySelector(".cart-left");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-box">
                <h2>Votre panier est vide</h2>
                <p>Ajoutez des produits depuis la page d'accueil.</p>
                <a href="index.html" class="btn-back">Retour à la boutique</a>
            </div>`;
        updateSummary();
        return;
    }

    cart.forEach((item, index) => {
        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="photos/${item.image}" alt="">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p class="price">${item.price} dhs</p>
                </div>
                <div class="qty-controls">
                    <button class="minus" data-index="${index}">-</button>
                    <span class="qty-number">${item.qty}</span>
                    <button class="plus" data-index="${index}">+</button>
                </div>
                <i class="fa-solid fa-trash delete-btn" data-index="${index}"></i>
            </div>
        `;
    });

    attachEvents();
    updateSummary();
}

function attachEvents() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // PLUS BUTTON
    document.querySelectorAll(".plus").forEach(btn => {
        btn.addEventListener("click", function () {
            let i = this.dataset.index;
            cart[i].qty++;
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
        });
    });

    // MINUS BUTTON
    document.querySelectorAll(".minus").forEach(btn => {
        btn.addEventListener("click", function () {
            let i = this.dataset.index;

            if (cart[i].qty > 1) {
                cart[i].qty--;
            } else {
                cart.splice(i, 1); //If it reaches 1 and we decrease it → it gets deleted.
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
        });
    });

    // DELETE BUTTON
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            let i = this.dataset.index;
            cart.splice(i, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
        });
    });
}

function updateSummary() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    let shipping = cart.length > 0 ? 29 : 0;

    document.querySelector(".summary-line span:nth-child(1)").innerHTML =
        `Sous-total (${cart.length} article${cart.length > 1 ? "s" : ""})`;

    document.querySelector(".summary-line span:nth-child(2)").innerHTML =
        `${subtotal} dhs`;

    document.querySelector(".summary-total strong:nth-child(2)").innerHTML =
        `${subtotal + shipping} dhs`;
}

loadCart();



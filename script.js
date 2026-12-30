
let cart = JSON.parse(localStorage.getItem("majidaCart")) || [];

// SAUVEGARDER LE PANIER
function saveCart() {
    localStorage.setItem("majidaCart", JSON.stringify(cart));
}

// AJOUTER UN PRODUIT
function addToCart(name, price, image) {

    let existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert(name + " ajouté au panier !");
}

// COMPTER LES PRODUITS
function updateCartCount() {

    let count = cart.reduce(
        (total, product) => total + product.quantity,
        0
    );

    document.getElementById("cart-count").textContent = count;
}

// OUVRIR LE PANIER
function showCart() {

    document.getElementById("cart-modal").style.display = "flex";

    displayCart();
}

// FERMER LE PANIER
function closeCart() {

    document.getElementById("cart-modal").style.display = "none";
}

// AFFICHER LES PRODUITS
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Votre panier est vide !</p>';

        totalElement.textContent = "0 DH";

        return;
    }

    cart.forEach(function(product, index) {

        total += product.price * product.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-info">

                    <h3>${product.name}</h3>

                    <p>${product.price.toLocaleString("fr-FR")} DH</p>

                    <div class="quantity">

                        <button onclick="changeQuantity(${index}, -1)">−</button>

                        <span>${product.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                    </div>

                    <button class="delete-btn"
                    onclick="removeProduct(${index})">
                        Supprimer
                    </button>

                </div>

            </div>
        `;
    });

    totalElement.textContent =
        total.toLocaleString("fr-FR") + " DH";
}

// MODIFIER LA QUANTITE
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

// SUPPRIMER UN PRODUIT
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();
    updateCartCount();
    displayCart();
}

// FERMER EN CLIQUANT A L'EXTERIEUR
document.getElementById("cart-modal").addEventListener(
    "click",
    function(event) {
        if (event.target === this) {
            closeCart();
        }
    }
);

// INITIALISATION
updateCartCount();


// PRODUCT CLASS

class Product {
    constructor(id, name, price, image) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
    }
}


// PRODUCT DATA (10 ITEMS)

const products = [
    new Product(1,"Headphones",100,"product1.jpg"),
    new Product(2,"Smart Watch",200,"product2.jpg"),
    new Product(3,"Keyboard",150,"product3.jpg"),
    new Product(4,"Mouse",80,"product4.jpg"),
    new Product(5,"Speaker",120,"product5.jpg"),
    new Product(6,"Laptop Stand",90,"product6.jpg"),
    new Product(7,"USB Cable",30,"product7.jpg"),
    new Product(8,"Power Bank",110,"product8.jpg"),
    new Product(9,"Monitor",300,"product9.jpg"),
    new Product(10,"Webcam",130,"product10.jpg")
];


// CART STATE 

let cart = [];

// RENDER PRODUCTS (PRODUCT PAGE) 

const grid = document.querySelector(".product-grid");

if (grid) {
    products.forEach(p => {
        const card = document.createElement("article");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${p.image}" width="120" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button class="add-to-cart" data-id="${p.id}">
                Add to Cart
            </button>
        `;

        grid.appendChild(card);
    });
}


// ADD TO CART (EVENT DELEGATION) 

document.body.addEventListener("click", e => {
    if (e.target.classList.contains("add-to-cart")) {

        const id = parseInt(e.target.dataset.id);
        const product = products.find(p => p.id === id);

        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.qty++;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        renderCart();

        e.target.classList.add("fade-in");
        setTimeout(() => e.target.classList.remove("fade-in"), 400);
    }
});

// CART PAGE 

const cartList = document.querySelector(".cart-items");
const totalDisplay = document.querySelector(".total");

function renderCart() {
    if (!cartList) return;

    cartList.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.classList.add("cart-item");

        li.innerHTML = `
            <span>${item.name}</span>
            <input type="number" min="0" value="${item.qty}" data-id="${item.id}">
            <span>$${item.price * item.qty}</span>
        `;

        cartList.appendChild(li);
    });

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.qty, 0
    );

    if (totalDisplay) {
        totalDisplay.textContent = "Subtotal: $" + total;
    }
}


// QUANTITY UPDATE 

document.body.addEventListener("input", e => {
    if (e.target.type === "number") {

        const id = parseInt(e.target.dataset.id);
        const value = parseInt(e.target.value);

        const item = cart.find(p => p.id === id);

        if (item) {
            if (value <= 0) {
                cart = cart.filter(p => p.id !== id);
            } else {
                item.qty = value;
            }
        }

        renderCart();
    }
});


// CHECKOUT VALIDATION 

const form = document.querySelector("#checkoutForm");

if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.querySelector("#name");
        const street = document.querySelector("#street");
        const zip = document.querySelector("#zip");

        let valid = true;

        [name, street, zip].forEach(input => {
            if (!input.value) {
                input.classList.add("error");
                valid = false;
            } else {
                input.classList.remove("error");
            }
        });

        if (valid) {
            window.location.href = "thankyou.html";
        }
    });
}


// ACCOUNT PAGE 

const currentUser = {
    name: "JULIUS",
    orders: [
        { date: "Feb 14, 2026", total: 320, items: ["Headphones", "Watch"] }
    ]
};

const userName = document.querySelector(".user-name");

if (userName) {
    userName.textContent = currentUser.name;
}

const orderList = document.querySelector(".order-history-list");

if (orderList) {
    currentUser.orders.forEach(order => {
        const li = document.createElement("li");

        li.innerHTML = `
            <details>
                <summary>Order</summary>
                <p>Date: ${order.date}</p>
                <p>Total: $${order.total}</p>
            </details>
        `;

        orderList.appendChild(li);
    });
}

const cartItemsEl = document.getElementById("cart-items");
const cartSubEl = document.getElementById("cart-sub");
const cartTaxEl = document.getElementById("cart-tax");
const cartTotalEl = document.getElementById("cart-total");

const sideCart = document.getElementById("sideCart");
const closeCart = document.getElementById("closeCart");
const clearCart = document.getElementById("clearCart");
const confirmCart = document.getElementById("confirmCart");
const cartIcon = document.querySelector(".cart-icon");

let cart = [];
const cartcont = document.getElementById("cart-count");


// ========== SHOW / HIDE CART ==========
cartIcon.addEventListener("click", () => {
    sideCart.classList.add("active");
});

closeCart.addEventListener("click", () => {
    sideCart.classList.remove("active");
});
// ===================== SEARCH FUNCTION =====================
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    document.querySelectorAll(".products").forEach(product => {
        const name = product.querySelector("h2").innerText.toLowerCase();
        product.style.display = name.includes(value) ? "block" : "none";
    });
});
// ===================== FILTER FUNCTION =====================
const filterSelect = document.getElementById("filterSelect");

filterSelect.addEventListener("change", () => {
    const value = filterSelect.value;

    document.querySelectorAll(".products").forEach(product => {
        const name = product.querySelector("h2").innerText.toLowerCase();

        if (value === "all") {
            product.style.display = "block";
        } 
        else if (value === "dress" && name.includes("dress")) {
            product.style.display = "block";
        }
        else if (value === "jewelry" && name.includes("jewl")) {
            product.style.display = "block";
        }
        else {
            product.style.display = "none";
        }
    });
});

// ===================== ADD TO CART =====================
document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", e => {

        const product = e.target.closest(".products");
        const title = product.querySelector("h2").innerText;
        const price = parseFloat(product.querySelector(".pruducts-price span").innerText.replace("$",""));

        const existing = cart.find(item => item.title === title);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ title, price, quantity: 1 });
        }

        updateCart();
    });
});
function updateCart() {
    cartItemsEl.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
        <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
        <span>${item.title} - $${item.price * item.quantity}</span>

        <div style="display:flex; gap:6px; align-items:center;">
            <button onclick="decreaseQty('${item.title}')">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQty('${item.title}')">+</button>
            <button class="remove-btn" onclick="removeItem('${item.title}')">X</button>
        </div>
    </div>
`;
        cartItemsEl.appendChild(li);
    });
    // // plus
    // document.querySelectorAll("plus").forEach(btn=> {
    //     btn.addEventListener("click", () => {
    //         const i = btn.dataset.index;
    //         cart[i].quantity++;
    //         updateCart();
    //     });
    // })
    // // minus
    // document.querySelectorAll("minus").forEach(btn=> {
    //     btn.addEventListener("click", () => {
    //         const i = btn.dataset.index;
    //         cart[i].quantity--;
    //         if (cart[i].quantity <= 0) cart.splice(i, 1);
    //         updateCart();
    //     });
    // })

    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    cartSubEl.innerText = subtotal.toFixed(2);
    cartTaxEl.innerText = tax.toFixed(2);
    cartTotalEl.innerText = total.toFixed(2);
    cartcont.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function removeItem(title) {
    cart = cart.filter(item => item.title !== title);
    updateCart();
}
function increaseQty(title) {
    const item = cart.find(i => i.title === title);
    item.quantity++;
    updateCart();
}


function decreaseQty(title) {
    const item = cart.find(i => i.title === title);
    
    if (item.quantity > 1) {
        item.quantity--;
    } else {
        // لو صار صفر ينحذف
        cart = cart.filter(i => i.title !== title);
    }
    updateCart();
}
clearCart.addEventListener("click", () => {
    cart = [];
    updateCart();
});
confirmCart.addEventListener("click", () => {
    alert("تم إكمال طلبك بنجاح! 🤍");
    cart = [];
    updateCart();
});
cartcont.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);

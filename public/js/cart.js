// cart.js — manage cart page, update qty, remove, checkout

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateNavCount();
}
function updateNavCount() {
  const el = document.getElementById("navCartCount");
  if (!el) return;
  const count = getCart().reduce((s, it) => s + (it.quantity || 1), 0);
  el.textContent = count;
}

function renderCart() {
  const cartList = document.getElementById("cartList");
  const subtotalEl = document.getElementById("subtotal");
  if (!cartList) return;

  const cart = getCart();
  cartList.innerHTML = "";
  if (!cart.length) {
    cartList.innerHTML = `<div style="padding:20px;background:var(--card);border-radius:10px;text-align:center;color:var(--muted)">Your cart is empty.</div>`;
    subtotalEl.textContent = "0";
    updateNavCount();
    return;
  }

  let subtotal = 0;
  cart.forEach((item, idx) => {
    subtotal += item.price * (item.quantity || 1);
    const div = document.createElement("div");
    div.className = "cart-card";
    div.innerHTML = `
      <img src="${item.image}" alt="${escapeHtml(item.name)}">
      <div class="cart-info">
        <h4 style="margin:0">${escapeHtml(item.name)}</h4>
        <p style="margin:6px 0;color:var(--muted)">₹${item.price.toFixed(0)} each</p>
        <div style="display:flex;gap:8px;align-items:center">
          <input class="qty-input" type="number" min="1" value="${item.quantity || 1}" data-idx="${idx}">
          <button class="remove-btn" data-idx="${idx}">Remove</button>
        </div>
      </div>
    `;
    cartList.appendChild(div);
  });

  subtotalEl.textContent = `₹${subtotal.toFixed(0)}`;
  // attach listeners
  cartList.querySelectorAll(".qty-input").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const i = Number(e.target.dataset.idx);
      const val = Number(e.target.value) || 1;
      updateQuantity(i, val);
    });
  });
  cartList.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.target.dataset.idx);
      removeItem(i);
    });
  });

  updateNavCount();
}

function updateQuantity(index, quantity) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].quantity = quantity;
  saveCart(cart);
  renderCart();
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

function escapeHtml(str = "") {
  return str.replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#039;"}[m]));
}

// Checkout: send order to backend
async function checkout() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login to place order.");
    return window.location.href = "login.html";
  }

  const cart = getCart();
  if (!cart.length) {
    alert("Cart is empty.");
    return;
  }

  const products = cart.map(i => ({ product: i.id, quantity: i.quantity || 1 }));
  const total = cart.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ products, total })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Order failed");
    }
    const data = await res.json();
    // optionally save last order id to show on order page
    localStorage.removeItem("cart");
    updateNavCount();
    window.location.href = "order.html";
  } catch (err) {
    console.error(err);
    alert(err.message || "Failed to place order");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) checkoutBtn.addEventListener("click", checkout);
});

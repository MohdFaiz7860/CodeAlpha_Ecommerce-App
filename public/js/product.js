// product.js — product details & add-to-cart from product page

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

async function fetchProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) return showNotFound();

  const imgEl = document.getElementById("prdImg");
  const titleEl = document.getElementById("prdTitle");
  const descEl = document.getElementById("prdDesc");
  const longEl = document.getElementById("prdLong");
  const priceEl = document.getElementById("prdPrice");
  const addBtn = document.getElementById("addToCartBtn");

  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) throw new Error("Product not found");
    const p = await res.json();

    imgEl.src = p.image || "./assets/products/sample.jpg";
    titleEl.textContent = p.name;
    descEl.textContent = p.description ? p.description.slice(0,120) + (p.description.length>120?"...":"") : "";
    longEl.textContent = p.description || "";
    priceEl.textContent = `₹${Number(p.price).toFixed(0)}`;

    addBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const qty = parseInt(document.getElementById("qtyInput").value) || 1;
      addToCart(p, qty);
    });

    updateNavCount();
  } catch (err) {
    console.error(err);
    showNotFound();
  }
}

function showNotFound() {
  const main = document.querySelector("main");
  if (main) main.innerHTML = "<p>Product not found.</p>";
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const id = product._id || product.id;
  const idx = cart.findIndex(i => i.id === id);
  if (idx > -1) {
    cart[idx].quantity = (cart[idx].quantity || 1) + quantity;
  } else {
    cart.push({
      id,
      name: product.name,
      price: Number(product.price),
      image: product.image || "./assets/products/sample.jpg",
      quantity
    });
  }
  saveCart(cart);
  alert(`${product.name} (${quantity}) added to cart`);
}

document.addEventListener("DOMContentLoaded", fetchProduct);

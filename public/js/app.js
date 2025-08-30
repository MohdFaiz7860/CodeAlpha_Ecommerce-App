// Products Data
const products = [
  {
    id: 1,
    name: "Smartphone",
    description: "Latest 5G smartphone with high performance.",
    price: 59999,
    image: "./assets/products/phone.jpg"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Fitness tracking and notification support.",
    price: 14999,
    image: "./assets/products/watch.jpg"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    description: "High-quality sound with deep bass.",
    price: 7999,
    image: "./assets/products/speaker.jpg"
  },
  {
    id: 4,
    name: "Fast Charger",
    description: "45W ultra-fast charging for all devices.",
    price: 1999,
    image: "./assets/products/charger.jpg"
  }
];

// Select products container
const productsContainer = document.getElementById("products");

// Render products
function renderProducts() {
  productsContainer.innerHTML = products
    .map(
      (product) => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <h4>${product.name}</h4>
      <p>${product.description}</p>
      <div class="price-cart">
        <span class="price">₹${product.price}</span>
        <button class="btn add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `
    )
    .join("");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  alert(`${product.name} added to cart!`);
}

renderProducts();

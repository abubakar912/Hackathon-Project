const API_URL = "https://fakestoreapi.com/products";
const productList = document.getElementById("product-list");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const cartCount = document.getElementById("cart-count");

async function loadProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  filterProducts(data);
  priceRange.addEventListener("input", () => {
    priceValue.textContent = priceRange.value;
    filterProducts(data);
  });
}

function renderProducts(products) {
  productList.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" class="h-40 w-full object-contain mb-4">
      <h2 class="text-sm font-semibold mb-2">${p.title}</h2>
      <p class="text-lg font-bold text-blue-600 mb-4">$${p.price}</p>
      <button class="btn-primary add-to-cart" data-id="${p.id}">Add to Cart</button>
    `;
    productList.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart").forEach(btn =>
    btn.addEventListener("click", addToCart)
  );
}

function filterProducts(data) {
  const maxPrice = parseFloat(priceRange.value);
  const filtered = data.filter(p => p.price <= maxPrice);
  renderProducts(filtered);
}

function addToCart(e) {
  const id = e.target.dataset.id;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find(i => i.id == id);
  if (item) item.quantity++;
  else cart.push({ id, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalQty;
}

loadProducts();
updateCartCount();

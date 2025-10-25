const cartItemsContainer = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");

async function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="text-center text-gray-600">Your cart is empty 😢</p>`;
    totalPriceEl.textContent = 0;
    return;
  }

  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id == item.id);
    if (!product) return;
    const subtotal = product.price * item.quantity;
    total += subtotal;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="flex items-center gap-4">
        <img src="${product.image}" alt="${product.title}" class="h-16 w-16 object-contain">
        <div>
          <h3 class="font-semibold">${product.title}</h3>
          <p class="text-blue-600 font-bold">$${product.price}</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button class="decrease" data-id="${product.id}">-</button>
        <span class="font-semibold">${item.quantity}</span>
        <button class="increase" data-id="${product.id}">+</button>
        <button class="delete" data-id="${product.id}">x</button>
      </div>
    `;
    cartItemsContainer.appendChild(div);
  });

  totalPriceEl.textContent = total.toFixed(2);
  document.querySelectorAll(".increase").forEach(btn => btn.addEventListener("click", updateQuantity));
  document.querySelectorAll(".decrease").forEach(btn => btn.addEventListener("click", updateQuantity));
  document.querySelectorAll(".delete").forEach(btn => btn.addEventListener("click", deleteItem));
}

function updateQuantity(e) {
  const id = e.target.dataset.id;
  const action = e.target.classList.contains("increase") ? "increase" : "decrease";
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find(i => i.id == id);
  if (!item) return;
  if (action === "increase") item.quantity++;
  else item.quantity = Math.max(1, item.quantity - 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function deleteItem(e) {
  const id = e.target.dataset.id;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(i => i.id != id);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();

const orderSummary = document.getElementById("order-summary");
const orderTotal = document.getElementById("order-total");
const form = document.getElementById("checkout-form");

async function loadSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    orderSummary.innerHTML = `<p>Your cart is empty.</p>`;
    orderTotal.textContent = "0";
    return;
  }

  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  orderSummary.innerHTML = "";
  let total = 0;
  let orderItems = [];

  cart.forEach(item => {
    const product = products.find(p => p.id == item.id);
    if (!product) return;
    const subtotal = product.price * item.quantity;
    total += subtotal;

    orderItems.push({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: item.quantity,
      subtotal: subtotal.toFixed(2)
    });

    const li = document.createElement("li");
    li.className = "flex justify-between";
    li.innerHTML = `<span>${product.title} x ${item.quantity}</span><span>$${subtotal.toFixed(2)}</span>`;
    orderSummary.appendChild(li);
  });

  orderTotal.textContent = total.toFixed(2);

  // Store items temporarily in memory for later use
  window.currentOrderItems = orderItems;
  window.currentOrderTotal = total.toFixed(2);
}

// Handle form submission
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const payment = document.getElementById("payment").value;

  if (!name || !email || !address || !payment) {
    alert("Please fill in all fields before placing your order.");
    return;
  }

  // Prepare order data
  const newOrder = {
    customer: { name, email, address, payment },
    items: window.currentOrderItems || [],
    total: window.currentOrderTotal || "0",
    date: new Date().toLocaleString()
  };

  // Save to localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart
  localStorage.removeItem("cart");

  alert("✅ Order placed successfully! Your order has been saved.");
  window.location.href = "index.html";
});

loadSummary();

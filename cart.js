const cart = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cart-container");
const totalText = document.getElementById("total");

let total = 0;

if (cart.length === 0) {
  container.innerHTML = "<p>Cart is empty</p>";
}

cart.forEach((item, index) => {
  total += item.price;

  container.innerHTML += `
    <div class="product-card">
      <img src="${item.image}">
      <div class="product-title">${item.name}</div>
      <div class="price">₹${item.price}</div>
      <button class="btn" onclick="removeItem(${index})">Remove</button>
    </div>
  `;
});

totalText.innerText = "Total: ₹" + total;

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function payNow() {
  alert("Payment gateway coming soon");
}

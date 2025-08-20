// Initialize or retrieve cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(id, name, price, img) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Load cart on cart.html
function loadCart() {
  const cartTable = document.getElementById("cart-items");
  const totalBox = document.getElementById("cart-total");
  if (!cartTable || !totalBox) return;

  cartTable.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartTable.innerHTML = "<tr><td colspan='5'>Your cart is empty.</td></tr>";
    totalBox.innerText = "Rs. 0";
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    cartTable.innerHTML += `
      <tr>
        <td><img src="${item.img}" /></td>
        <td>${item.name}</td>
        <td>Rs. ${item.price}</td>
        <td>${item.qty}</td>
        <td>Rs. ${subtotal}</td>
        <td><button onclick="deleteItem(${index})">Delete</button></td>
      </tr>
    `;
  });

  totalBox.innerText = `Rs. ${total}`;
}

// Delete item from cart
function deleteItem(index) {
  if (confirm("Are you sure you want to remove this item?")) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart(); // reload table
  }
}

// Handle checkout form
function handleCheckout(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !phone || !address || !email) {
    alert("Please fill in all fields!");
    return;
  }

  alert(`Thank you ${name}, your order has been placed!`);
  cart = [];
  localStorage.removeItem("cart");
  location.href = "index.html";
}

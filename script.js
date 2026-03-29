let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product + " added to cart!");
}

function loadCart() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItems = document.getElementById("cart-items");
  let total = 0;
  cartItems.innerHTML = "";
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.product + " - $" + item.price;
    cartItems.appendChild(li);
    total += item.price;
  });
  document.getElementById("total").textContent = "Total: $" + total;
}

function searchProducts() {
  let input = document.getElementById("search").value.toLowerCase();
  let products = document.querySelectorAll(".product-card");
  products.forEach(p => {
    let name = p.querySelector("h3").textContent.toLowerCase();
    p.style.display = name.includes(input) ? "block" : "none";
  });
}

function filterCategory() {
  let category = document.getElementById("category").value;
  let products = document.querySelectorAll(".product-card");
  products.forEach(p => {
    let productCategory = p.getAttribute("data-category");
    p.style.display = (category === "all" || category === productCategory) ? "block" : "none";
  });
}

function filterPrice() {
  let priceLimit = document.getElementById("price").value;
  let products = document.querySelectorAll(".product-card");
  products.forEach(p => {
    let productPrice = parseInt(p.getAttribute("data-price"));
    if(priceLimit === "all" || productPrice <= parseInt(priceLimit)) {
      p.style.display = "block";
    } else {
      p.style.display = "none";
    }
  });
}

window.onload = function() {
  if(document.getElementById("cart-items")) {
    loadCart();
  }
};

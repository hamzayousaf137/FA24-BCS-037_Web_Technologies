// Cart page: list the items, change quantity, remove, show the total
const content = document.getElementById("cart-content");

async function showCart() {
  const products = await getProducts();

  // Join each cart item with its product details (like routes/shop/cart.js in the MERN project)
  const items = cart
    .map(function (item) {
      return {
        product: products.find(function (p) {
          return p.id === item.productId;
        }),
        quantity: item.quantity
      };
    })
    .filter(function (item) {
      return item.product; // drop items whose product was not found
    });

  if (items.length === 0) {
    content.innerHTML = '<p>Your cart is empty. <a href="index.html">Go shopping</a></p>';
    return;
  }

  // Total = price x quantity of every item, added together
  const total = items.reduce(function (sum, item) {
    return sum + item.product.price * item.quantity;
  }, 0);

  // One table row for every item
  const rows = items
    .map(function (item) {
      return `
        <tr>
          <td><img src="${item.product.image}" class="cart-image" alt="${item.product.name}"> ${item.product.name}</td>
          <td>${formatPrice(item.product.price)}</td>
          <td><input type="number" min="1" value="${item.quantity}" class="quantity-box qty-input" data-id="${item.product.id}"></td>
          <td>${formatPrice(item.product.price * item.quantity)}</td>
          <td><button class="btn btn-danger btn-sm remove-btn" data-id="${item.product.id}">Remove</button></td>
        </tr>`;
    })
    .join("");

  content.innerHTML = `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th>Action</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="d-flex justify-content-between align-items-center">
      <h3>Total: ${formatPrice(total)}</h3>
      <a href="checkout.html" class="btn btn-primary">Proceed to Checkout</a>
    </div>`;
}

// Remove button clicked
content.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    removeFromCart(Number(event.target.dataset.id));
    showCart(); // draw the cart again
  }
});

// Quantity box changed
content.addEventListener("change", function (event) {
  if (event.target.classList.contains("qty-input")) {
    let quantity = parseInt(event.target.value);

    if (!quantity || quantity < 1) {
      quantity = 1;
    }

    changeQuantity(Number(event.target.dataset.id), quantity);
    showCart();
  }
});

showCart();

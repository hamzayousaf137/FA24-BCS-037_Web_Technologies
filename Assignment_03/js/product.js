// Product page: product.html?id=3 shows the product with id 3
const productBox = document.getElementById("product");

async function showProduct() {
  const products = await getProducts();

  // read the id from the address bar (if there is none, show product 1)
  const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
  const product = products.find(function (p) {
    return p.id === id;
  });

  if (!product) {
    productBox.innerHTML = "<p>Product not found.</p>";
    return;
  }

  productBox.innerHTML = `
    <div class="col-12 col-md-6 mb-4">
      <img src="${product.image}" class="img-fluid" alt="${product.name}">
    </div>
    <div class="col-12 col-md-6">
      <h1>${product.name}</h1>
      <h3 class="price">${formatPrice(product.price)}</h3>
      <p>${product.description}</p>

      <label for="qty">Quantity</label><br>
      <input type="number" id="qty" value="1" min="1" class="quantity-box">
      <br><br>
      <button class="btn btn-primary" id="add-btn">Add to Cart</button>
    </div>`;

  // the button was just created, so the listener is added here
  document.getElementById("add-btn").addEventListener("click", function () {
    let quantity = parseInt(document.getElementById("qty").value);

    // empty, zero or negative number -> use 1
    if (!quantity || quantity < 1) {
      quantity = 1;
    }

    addToCart(product.id, quantity);
    showMessage(quantity + " item(s) added to cart", "success");
  });
}

showProduct();

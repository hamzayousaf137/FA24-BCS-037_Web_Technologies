// Product page: product.html?id=<id> shows that product (GET /api/products/:id)
const productBox = document.getElementById("product");

async function showProduct() {
  // read the id from the address bar
  let id = new URLSearchParams(window.location.search).get("id");

  // no id in the address? show the first product
  if (!id) {
    const products = await getProducts();
    id = products.length > 0 ? products[0]._id : "";
  }

  let product = null;
  try {
    const response = await fetch("/api/products/" + id);
    // 200 -> we got the product, 404 -> there is no such product
    if (response.ok) {
      product = await response.json();
    }
  } catch (err) {
    console.error(err);
  }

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

    addToCart(product._id, quantity);
    showMessage(quantity + " item(s) added to cart", "success");
  });
}

showProduct();

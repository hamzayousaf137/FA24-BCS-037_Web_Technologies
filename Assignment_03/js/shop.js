// Home page: build the product cards from products.json
const grid = document.getElementById("grid");

// One product -> one card (like views/partials/product-card.ejs in the MERN project)
function makeCard(product) {
  return `
    <div class="col">
      <div class="card">
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
        </a>
        <div class="card-body">
          <h5>${product.name}</h5>
          <p>${formatPrice(product.price)}</p>
          <button class="btn btn-primary add-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

async function showProducts() {
  const products = await getProducts();
  // map turns every product into card HTML, join glues all the cards together
  grid.innerHTML = products.map(makeCard).join("");
}

// One click listener on the whole grid. If an "Add to Cart" button was clicked, add that product.
grid.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id);
    addToCart(id, 1);
    showMessage("Item added to cart", "success");
  }
});

showProducts();

// Home page: build the product cards from the products sent by the API
const grid = document.getElementById("grid");

// One product -> one card
function makeCard(product) {
  return `
    <div class="col">
      <div class="card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5>${product.name}</h5>
          <p class="price">${formatPrice(product.price)}</p>
          <p>${product.description}</p>
        </div>
      </div>
    </div>`;
}

async function showProducts() {
  const products = await getProducts();
  // map turns every product into card HTML, join glues all the cards together
  grid.innerHTML = products.map(makeCard).join("");

  if (products.length > 0) {
    showMessage(products.length + " products loaded from the API", "success");
  }
}

showProducts();

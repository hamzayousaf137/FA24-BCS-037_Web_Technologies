var products = [
  "Headphones", "Smart Watch", "Backpack", "Sneakers", "Sunglasses",
  "Water Bottle", "Keyboard", "Mouse", "Laptop", "Phone Charger"
];

var search = document.getElementById("search");
var list = document.getElementById("productList");

function showProducts() {
  var text = search.value.trim().toLowerCase();
  list.innerHTML = "";

  products.forEach(function (name) {
    if (name.toLowerCase().includes(text)) {
      var item = document.createElement("li");
      item.className = "list-group-item";
      item.textContent = name;
      list.appendChild(item);
    }
  });

  if (list.innerHTML === "") {
    list.innerHTML = '<li class="list-group-item">No products found</li>';
  }
}

search.addEventListener("input", showProducts);
showProducts();

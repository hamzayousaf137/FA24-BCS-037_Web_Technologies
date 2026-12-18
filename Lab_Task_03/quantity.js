var quantity = 1;
var output = document.getElementById("quantity");

document.getElementById("plus").addEventListener("click", function () {
  quantity++;
  output.textContent = quantity;
});

document.getElementById("minus").addEventListener("click", function () {
  // never go below 1
  if (quantity > 1) {
    quantity--;
    output.textContent = quantity;
  }
});

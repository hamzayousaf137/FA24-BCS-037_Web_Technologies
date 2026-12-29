// Personal numbers for FA24-BCS-037
const N = 37;

module.exports = {
  N,
  Q: (N % 5) + 3, // 5: most of one product a cart may hold
  T: N * 100, // 3700: subtotal from which shipping is free
  SHIPPING: 200,
};

const Product = require('./shop.cjs/models/products');
const Cart = require('./shop.cjs/models/cart');
const { formatPrice, formatDate } = require('./shop.cjs/utils/formatter');
const { calculateTax, calculateDiscount } = require('./shop.cjs/utils/calculator');

const product1 = new Product("Laptop", 1500, 10);
const product2 = new Product("Phone", 800, 5);

const cart = new Cart();
cart.addProduct(product1);
cart.addProduct(product2);

console.log("Total items:", cart.getItemCount());
console.log("Total price:", formatPrice(cart.getTotal()));

const tax = calculateTax(cart.getTotal(), 15);
console.log("Tax:", formatPrice(tax));

console.log("Today:", formatDate(new Date()));

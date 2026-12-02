const productName = "Laptop";
const productPrice = 150000;
const quantity = 2;
const discount = 10;

const totalPrice = productPrice * quantity;
const discountAmount = totalPrice * discount / 100;
const finalTotal = totalPrice - discountAmount;

console.log("Product Name:", productName);
console.log("Product Price:", productPrice);
console.log("Quantity:", quantity);
console.log("Discount:", discount + "%");
console.log("Total Price:", totalPrice);
console.log("Discount Amount:", discountAmount);
console.log("Final Total:", finalTotal);
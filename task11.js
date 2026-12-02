let firstNumber = 100;
let secondNumber = 200;

console.log("Before swapping:");
console.log(firstNumber);
console.log(secondNumber);

let temporaryNumber = firstNumber;
firstNumber = secondNumber;
secondNumber = temporaryNumber;

console.log("After swapping:");
console.log(firstNumber);
console.log(secondNumber);
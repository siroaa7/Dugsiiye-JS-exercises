
// Exercise 21: Use the reduce method to calculate the product of all numbers in an array.
const numbers = [1, 2, 3, 4, 5];

const result = numbers.reduce((result, number) => result * number, 1);

console.log(result);
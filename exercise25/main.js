// Exercise 25: Use the spread operator to create a new array that combines two existing arrays.

let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5, 6];

console.log(arr2);


// Exercise 25: Use the spread operator to create a function that takes any number of arguments and returns their product.
function product (...numbers) {
    return numbers.reduce((result, number) => result * number, 1);
}

console.log(product(1, 2, 3, 4));
console.log(product(5, 6));
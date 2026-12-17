
// Exercise 24: Write a function that calculates the area of a rectangle. The function should take two parameters: width and height. If only one parameter is provided, assume it is a square and calculate the area accordingly.
let calculateArea = (width, height) => {
    if (height === undefined) {
        height = width;
    }
    return width * height;
};
console.log(calculateArea(4, 10));
console.log(calculateArea(5));
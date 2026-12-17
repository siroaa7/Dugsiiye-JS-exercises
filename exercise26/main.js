
// block the execution of the code until the user clicks ok on the alert message
/* function message(){
    alert("Click ok to continue");

    return {id: 1, name: "Adam", age: 20};
}

console.log("Message function called");

const result = message();
console.log("User ID: " + result.id);
console.log("this message is blocked until user data is fetched");

 */
// Exercise 26: Use setTimeout to simulate an asynchronous operation. Create a function that fetches user data after a delay of 2 seconds and logs it to the console.
function getUserData(){
    setTimeout(() => {
        console.log("User data fetched");
    }, 2000);
}

console.log("Fetching user data...");

getUserData();

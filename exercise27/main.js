
// Exercise 27: Create a function that returns a promise which resolves after 2 seconds with an object containing user data (e.g., { id: 1, name: "Adam", age: 20 }). Use the .then() method to log the user data to the console. Handle any potential errors using .catch().
function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = false; // Simulate success or failure
            if (success) {
                resolve({ id: 1, name: "Adam", age: 20 });
            }else {
                reject("Failed to fetch user data");
            }
        }, 2000);
    });
}

fetchUserData()
    .then(userData => console.log("User Data:", userData))
    .catch(error => console.error("Error:", error));
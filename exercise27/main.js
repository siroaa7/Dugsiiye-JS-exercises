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
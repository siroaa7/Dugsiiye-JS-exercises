function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Simulate success or failure
            if (success) {
                resolve({ id: 1, name: "Adam", age: 20 });
            }else {
                reject("Failed to fetch user data");
            }
        }, 2000);
    });
}

async function getUserData() {
try{
    const userData = await fetchUserData();
    console.log("User Data:", userData);

} catch (error) {
    console.error("Error:", error);
}
}

getUserData();
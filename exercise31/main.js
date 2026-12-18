// Exercise 31: Fetch data from an API and log the list of users to the console.

async function fetchUserData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("list of users:", data);
    } catch (error) {
        console.error("Error fetching user data:", error);
    }
}
fetchUserData();
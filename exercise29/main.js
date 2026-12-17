async function fetSjasonData() {
    // Fetch the data from the JSON file
    const response = await fetch('data.json');
    const data = await response.json();
    console.log("Fetched data:",data);

}
fetSjasonData();

// Exercise 34: Write a function that adds a new item to a list when a button is clicked. The function should create a new list item element, set its text content, and append it to the existing list. Additionally, write another function that removes the last item from the list when another button is clicked.
const addItem =() => {
    const data = document.querySelector('#itemList');
    const newItem = document.createElement('li');
    newItem.textContent = 'New Item';
    data.appendChild(newItem);
}

const removeItem = () => {
    const data = document.querySelector('#itemList');
    if (data.lastChild) {
        data.removeChild(data.lastChild);
    } else {
        alert('No more items to remove!');
    }

}
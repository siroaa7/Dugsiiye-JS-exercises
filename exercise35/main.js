function changeImage() {
document.querySelector('#image');

    const src = prompt('Enter the new image URL:');
    const borderColor = prompt('Enter the border color:');
    const width = prompt('Enter the width (in pixels):');
    const height = prompt('Enter the height (in pixels):');
    const borderRadius = prompt('Enter the border radius (in pixels):');

    image.setAttribute('src', src);
    image.style.borderColor = borderColor;
    image.style.borderStyle = 'solid';
    image.style.borderWidth = '3px';
    image.style.width = `${width}px`;
    image.style.height = `${height}px`;
    image.style.borderRadius = `${borderRadius}px`;

}

function setLightMode() {
    document.body.style.backgroundColor = "";
    document.body.style.color = "black"
}

const setDarkMode = () => {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white"
}

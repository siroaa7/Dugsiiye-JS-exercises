const preview = document.querySelector("#preview");
const colorPicker = document.querySelector("#color");
const colorDisplay = document.querySelector("#colorDisplay");
const clearBtn = document.querySelector("#clearBtn");


colorPicker.addEventListener('input', function(){
    const selectedColor = colorPicker.value;
    preview.style.backgroundColor = selectedColor;
    addToColorHistory(selectedColor);
})

function addToColorHistory(color){
    colorDisplay.textContent = color;
    colorDisplay.style.color = color;
}

clearBtn.addEventListener('click', function(){
    colorDisplay.innerHTML = '';
    preview.style.backgroundColor = "white";
    colorPicker.value = "white";
})
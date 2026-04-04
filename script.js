// Container creation and style
// Contaians the divs matrix

const container = document.querySelector("#container");
let containerSize = 400;
container.style.width = containerSize + "px";
container.style.height = containerSize + "px";
container.style.display = "flex";
container.style.margin = "10px";
container.style.justifyContent = "space-evenly"; // ? doesn't work

// Button to change the matrix size
let promptedSize = 16;
let correctPromptedSize = promptedSize;  // in case the promted number is not valid the previous valid number remains
const button = document.querySelector(".matrixSizeButton");
button.addEventListener("click", () => {
     promptedSize = prompt("Matrix size, (max 100)", "16");

     if( 0 > Number(promptedSize) || Number(promptedSize) > 100) {  // accepts only numbers between 0 and 100
        alert("Write a number within the range 0 - 100")} else {
            correctPromptedSize = promptedSize;
            matrix(correctPromptedSize); // in case the promted number is not valid the previous valid number remains
        };

}
)
// Button to clear the matrix

const clearButton = document.querySelector(".clearButton");
clearButton.addEventListener("click", () => {
    container.innerHTML = "";
    matrix(correctPromptedSize); // in case the promted number is not valid the previous valid number remains
}
)

let fill = "black";

// Button for colored pixel
const colorButton = document.querySelector(".colorButton");
colorButton.addEventListener("click", () => {
    fill = "color";   
}
)

// Button for black pixel
const blackButton = document.querySelector(".blackButton");
blackButton.addEventListener("click", () => {
    fill = "black";   
}
)


//Function creates matrix

function matrix(size) {
    container.innerHTML = ""; // Erase the container so a new matrix can be created from a blank space
    let matrixSize = size;
    matrixSize = matrixSize - 1;
    let celSize = containerSize / size; // atomatic calculation of the cell (div) size depending on the matrix and container size
    let rows = [];
    let cols = [];

    for (let i = 0; i <= matrixSize; i++) {
        rows[i] = [];  // create a column first as an empty array prepared to receive rows of divs
        cols[i] = document.createElement("div"); // create first div element of the column
        cols[i].style.flexDirection = "column";

        for (let j = 0; j <= matrixSize; j++) {
            rows[i].push("") // creates a clumn "slot" so the rows can be placed 
            rows[i][j] = document.createElement("div"); // creates div element on each row
            rows[i][j].style.backgroundColor = "grey";
            rows[i][j].style.width = celSize + "px";
            rows[i][j].style.height = celSize + "px";
            rows[i][j].style.border = "1px solid white";

            // Event Listener
            rows[i][j].addEventListener("mouseover", (item) => {
                if(fill == "color") {
                item.target.style.backgroundColor = rndRGB();   // In case the color button is pressed
                } else {
                    item.target.style.backgroundColor = "black"}; // In case the black button is pressed (default)

                item.target.style.opacity = opacityIncrease();
            }
            )

            cols[i].appendChild(rows[i][j]);// puts the rows under the column parent
        }

        container.appendChild(cols[i]);  // puts the columns inside de container parent
    }
}

// Change color randomly

function rndRGB() {
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);
    let rgb = `rgb(${r},${g},${b})`
    return rgb
};

// Change opacity by increments of 10% from 0 to 1 and starts over
let opacityVal = 0;
function opacityIncrease() {
    opacity = (((opacityVal++) % 11) / 10);
    return `${opacity}`

}



matrix(16);  // initialize matrix




const container = document.querySelector("#container");
let containerSize = 400;
container.style.width = containerSize + "px";
container.style.height = containerSize + "px";
container.style.display = "flex";
container.style.margin = "10px";

const button = document.querySelector(".matrixSizeButton");
button.addEventListener("click", () => {
    console.log("click");
    let promptedSize = prompt("Matrix size");
    matrix(promptedSize);
}
)




function matrix(size) {
    container.innerHTML = "";
    let matrixSize = size;
    matrixSize = matrixSize - 1;
    let celSize = containerSize/size;
    let rows = [];
    let cols = [];

    for (let i = 0; i <= matrixSize; i++) {
        rows[i] = [];
        cols[i] = document.createElement("div");
        cols[i].style.flexDirection = "column";
        for (let j = 0; j <= matrixSize; j++) {
            rows[i].push("")
            rows[i][j] = document.createElement("div");
            rows[i][j].style.backgroundColor = "grey";
            rows[i][j].style.width = celSize + "px";
            rows[i][j].style.height = celSize + "px";
            rows[i][j].style.border = "1px solid white";

            rows[i][j].addEventListener("mouseover", (item) => item.target.style.backgroundColor = "black");

            cols[i].appendChild(rows[i][j])
        }

        container.appendChild(cols[i]);
    }
}


matrix(8);




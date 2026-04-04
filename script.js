const container = document.querySelector("#container");
container.style.display = "flex";
container.style.margin = "10px";

const button = document.querySelector(".matrixSizeButton");
button.addEventListener("click", () => {
    console.log("click");
    let promptedSize = prompt("Matrix size");
    matrix(promptedSize);
}
)



let rows = [];
let cols = [];

function matrix(size) {
    let matrixSize = size;
    matrixSize = matrixSize - 1;
    let celSize = "10px";
    rows = [];
    cols = [];

    for (let i = 0; i <= matrixSize; i++) {
        rows[i] = [];
        cols[i] = document.createElement("div");
        cols[i].style.flexDirection = "column";
        for (let j = 0; j <= matrixSize; j++) {
            rows[i].push("")
            rows[i][j] = document.createElement("div");
            rows[i][j].style.backgroundColor = "grey";
            rows[i][j].style.width = celSize;
            rows[i][j].style.height = celSize;
            rows[i][j].style.margin = "1px";

            rows[i][j].addEventListener("mouseover", (item) => item.target.style.backgroundColor = "black");

            cols[i].appendChild(rows[i][j])
        }

        container.appendChild(cols[i]);
    }
}


matrix(16);




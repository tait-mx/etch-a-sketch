const container = document.querySelector("#container");
container.style.display = "flex";


let matrixSize = 16;
matrixSize = matrixSize - 1;
let celSize = "20px";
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
        rows[i][j].style.width = celSize;
        rows[i][j].style.height = celSize;
        rows[i][j].style.margin = "1px";
        cols[i].appendChild(rows[i][j])
    }

    container.appendChild(cols[i]);
}

console.log(rows);


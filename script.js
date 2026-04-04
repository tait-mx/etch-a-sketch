const container = document.querySelector("#container");
container.style.display = "flex";

let col = document.createElement("div");
col.style.flexDirection = "column";

let div1 = document.createElement("div");
div1.style.backgroundColor = "grey";
div1.style.width = "15px";
div1.style.height = "15px";
div1.style.margin = "1px";

let div2 = document.createElement("div");
div2.style.backgroundColor = "grey";
div2.style.width = "15px";
div2.style.height = "15px";
div1.style.margin = "1px";


col.appendChild(div1);
col.appendChild(div2);
container.appendChild(col);

let divs = [];
divs.length = 16;
let size = divs.length;

/*
function createDivs(array) {

    for (let i = 0; i <= size; i++) {
        divs[i] = document.createElement("div")
        divs[i].classList.add("divsClass");
        divs[i].style.backgroundColor = "grey";
        divs[i].style.margin = "1px";
        divs[i].style.width = "15px";
        divs[i].style.height = "15px";
        container.appendChild(divs[i]);
    }
    console.log(array)
}

createDivs(divs);
*/



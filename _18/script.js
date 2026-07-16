// document.getElementById("id")

let element__ = document.getElementById("myH");
//  ==> statement
let x = 5;
let y = 4;
let z = x + y;

function add() {
    let x = 5;
    let y = 4;
    let z = x + y;
}
// add
// event
// listen
// listener

// click
// hover

let change = function () {
    element__.style.textAlign = "center";
    element__.style.color = "red";
};

element__.addEventListener("click", change);

// const { createElement } = require("react");

// const btn = document.getElementById(btn);

// btn.addEventListener("click", () => {
//     const obj = document.createElement("div");

//     obj.style.width = "300px";
//     obj.style.height = "300px";
//     obj.style.backgroundColor = "blue";
//     obj.style.position = "absolute";
//     obj.style.left = "100px";

//     let x = Math.random() * window.innerWidth - 5;
//     let y = Math.random() * window.innerHeight - 5;

//     obj.style.left = x + "px";
//     obj.style.right = y + "px";

//     document.body.appendChild(obj);

//     setInterval(() => {
//        obj.remove(); 
//     }, 5000);
// });

function criarQuadrado() {
    const obj = document.createElement("div");

    obj.style.width = "300px";
    obj.style.height = "300px";
    obj.style.backgroundColor = "blue";
    obj.style.position = "absolute";

    let x = Math.random() * (window.innerWidth - 5);
    let y = Math.random() * (window.innerHeight - 5);

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);

    setTimeout(() => {
        obj.remove();
    }, 5000);
}


criarQuadrado();
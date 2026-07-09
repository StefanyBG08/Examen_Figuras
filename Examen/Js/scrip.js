const figura = document.getElementById(figura);
const btnTransformar = document.getElementByI(transformar);
const btnRecolor = document.getElementById(recolor);
let forma = "cuadrado";

let colores = ["yellow","Aqua","fuchsia"];
let posicionColor = 0;
btnTransformar.addEventListener("click",()=>{

    if(forma === "cuadrado"){
        figura.classList.remove("cuadrado");
        figura.classList.add("circulo");
        forma="circulo";
    }else{
        figura.classList.remove("circulo");
        figura.classList.add("cuadrado");
        forma="cuadrado";
    }

});

btnRecolor.addEventListener("click",()=>{

    posicionColor++;

    if(posicionColor >= colores.length){
        posicionColor=0;
    }

    figura.style.backgroundColor = colores[posicionColor];

});
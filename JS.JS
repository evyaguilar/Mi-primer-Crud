let nombre=document.getElementById("nombre")
let edad=document.getElementById("edad")
let curso=document.getElementById("curso")
let maestro=document.getElementById("maestro")
let caja1=document.getElementById("caja1")
let arreglo=[]
let button=document.getElementById("button")
button.addEventListener("click",agregar)
function agregar(){
let n=nombre.value
let e=edad.value
let c=curso.value
let m=maestro.value

const estudiante={
    nombre:n,
    edad:e,
    curso:c,
    maestro:m
    }
    arreglo.push(estudiante)
    caja1.innerHTML=caja1.innerHTML+
    `<div>
    <p>${estudiante.nombre}</p>
    <p>${estudiante.edad}</p>
    <p>${estudiante.curso}</p>
    <p>${estudiante.maestro}</p>
    <hr>
    </div>`

}

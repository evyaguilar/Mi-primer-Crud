let mascota=document.getElementById("mascota")
let persona=document.getElementById("persona")
let edad=document.getElementById("edad")
let raza=document.getElementById("raza")
let arreglo=[]
let caja=document.getElementById("caja")
let button=document.getElementById("button")
button.addEventListener("click",mostrar)
function mostrar(){
let m=mascota.value
let p=persona.value
let e=edad.value
let r=raza.value

const datos={
mascota:m,
persona:p,
edad:e,
raza:r
}
arreglo.push(datos)
caja.innerHTML=caja.innerHTML+
`<div>
<p>${datos.mascota}</p>
<p>${datos.persona}</p>
<p>${datos.edad}</p>
<p>${datos.raza}</p>
<hr>
</div>`
}
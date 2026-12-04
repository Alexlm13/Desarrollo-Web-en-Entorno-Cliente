import { getApiCallback } from "./apiAjax.js";

const parametros=new URLSearchParams(window.location.search);
const id=parametros.get("id");

const mostrarProducto=(dato)=>{
    const contenedor=document.getElementById("detalle");

    const img=document.createElement("img");
    const titulo=document.createElement("p");
    const categoria=document.createElement("p");
    const descripcion=document.createElement("p");
    const precio=document.createElement("p");
    
    img.src=dato.image;
    img.width=250;
    titulo.innerHTML=dato.title;
    categoria.innerHTML=dato.category;
    descripcion.innerHTML=dato.description;
    precio.innerHTML=dato.price;

    contenedor.append(img, titulo, categoria, descripcion, precio);
}

const btn=document.getElementById("btn");
btn.addEventListener("click", ()=>{
        window.location.href="index.html";
})

const mostrarError = () => {
    document.getElementById("detalle").innerHTML = "Se ha producido un error";
}

getApiCallback(`https://fakestoreapi.com/products/${id}`, mostrarProducto, mostrarError);

const main=()=>{
    mostrarProducto();
}

document.addEventListener("DOMContentLoaded", main);
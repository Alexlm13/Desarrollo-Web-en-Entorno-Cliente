import { getApiCallback } from "./apiAjax.js";

const showDatos=(datos)=>{
    console.log("datos", datos)
    const contenedor=document.getElementById("idRespuesta");

    datos.forEach(dato => {
        let tarjeta=document.createElement("div");
        tarjeta.classList.add("tarjeta");
        
        let id=document.createElement("p");
        let title=document.createElement("p");
        let precio=document.createElement("p");
        let imgP=document.createElement("p");
        let img=document.createElement("img");

        id.innerHTML=`<strong>ID:</strong> ${dato.id}`;
        title.innerHTML=`<strong>Producto:</strong> ${dato.title}`;
        precio.innerHTML=`<strong>Precio:</strong> ${dato.price} €`;
        imgP.innerHTML="<strong>Imagen:</strong><br><br>"
        img.src=dato.image;

        tarjeta.appendChild(id);
        tarjeta.appendChild(title);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(imgP);
        imgP.appendChild(img);

        contenedor.appendChild(tarjeta);
    });

}

const mostrarError=()=>{
    let error=document.getElementById('idRespuesta').innerHTML="Se ha producido un error";
    return error;
}

const getDatos=()=>{
    getApiCallback('https://fakestoreapi.com/products',showDatos, mostrarError);
    console.log('cargando datos...')
}

const filtrar=(texto)=>{
    const busqueda=texto.toLowerCase();

    return showDatos()
}


getDatos();
document.getElementById("btn").addEventListener("input", filtrar)
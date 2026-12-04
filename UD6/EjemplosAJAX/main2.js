import { getApiCallback } from "./apiAjax.js";
import { carritoAdd, showCarrito } from "./carrito.js";

let productos=[];

const showDatos=(datos)=>{
    console.log("datos", datos)
    const contenedor=document.getElementById("idRespuesta");
    contenedor.innerHTML="";

    datos.forEach(dato => {

        // Creamos tarjeta del producto
        let tarjeta=document.createElement("div");
        tarjeta.classList.add("tarjeta");
        
        // Creamos los elementos que relacionaremos con las claves del objeto
        let id=document.createElement("p");
        let title=document.createElement("p");
        let precio=document.createElement("p");
        let imgP=document.createElement("p");
        let img=document.createElement("img");
        let btn=document.createElement("button");

        // Le damos valor a los elementos
        id.innerHTML=`<strong>ID:</strong> ${dato.id}`;
        title.innerHTML=`<strong>Producto:</strong> ${dato.title}`;
        precio.innerHTML=`<strong>Precio:</strong> ${dato.price} €`;
        
        imgP.innerHTML="<strong>Imagen:</strong><br><br>"
        img.src=dato.image;
        img.style.cursor="pointer";
        img.addEventListener("click",()=>{
            window.location.href=`detalle.html?id=${dato.id}`;
        })

        btn.textContent="Añadir al carrito";
        btn.classList.add("btnCompra");

        // Añadir producto
        btn.addEventListener("click",()=>{
            carritoAdd(dato);
        });

        // Lo asociamos a la tarjeta
        tarjeta.appendChild(id);
        tarjeta.appendChild(title);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(imgP);
        imgP.appendChild(img);
        tarjeta.appendChild(btn);

        contenedor.appendChild(tarjeta);
    });

}

const guardarYMostrar=(datos)=>{
    productos=datos;
    showDatos(productos);
}

const mostrarError=()=>{
    let error=document.getElementById('idRespuesta').innerHTML="Se ha producido un error";
    return error;
}

const getDatos=()=>{
    getApiCallback('https://fakestoreapi.com/products', guardarYMostrar, mostrarError);
    console.log('cargando datos...')
}

const filtrar=(texto)=>{
    const busqueda=texto.toLowerCase();
    const resultado = productos.filter(p => p.title.toLowerCase().includes(busqueda));
    showDatos(resultado);
}


getDatos();

document.getElementById("buscador").addEventListener("submit", (event)=>{
    event.preventDefault();
    filtrar(document.getElementById("texto").value);
})
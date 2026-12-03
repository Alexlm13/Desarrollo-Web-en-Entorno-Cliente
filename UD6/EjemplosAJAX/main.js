import { getApiCallback } from "./apiAjax.js";

const showTexto=(strDatos)=>{
    document.getElementById("idRespuesta").innerText=strDatos;
}

const showDatos=(datos)=>{
    console.log("datos", datos)
    const contenedor=document.getElementById("idRespuesta");

    datos.forEach(dato => {
        let tarjeta=document.createElement("div");
        tarjeta.classList.add("tarjeta");
        
        let id=document.createElement("p");
        let title=document.createElement("p");
        let precio=document.createElement("p");

        id.innerHTML=`<strong>ID:</strong> ${dato.id}`;
        title.innerHTML=`<strong>Producto:</strong> ${dato.title}`;
        precio.innerHTML=`<strong>Precio:</strong> ${dato.price} €`;

        tarjeta.appendChild(id);
        tarjeta.appendChild(title);
        tarjeta.appendChild(precio);

        contenedor.appendChild(tarjeta);
    });

}

const mostrarError=()=>{
    let error=document.getElementById('idRespuesta').innerHTML="Se ha producido un error";
    return error;
}

const getDatos=()=>{
    // fetch('https://fakestoreapi.com/products')
    //     .then(response=>response.json())
    //     .then((datos)=>{
    //         console.log(datos)
    //         showDatos(datos)
    //     })
    
    // getApi('https://fakestoreapi.com/products').then((datos)=>showDatos(datos))

    getApiCallback('https://fakestoreapi.com/products',showDatos, mostrarError)

        console.log('cargando datos...')
}

// const getDatos=()=>{
//     fetch('https://fakestoreapi.com/products')
//         .then(response=>response.text())
//         .then((texto)=>{
//             console.log(texto)
//             showDatos(texto)
//         })
        

//         console.log('cargando datos...')
// }

getDatos();
document.getElementById("btn").addEventListener("input", filtrar)
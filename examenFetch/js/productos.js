import { getData } from "../data/APIdatos.js";
import { Carrito } from "./Carrito.js";

let productos=[];

let carrito=new Carrito();

const bienvenida=()=>{
    let usuario=JSON.parse(sessionStorage.getItem("usuario"))
    document.getElementById("bienvenida").textContent=`Bienvenido, ${usuario.username}`
}

const showData=(datos)=>{
    productos=datos;
    console.log(datos);
    creaCards(productos)
    console.log(devuelveGeneros(productos))
}

const mensajeError=()=>{
    document.getElementById("mensaje").textContent="Ha ocurrido un error"
}

getData("https://fakestoreapi.com/products", showData, mensajeError);

const creaCard=(datos)=>{
    const card=document.createElement("div");

    const titulo=document.createElement("h4");
    titulo.textContent=datos.title;

    const img=document.createElement("img");
    img.src=datos.image;
    img.width=100;
    img.addEventListener("click", ()=>{
        carrito.add(datos.title);
        const muestaCarrito=document.getElementById("carrito");
        muestaCarrito.textContent="";
        const lista=carrito.dibujaCarrito(datos.title);
        muestaCarrito.appendChild(lista);
    })

    const desc=document.createElement("p");
    desc.textContent=datos.description;

    const precio=document.createElement("p");
    precio.textContent=datos.price+" €";

    const valoracion=document.createElement("p");
    valoracion.textContent=`Rating: Rate: ${datos.rating.rate} - Count: ${datos.rating.count}`;

    card.append(titulo, img, desc, precio, valoracion);

    return card;
}

const creaCards=(arrayProductos)=>{
    const contenedor=document.getElementById("productos");
    contenedor.textContent="";

    arrayProductos.forEach(producto => {
        contenedor.appendChild(creaCard(producto));
    });
}

const filtra=(objFiltro)=>{
    let valorMaximo=Number(objFiltro.valor)

    return productos.filter(p=>{
        if (objFiltro.atributo==="price") {
            return p.price<valorMaximo
        }

        if (objFiltro.atributo==="rate") {
            return p.rating.rate<valorMaximo
        }

        if (objFiltro.atributo==="count") {
            return p.rating.rate<valorMaximo
        }
    })
}

const objAFiltrar=()=>{
    const atributo=document.getElementById("atributo").value;
    const valor=document.getElementById("valor").value;

    const producto={atributo, valor};

    //const arrFiltrado=filtra(producto)

    creaCards(filtra(producto))
}

const devuelveGeneros=(productos)=>{
    const categoria=[];

    productos.forEach((producto)=>{
        if (!categoria.includes(producto.category)) {
            categoria.push(producto.category)
        }
    });

    return categoria;
}

const main=()=>{
    bienvenida();
    creaCards(productos);
    devuelveGeneros(productos);
    document.getElementById("btn").addEventListener("click",objAFiltrar)
}

document.addEventListener("DOMContentLoaded", main)
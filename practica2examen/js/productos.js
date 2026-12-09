import { arrObjBDProductos } from "../datos/BDExamen.js";
import { Carrito } from "./Carrito.js";

const bienvenida=()=>{
    const mensaje=document.getElementById("bienvenido");
    const usuario=JSON.parse(sessionStorage.getItem("usuario"));
    mensaje.textContent=`Bienvenido, ${usuario.username}`;
}

const carrito=new Carrito();

const creaCard=(datos)=>{
    const tarjeta=document.createElement("div");

    const titulo=document.createElement("h4");
    titulo.textContent=datos.title;

    const image=document.createElement("img");
    image.src=datos.image;
    image.addEventListener("click",()=>{
        carrito.add(datos.title);
        const divCarrito=document.getElementById("carrito");
        divCarrito.textContent="";
        const lista=carrito.dibujaCarrito();
        divCarrito.appendChild(lista);
    })

    const descripcion=document.createElement("p");
    descripcion.textContent=datos.description;

    const precio=document.createElement("p");
    precio.textContent=datos.price+" €";

    const rating=document.createElement("p");
    rating.textContent=`Rating: Rate:${datos.rating.rate} - Count:${datos.rating.count}`;

    tarjeta.append(titulo, image, descripcion, precio, rating);

    return tarjeta;
}
console.log(carrito);
const creaCards = (arrayProductos) =>{
    const contenedor=document.getElementById("contenedor");
    contenedor.textContent="";

    arrayProductos.forEach(producto => {
        let card=creaCard(producto);
        contenedor.appendChild(card)
    });
}

const datosAFiltrar=()=>{
    const atributo=document.getElementById("filtro").value;
    const valor=document.getElementById("valor").value;

    let objFiltro={atributo,valor}

    const arrFiltrado=filtra(objFiltro);

    creaCards(arrFiltrado);
}

const filtra=(objFiltro)=>{
    const limite=Number(objFiltro.valor);

    if (objFiltro.atributo === "price") {
        return arrObjBDProductos.filter(p=>{
            return p.price<limite
        })
    }

    if (objFiltro.atributo === "rate") {
        return arrObjBDProductos.filter(p=>{
            return p.rating.rate<limite
        })
    }

    if (objFiltro.atributo === "count") {
        return arrObjBDProductos.filter(p=>{
            return p.rating.count<limite
        })
    }
}

const devuelveGeneros=(arrObjBDProductos)=>{
    const categorias=[];

    arrObjBDProductos.forEach(categoria => {
        if (!categorias.includes(categoria.category)) {
            categorias.push(categoria.category)
        }
    });

    return console.log(categorias);
}

const main=()=>{
    bienvenida();
    creaCards(arrObjBDProductos);

    document.getElementById("btn").addEventListener("click", datosAFiltrar);
    devuelveGeneros(arrObjBDProductos);
}

document.addEventListener("DOMContentLoaded", main)
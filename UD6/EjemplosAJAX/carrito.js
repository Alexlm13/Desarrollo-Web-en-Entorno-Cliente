export const carritoAdd=(item)=>{
    // Recupera el carrito guardado en sessionStorage (texto JSON) 
    // y lo convierte en array; si no hay nada, empieza con un array vacío
    let carrito=JSON.parse(sessionStorage.getItem("carrito")) || [];

    // Mete el objeto en el array carrito
    carrito.push(item);

    // Guarda el carrito en sessionStorage como texto JSON
    sessionStorage.setItem("carrito", JSON.stringify(carrito));

    showCarrito();
}

export const showCarrito=()=>{
    // Como antes, recupera el carrito guardado en sessionStorage, texto JSON
    // y lo convierte en array y si no hay nada empieza con uno nuevo.
    const carrito=JSON.parse(sessionStorage.getItem("carrito")) || [];

    // Cogemos el id del div que hemos creado en el index
    const divCarrito=document.getElementById("seccionCarrito");
    divCarrito="";

    const h2=document.createElement("h2");
    h2.textContent=`Carrito (${carrito.length})`;
    divCarrito.appendChild(h2);

    if(carrito.length===0){
        divCarrito.innerHTML+="<p>El carrito está vacío</p>";
        return;
    }

    let total=0;

    carrito.forEach((item) => {
        const div = document.createElement("div");
        div.classList.add("item-carrito");

        const imagen = document.createElement("img");
        imagen.src=item.image;
        imagen.alt=item.title;

        const p = document.createElement("p");
        p.textContent=`${item.title} - ${item.price} €`;

        div.appendChild(imagen);
        div.appendChild(p);

        divCarrito.appendChild(div);

        total+=item.price;
    });

    const importe = document.createElement("h3");
    importe.textContent=`Total: ${total.toFixed(2)} €`;
    importe.classList.add("total-carrito");

    divCarrito.appendChild(importe);
}
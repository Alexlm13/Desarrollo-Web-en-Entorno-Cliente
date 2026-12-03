const getCarrito = () => JSON.parse(sessionStorage.getItem("carrito")) || [];
const guardarCarrito = (carrito) => sessionStorage.setItem("carrito", JSON.stringify(carrito));

export const carritoAdd=(item)=>{
    // Recupera el carrito guardado en sessionStorage (texto JSON) 
    // y lo convierte en array; si no hay nada, empieza con un array vacío
    let carrito=getCarrito();
    const existe=carrito.find(p=>p.id===item.id);

    // Mete el objeto en el array carrito
    if (existe) {
        existe.cantidad++;
    }else{
        carrito.push({ ...item, cantidad: 1});
    }

    // Guarda el carrito en sessionStorage como texto JSON
    guardarCarrito(carrito);
    showCarrito();
}

export const carritoRestar = (id) => {
    let carrito = getCarrito();
    const producto = carrito.find(p => p.id === id);
    if (!producto) return;

    producto.cantidad--;
    if (producto.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id); // a cero: se elimina
    }

    guardarCarrito(carrito);
    showCarrito();
}

export const carritoEliminar = (id) => {
    const carrito = getCarrito().filter(p => p.id !== id);
    guardarCarrito(carrito);
    showCarrito();
}

export const showCarrito=()=>{
    // Como antes, recupera el carrito guardado en sessionStorage, texto JSON
    // y lo convierte en array y si no hay nada empieza con uno nuevo.
    const carrito=getCarrito();

    // Cogemos el id del div que hemos creado en el index
    const divCarrito=document.getElementById("seccionCarrito");
    divCarrito.innerHTML="";

    const h2=document.createElement("h2");
    divCarrito.appendChild(h2);

    if(carrito.length===0){
        h2.textContent="Carrito (0)";
        const vacio = document.createElement("p");
        vacio.textContent = "El carrito está vacío";
        divCarrito.appendChild(vacio);
        return;
    }

    let total=0;
    let totalUnidades = 0;

    carrito.forEach((item) => {
        const div = document.createElement("div");
        div.classList.add("item-carrito");

        const imagen = document.createElement("img");
        imagen.src=item.image;
        imagen.alt=item.title;

        // PRODUCTO Y PRECIO
        const p = document.createElement("p");
        p.textContent=`${item.title} - ${(item.price*item.cantidad).toFixed(2)} €`;

        // CAJA DE CONTROLES
        const controles = document.createElement("div");
        controles.classList.add("controles");

        // BOTON DE RESTAR PRODUCTO
        const btnMenos = document.createElement("button");
        btnMenos.textContent = "-";
        btnMenos.addEventListener("click", () => carritoRestar(item.id));

        // CANTIDAD DEL PRODUCTO
        const cantidad = document.createElement("span");
        cantidad.textContent = item.cantidad;

        // BOTON DE SUMAR PRODUCTO
        const btnMas = document.createElement("button");
        btnMas.textContent = "+";
        btnMas.addEventListener("click", () => carritoAdd(item));

        // BOTON DE ELIMINAR PRODUCTO
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btnEliminar");
        btnEliminar.addEventListener("click", () => carritoEliminar(item.id));

        controles.append(btnMenos, cantidad, btnMas, btnEliminar);

        div.append(imagen, p, controles);

        divCarrito.appendChild(div);

        total+=item.price*item.cantidad;
        totalUnidades+=item.cantidad;
    });

    const importe = document.createElement("h3");
    importe.textContent=`Total: ${total.toFixed(2)} €`;
    importe.classList.add("total-carrito");

    divCarrito.appendChild(importe);
}
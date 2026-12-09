document.addEventListener("DOMContentLoaded", () => {

    let productos = [];

    let formulario = document.getElementById("formulario");
    let input = document.getElementById("producto");
    let lista = document.getElementById("lista");
    let limpiar = document.getElementById("limpiar");
    let botonEnviar = document.getElementById("enviar");

    let editando = false;
    let posicionEditar = null;

    // Mostrar los productos
    const mostrarProductos = () => {

        lista.innerHTML = "";

        productos.forEach((producto, posicion) => {

            let div = document.createElement("div");

            div.classList.add("producto");

            let nombre = document.createElement("span");

            nombre.textContent = producto;

            let botones = document.createElement("div");

            let editar = document.createElement("button");

            editar.textContent = "Editar";
            editar.classList.add("editar");

            editar.addEventListener("click", () => {
                editarProducto(posicion);
            });

            let eliminar = document.createElement("button");

            eliminar.textContent = "Eliminar";
            eliminar.classList.add("eliminar");

            eliminar.addEventListener("click", () => {
                eliminarProducto(posicion);
            });

            botones.appendChild(editar);
            botones.appendChild(eliminar);

            div.appendChild(nombre);
            div.appendChild(botones);

            lista.appendChild(div);

        });

    };

    // Añadir o editar un producto
    const guardarProducto = (evento) => {

        evento.preventDefault();

        let nombre = input.value.trim();

        if (nombre === "") {
            return;
        }

        if (editando) {

            productos[posicionEditar] = nombre;

            editando = false;
            posicionEditar = null;

            botonEnviar.textContent = "Submit";

        } else {

            productos.push(nombre);

        }

        input.value = "";

        mostrarProductos();

    };

    // Editar un producto
    const editarProducto = (posicion) => {

        input.value = productos[posicion];

        editando = true;

        posicionEditar = posicion;

        botonEnviar.textContent = "Editar";

        input.focus();

    };

    // Eliminar un producto
    const eliminarProducto = (posicion) => {

        productos.splice(posicion, 1);

        if (editando && posicionEditar === posicion) {

            editando = false;
            posicionEditar = null;

            input.value = "";

            botonEnviar.textContent = "Submit";

        } else if (editando && posicion < posicionEditar) {

            posicionEditar--;

        }

        mostrarProductos();

    };

    // Eliminar todos los productos
    const limpiarProductos = () => {

        productos = [];

        editando = false;
        posicionEditar = null;

        input.value = "";

        botonEnviar.textContent = "Submit";

        mostrarProductos();

    };

    // Eventos
    formulario.addEventListener("submit", guardarProducto);

    limpiar.addEventListener("click", limpiarProductos);

});
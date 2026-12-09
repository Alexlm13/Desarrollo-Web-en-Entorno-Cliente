document.addEventListener("DOMContentLoaded", () => {
    let boton = document.getElementById("adjuntar");
    let contenedor = document.getElementById("ficheros");

    boton.addEventListener("click", () => {
        // Creamos un nuevo input de tipo fichero
        let input = document.createElement("input");
        input.type = "file";
        input.name = "fichero[]";

        // Un salto de línea para que cada input quede en su línea
        let salto = document.createElement("br");

        contenedor.appendChild(input);
        contenedor.appendChild(salto);
    });
});
document.addEventListener("DOMContentLoaded", () => {

    let contador = 0;

    let divContador = document.getElementById("contador");
    let boton = document.getElementById("incrementar");

    boton.addEventListener("click", () => {

        contador++;

        divContador.textContent = contador;

    });

});
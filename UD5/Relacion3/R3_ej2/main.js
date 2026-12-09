document.addEventListener("DOMContentLoaded", () => {

    let numeros = [];

    // Introducimos los números del 1 al 15
    for (let i = 1; i <= 15; i++) {
        numeros.push(i);
    }

    // Añadimos el hueco
    numeros.push(0);

    // Desordenamos el array
    numeros.sort(() => Math.random() - 0.5);

    let tablero = document.getElementById("tablero");
    let mensaje = document.getElementById("mensaje");

    // Creamos las casillas
    const crearTablero = () => {

        tablero.innerHTML = "";

        for (let i = 0; i < numeros.length; i++) {

            let casilla = document.createElement("button");

            casilla.classList.add("casilla");

            if (numeros[i] === 0) {
                casilla.classList.add("vacia");
            } else {
                casilla.textContent = numeros[i];
            }

            casilla.addEventListener("click", () => {
                moverCasilla(i);
            });

            tablero.appendChild(casilla);
        }
    };

    // Movemos una casilla
    const moverCasilla = (posicion) => {

        let hueco = numeros.indexOf(0);

        let mismaFila = Math.floor(posicion / 4) === Math.floor(hueco / 4);

        let mismaColumna = posicion % 4 === hueco % 4;

        let adyacente =
            (mismaFila && Math.abs(posicion - hueco) === 1) ||
            (mismaColumna && Math.abs(posicion - hueco) === 4);

        if (adyacente) {

            numeros[hueco] = numeros[posicion];
            numeros[posicion] = 0;

            crearTablero();

            comprobarVictoria();
        }
    };

    // Comprobamos si el puzzle está resuelto
    const comprobarVictoria = () => {

        let resuelto = true;

        for (let i = 0; i < numeros.length - 1; i++) {

            if (numeros[i] !== i + 1) {
                resuelto = false;
            }
        }

        if (resuelto && numeros[15] === 0) {
            mensaje.textContent = "¡Enhorabuena! Has resuelto el puzzle.";
        }
    };

    crearTablero();

});
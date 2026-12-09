document.addEventListener("DOMContentLoaded", () => {

    let numeros = [];

    for (let i = 1; i <= 15; i++) {
        numeros.push(i);
    }

    numeros.push(0);

    let tablero = document.getElementById("tablero");
    let mensaje = document.getElementById("mensaje");
    let reiniciar = document.getElementById("reiniciar");

    // Obtener las posiciones adyacentes al hueco
    const obtenerAdyacentes = (posicion) => {

        let adyacentes = [];

        if (posicion >= 4) {
            adyacentes.push(posicion - 4);
        }

        if (posicion < 12) {
            adyacentes.push(posicion + 4);
        }

        if (posicion % 4 !== 0) {
            adyacentes.push(posicion - 1);
        }

        if (posicion % 4 !== 3) {
            adyacentes.push(posicion + 1);
        }

        return adyacentes;
    };

    // Mezclar las piezas realizando movimientos válidos
    const mezclar = () => {

        numeros = [];

        for (let i = 1; i <= 15; i++) {
            numeros.push(i);
        }

        numeros.push(0);

        for (let i = 0; i < 200; i++) {

            let hueco = numeros.indexOf(0);

            let adyacentes = obtenerAdyacentes(hueco);

            let posicion = adyacentes[Math.floor(Math.random() * adyacentes.length)];

            numeros[hueco] = numeros[posicion];
            numeros[posicion] = 0;
        }

        mensaje.textContent = "";

        crearTablero();
    };

    // Crear el tablero
    const crearTablero = () => {

        tablero.innerHTML = "";

        for (let i = 0; i < numeros.length; i++) {

            let casilla = document.createElement("button");

            casilla.classList.add("casilla");

            if (numeros[i] === 0) {

                casilla.classList.add("vacia");

            } else {

                let fila = Math.floor((numeros[i] - 1) / 4);
                let columna = (numeros[i] - 1) % 4;

                casilla.style.backgroundPosition =
                    `${-columna * 100}px ${-fila * 100}px`;
            }

            casilla.addEventListener("click", () => {
                moverCasilla(i);
            });

            tablero.appendChild(casilla);
        }
    };

    // Mover una pieza
    const moverCasilla = (posicion) => {

        let hueco = numeros.indexOf(0);

        let adyacentes = obtenerAdyacentes(hueco);

        if (adyacentes.includes(posicion)) {

            numeros[hueco] = numeros[posicion];
            numeros[posicion] = 0;

            crearTablero();

            comprobarVictoria();
        }
    };

    // Comprobar si el puzzle está resuelto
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

    reiniciar.addEventListener("click", () => {
        mezclar();
    });

    mezclar();

});
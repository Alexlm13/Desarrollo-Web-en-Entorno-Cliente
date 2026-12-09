document.addEventListener("DOMContentLoaded", () => {

    // Parejas de cartas
    let simbolos = ["Manzana", "Plátano", "Uva", "Cereza", "Sandía"];

    let cartas = [];

    let primeraCarta = null;
    let segundaCarta = null;

    let bloqueado = false;

    let parejasEncontradas = 0;

    let segundos = 0;
    let intervalo = null;

    let tablero = document.getElementById("tablero");
    let tiempo = document.getElementById("tiempo");
    let mensaje = document.getElementById("mensaje");

    // Crear las cartas
    const crearCartas = () => {

        cartas = [...simbolos, ...simbolos];

        cartas.sort(() => Math.random() - 0.5);

        tablero.innerHTML = "";

        cartas.forEach((simbolo, posicion) => {

            let carta = document.createElement("button");

            carta.classList.add("carta");

            carta.textContent = "?";

            carta.addEventListener("click", () => {
                voltearCarta(carta, simbolo);
            });

            tablero.appendChild(carta);

        });

    };

    // Iniciar el cronómetro
    const iniciarTiempo = () => {

        if (intervalo === null) {

            intervalo = setInterval(() => {

                segundos++;

                let minutos = Math.floor(segundos / 60);

                let seg = segundos % 60;

                tiempo.textContent =
                    `${String(minutos).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;

            }, 1000);

        }

    };

    // Voltear una carta
    const voltearCarta = (carta, simbolo) => {

        if (bloqueado || carta.classList.contains("acertada") || carta === primeraCarta) {
            return;
        }

        iniciarTiempo();

        carta.textContent = simbolo;

        if (primeraCarta === null) {

            primeraCarta = carta;

        } else {

            segundaCarta = carta;

            comprobarPareja();

        }

    };

    // Comprobar si las cartas son iguales
    const comprobarPareja = () => {

        if (primeraCarta.textContent === segundaCarta.textContent) {

            primeraCarta.classList.add("acertada");

            segundaCarta.classList.add("acertada");

            parejasEncontradas++;

            primeraCarta = null;

            segundaCarta = null;

            comprobarVictoria();

        } else {

            bloqueado = true;

            setTimeout(() => {

                primeraCarta.textContent = "?";

                segundaCarta.textContent = "?";

                primeraCarta = null;

                segundaCarta = null;

                bloqueado = false;

            }, 1000);

        }

    };

    // Comprobar si se han encontrado todas las parejas
    const comprobarVictoria = () => {

        if (parejasEncontradas === simbolos.length) {

            clearInterval(intervalo);

            intervalo = null;

            mensaje.textContent = "¡Enhorabuena! Has encontrado todas las parejas.";

        }

    };

    // Reiniciar el juego
    const reiniciarJuego = () => {

        clearInterval(intervalo);

        intervalo = null;

        segundos = 0;

        parejasEncontradas = 0;

        primeraCarta = null;

        segundaCarta = null;

        bloqueado = false;

        tiempo.textContent = "00:00";

        mensaje.textContent = "";

        crearCartas();

    };

    // Evento del botón reiniciar
    document.getElementById("reiniciar").addEventListener("click", reiniciarJuego);

    // Iniciar juego
    reiniciarJuego();

});
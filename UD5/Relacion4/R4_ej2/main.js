document.addEventListener("DOMContentLoaded", () => {

    // Ciudades disponibles
    let ciudades = [
        "MADRID",
        "BARCELONA",
        "SEVILLA",
        "VALENCIA",
        "GRANADA",
        "PARIS",
        "LONDRES",
        "ROMA",
        "BERLIN",
        "LISBOA"
    ];

    let pistas = [
        "Capital de España",
        "Ciudad española conocida por la Sagrada Familia",
        "Ciudad española famosa por la Giralda",
        "Ciudad española famosa por las Fallas",
        "Ciudad española donde se encuentra la Alhambra",
        "Capital de Francia",
        "Capital de Inglaterra",
        "Capital de Italia",
        "Capital de Alemania",
        "Capital de Portugal"
    ];

    let palabra = "";
    let vidas = 10;
    let letrasUsadas = [];

    let letras = document.getElementById("letras");
    let palabraHTML = document.getElementById("palabra");
    let vidasHTML = document.getElementById("vidas");
    let mensaje = document.getElementById("mensaje");
    let ayuda = document.getElementById("ayuda");

    // Elegimos una ciudad aleatoria
    const elegirPalabra = () => {

        let posicion = Math.floor(Math.random() * ciudades.length);

        palabra = ciudades[posicion];

    };

    // Creamos los botones del abecedario
    const crearLetras = () => {

        letras.innerHTML = "";

        for (let i = 65; i <= 90; i++) {

            let boton = document.createElement("button");

            let letra = String.fromCharCode(i);

            boton.textContent = letra;

            boton.addEventListener("click", () => {
                comprobarLetra(letra, boton);
            });

            letras.appendChild(boton);
        }
    };

    // Mostramos los guiones y las letras descubiertas
    const mostrarPalabra = () => {

        palabraHTML.textContent = "";

        for (let i = 0; i < palabra.length; i++) {

            if (letrasUsadas.includes(palabra[i])) {
                palabraHTML.textContent += palabra[i];
            } else {
                palabraHTML.textContent += "_";
            }

        }
    };

    // Comprobamos la letra seleccionada
    const comprobarLetra = (letra, boton) => {

        boton.disabled = true;

        letrasUsadas.push(letra);

        if (palabra.includes(letra)) {

            mostrarPalabra();

        } else {

            vidas--;

            vidasHTML.textContent = "Te quedan " + vidas + " vidas";

        }

        comprobarResultado();
    };

    // Comprobamos si hemos ganado o perdido
    const comprobarResultado = () => {

        let ganada = true;

        for (let i = 0; i < palabra.length; i++) {

            if (!letrasUsadas.includes(palabra[i])) {
                ganada = false;
            }

        }

        if (ganada) {

            mensaje.textContent = "¡Has ganado!";

            finalizarJuego();

        } else if (vidas === 0) {

            mensaje.textContent = "¡Has perdido! La palabra era " + palabra;

            finalizarJuego();

        }
    };

    // Desactivamos los botones al terminar
    const finalizarJuego = () => {

        let botones = letras.querySelectorAll("button");

        botones.forEach((boton) => {
            boton.disabled = true;
        });

    };

    // Mostramos una pista
    const mostrarPista = () => {

        let posicion = ciudades.indexOf(palabra);

        ayuda.textContent = pistas[posicion];

    };

    // Reiniciamos la partida
    const reiniciarJuego = () => {

        vidas = 10;

        letrasUsadas = [];

        mensaje.textContent = "";

        ayuda.textContent = "";

        vidasHTML.textContent = "Te quedan 10 vidas";

        elegirPalabra();

        crearLetras();

        mostrarPalabra();

    };

    // Eventos de los botones
    document.getElementById("pista").addEventListener("click", mostrarPista);

    document.getElementById("reiniciar").addEventListener("click", reiniciarJuego);

    // Iniciamos el juego
    reiniciarJuego();

});
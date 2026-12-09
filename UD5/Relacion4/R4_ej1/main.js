document.addEventListener("DOMContentLoaded", () => {

    let segundos = 0;
    let intervalo = null;

    let tiempo = document.getElementById("tiempo");

    let start = document.getElementById("start");
    let stop = document.getElementById("stop");
    let reset = document.getElementById("reset");

    // Actualizar el cronómetro
    const actualizarTiempo = () => {

        segundos++;

        let minutos = Math.floor(segundos / 60);
        let seg = segundos % 60;

        let minutosTexto = String(minutos).padStart(2, "0");
        let segundosTexto = String(seg).padStart(2, "0");

        tiempo.textContent = `${minutosTexto}:${segundosTexto}`;
    };

    // Iniciar cronómetro
    start.addEventListener("click", () => {

        if (intervalo === null) {
            intervalo = setInterval(actualizarTiempo, 1000);
        }

    });

    // Detener cronómetro
    stop.addEventListener("click", () => {

        clearInterval(intervalo);
        intervalo = null;

    });

    // Reiniciar cronómetro
    reset.addEventListener("click", () => {

        clearInterval(intervalo);

        intervalo = null;
        segundos = 0;

        tiempo.textContent = "00:00";

    });

});
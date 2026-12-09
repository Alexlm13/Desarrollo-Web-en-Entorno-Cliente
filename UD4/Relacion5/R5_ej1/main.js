document.addEventListener("DOMContentLoaded", () => {
    let formulario = document.getElementById("form");
    let saludo = document.getElementById("cookie");
    let cerrar = document.getElementById("cerrar");

    // Al cargar la página: si ya hay cookie, saludamos directamente
    if (document.cookie !== "") {
        let nombreCookie = document.cookie.split("=");
        saludo.innerHTML = `Hola ${decodeURIComponent(nombreCookie[1])}`;
        formulario.style.display = "none";
        cerrar.style.display = "inline";
    }

    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        let nombre = document.getElementById("nombre").value;
        let fecha = new Date();
        let futuro = fecha.getMinutes() + 5;
        fecha.setMinutes(futuro);

        // encodeURIComponent para que acepte ñ, espacios, acentos...
        document.cookie = `nombre=${encodeURIComponent(nombre)}; expires=${fecha.toUTCString()}`;

        saludo.innerHTML = `Hola ${nombre}`;
        formulario.style.display = "none";
        cerrar.style.display = "inline";
    });

    // Cerrar sesión: ponemos la fecha de expiración en el pasado
    cerrar.addEventListener("click", (event) => {
        event.preventDefault();
        document.cookie = "nombre=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        location.reload();
    });
});
const leerCookie=(nombre)=> {
    let cookies = document.cookie.split("; ");
    for (let c of cookies) {
        let partes = c.split("=");
        if (partes[0] === nombre) {
            return decodeURIComponent(partes[1]);
        }
    }
    return null;
}

const aplicarConfig=(fondo, colorP, tamano)=>{
    document.body.style.backgroundColor = fondo;
    let parrafo = document.getElementById("parrafo");
    parrafo.style.color = colorP;
    parrafo.style.fontSize = tamano + "px";
}

const mostrarSesion=(nombre)=>{
    document.getElementById("cookie").innerHTML = `Hola ${nombre}`;
    document.getElementById("form").style.display = "none";
    document.getElementById("config").style.display = "block";
    document.getElementById("cerrar").style.display = "inline";
}

document.addEventListener("DOMContentLoaded", () => {
    let formulario = document.getElementById("form");
    let config = document.getElementById("config");
    let cerrar = document.getElementById("cerrar");

    let nombreGuardado = leerCookie("nombre");
    if (nombreGuardado !== null) {
        mostrarSesion(nombreGuardado);
    }

    let configGuardada = leerCookie("config");
    if (configGuardada !== null) {
        let datos = configGuardada.split("|");
        aplicarConfig(datos[0], datos[1], datos[2]);
        document.getElementById("fondo").value = datos[0];
        document.getElementById("colorP").value = datos[1];
        document.getElementById("tamano").value = datos[2];
    }

    // Cookie 1: nombre (5 minutos)
    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        let nombre = document.getElementById("nombre").value;
        let fecha = new Date();
        fecha.setMinutes(fecha.getMinutes() + 5);

        document.cookie = `nombre=${encodeURIComponent(nombre)}; expires=${fecha.toUTCString()}`;
        mostrarSesion(nombre);
    });

    // Cookie 2: configuración SIN expires -> se borra al cerrar el navegador
    config.addEventListener("submit", (event) => {
        event.preventDefault();

        let fondo = document.getElementById("fondo").value;
        let colorP = document.getElementById("colorP").value;
        let tamano = document.getElementById("tamano").value;

        document.cookie = `config=${encodeURIComponent(fondo + "|" + colorP + "|" + tamano)}`;
        aplicarConfig(fondo, colorP, tamano);
    });

    cerrar.addEventListener("click", (event) => {
        event.preventDefault();
        document.cookie = "nombre=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        document.cookie = "config=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        location.reload();
    });
});
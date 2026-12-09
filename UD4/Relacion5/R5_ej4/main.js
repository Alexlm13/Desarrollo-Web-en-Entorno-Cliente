// Crea la cookie con un par identificador=valor
function CrearCookie(identificador, valor, fechaExpiracion) {
    document.cookie = `${identificador}=${encodeURIComponent(valor)}; expires=${fechaExpiracion.toUTCString()}`;
}

// Devuelve el valor de la cookie o null si no existe
function LeerCookie(identificador) {
    let cookies = document.cookie.split("; ");
    for (let c of cookies) {
        let partes = c.split("=");
        if (partes[0] === identificador) {
            return decodeURIComponent(partes[1]);
        }
    }
    return null;
}

// Borra la cookie poniendo la fecha de expiración en el pasado
function BorrarCookie(identificador) {
    document.cookie = `${identificador}=; expires=Thu, 01 Jan 1970 00:00:00 UTC`;
}

document.addEventListener("DOMContentLoaded", () => {
    let resultado = document.getElementById("resultado");

    document.getElementById("crear").addEventListener("click", () => {
        let identificador = document.getElementById("identificador").value;
        let valor = document.getElementById("valor").value;
        let minutos = parseInt(document.getElementById("minutos").value);

        let fecha = new Date();
        fecha.setMinutes(fecha.getMinutes() + minutos);

        CrearCookie(identificador, valor, fecha);
        resultado.innerHTML = `Cookie ${identificador} creada`;
    });

    document.getElementById("leer").addEventListener("click", () => {
        let identificador = document.getElementById("identificador").value;
        let valor = LeerCookie(identificador);

        if (valor === null) {
            resultado.innerHTML = `La cookie ${identificador} no existe`;
        } else {
            resultado.innerHTML = `${identificador} = ${valor}`;
        }
    });

    document.getElementById("borrar").addEventListener("click", () => {
        let identificador = document.getElementById("identificador").value;
        BorrarCookie(identificador);
        resultado.innerHTML = `Cookie ${identificador} borrada`;
    });
});
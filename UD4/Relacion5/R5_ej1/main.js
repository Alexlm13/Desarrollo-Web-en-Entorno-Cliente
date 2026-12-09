document.addEventListener("DOMContentLoaded",()=>{
    let formulario=document.getElementById("form");
    
    formulario.addEventListener("submit", (event)=>{
        event.preventDefault();

        let nombre=document.getElementById("nombre").value;
        let fecha = new Date();
        let futuro = fecha.getMinutes() + 5;
        fecha.setMinutes(futuro);

        if (document.cookie === "") {

            document.cookie = `nombre=${nombre}; expires=${fecha.toUTCString()}`;

            document.getElementById("cookie").innerHTML = `Hola ${nombre}`;

        } else {

            let nombreCookie = document.cookie.split("=");

            document.getElementById("cookie").innerHTML = `Hola ${nombreCookie[1]}`;

        }
    })
})

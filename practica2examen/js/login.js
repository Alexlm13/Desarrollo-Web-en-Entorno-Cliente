import { arrObjUsuarios } from "../datos/BDExamen.js";

const valida=(user, pass)=>{
    let respuesta=null;

    arrObjUsuarios.forEach((usuario) => {
        if (usuario.username===user && usuario.password===pass) {
            respuesta={
                id: usuario.id,
                email: usuario.email,
                username: usuario.username
            }
        }
    });

    return respuesta;
}

const login=()=>{
    const user=document.getElementById("usuario").value;
    const pass=document.getElementById("pass").value;

    const usuarioCorrecto=valida(user, pass);

    if (usuarioCorrecto===null) {
        return document.getElementById("mensaje").textContent="Usuario o contraseña incorrecto";
    }else{
        sessionStorage.setItem("usuario", JSON.stringify(usuarioCorrecto))
        window.location.href="datosExamen.html";
    }
}

const main=()=>{
    document.getElementById("btn").addEventListener("click",login)
}

document.addEventListener("DOMContentLoaded", main)
import { getData } from "../data/APIdatos.js";

let usuarios=[];

const login=()=>{
    const user=document.getElementById("usuario").value;
    const pass=document.getElementById("pass").value;

    const userCorrecto=valida(user, pass);

    if (userCorrecto!==null) {
        sessionStorage.setItem("usuario", JSON.stringify(userCorrecto));
        window.location.href="datosExamen.html";
    }else{
        mensajeError();
    }
}

const showData=(datos)=>{
    usuarios=datos;
}

const mensajeError=(error)=>{
    error="Problemas con la API"
    console.error(error)
}

getData("https://fakestoreapi.com/users", showData, mensajeError)

const valida=(user,pass)=>{
    let resultado=null;

    usuarios.forEach((usuario)=>{
        if (usuario.username===user && usuario.password===pass) {
        resultado = {
            id:usuario.id,
            email:usuario.email,
            username:usuario.username
        }
    }
    })
    return resultado;
}



const main=()=>{
    document.getElementById("btn").addEventListener("click", login)
}

document.addEventListener("DOMContentLoaded", main)
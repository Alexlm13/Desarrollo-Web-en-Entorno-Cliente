function validarCorreo(valor){
    return valor.includes("@") && valor.includes(".");
}

function validarNumero(valor){
    for (const c of valor) {
        if(c>="0" && c<="9"){
            return true;
        }
    }

    return false;
}

function validarLongitud(valor){
    return valor.length>=8;
}

function validarMayuscula(cadena){
    for (const c of cadena) {
        if (c !== c.toLowerCase() && c === c.toUpperCase()) {
            return true
        }       
    }

    return false;
}



const verificacion=()=>{
    const nombre=document.getElementById("nombre");
    const apellidos=document.getElementById("apellidos");
    const telefono=document.getElementById("telefono");
    const email=document.getElementById("email");
    const pass=document.getElementById("pass");
    const pass2=document.getElementById("confPass");

    const confirmacion=pass2.value!==" " && pass2.value === pass.value;

    let ok=true;

    if (!validarMayuscula(nombre.value)) {
        nombre.value="";
        nombre.placeholder="Debe contener una mayúscula";
        nombre.classList.add("error");
        ok=false;
    }else{
        nombre.classList.remove("error");
        nombre.placeholder="";
    }

    if (!validarMayuscula(apellidos.value)){
        apellidos.value="";
        apellidos.placeholder="Debe contener una mayúsucla";
        apellidos.classList.add("error");
        ok=false;
    }else{
        apellidos.classList.remove("error");
        apellidos.placeholder="";
    }

    if(!validarNumero(telefono.value)){
        telefono.value="";
        telefono.placeholder="Debe contener solamente números";
        telefono.classList.add("error");
        ok=false;
    }else{
        telefono.classList.remove("error");
        telefono.placeholder="";
    }

    if(!validarCorreo(email.value)){
        email.value="";
        email.placeholder="Debe incluir una @ y un .";
        email.classList.add("error");
        ok=false;
    }else{
        email.classList.remove("error");
        email.placeholder="";
    }

    if(!validarLongitud(pass.value)){
        pass.value="";
        pass.placeholder="Al menos 8 carácteres";
        pass.classList.add("error");
        ok=false;
    }else{
        pass.classList.remove("error");
        pass.placeholder="";
    }

    if(!confirmacion){
        pass2.value="";
        pass2.placeholder="La contraseña no coincide";
        pass2.classList.add("error");
        ok=false;
    }else{
        pass2.classList.remove("error");
        pass2.placeholder="";
    }

    return ok;
}



document.getElementById("formulario").addEventListener("submit",(event)=>{
    event.preventDefault();
    if (verificacion()) {
        alert("Formulario enviado");
    }
});
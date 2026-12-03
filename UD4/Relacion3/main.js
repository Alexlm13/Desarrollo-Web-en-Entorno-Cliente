const juegoColor=()=>{
    const nombre=document.getElementById("rgb");
    const contenedor=document.getElementById("juego");
    const colores=["#FFFFFF", "#E63946", "#F4A261", "#2A9D8F", "#264653", "#8E7DBE"];

    colores.forEach(color=>{
        const contenido=document.createElement('div');
        contenido.style.backgroundColor=color;
        contenido.addEventListener("click",()=>{
            nombre.textContent=color;
        })
        contenedor.appendChild(contenido);
    })
}

document.addEventListener("DOMContentLoaded", juegoColor);
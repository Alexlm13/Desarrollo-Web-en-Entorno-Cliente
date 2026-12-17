export const pintarRecetas=(recetas, funcionEditar, funcionEliminar)=>{
    const contenedor=document.getElementById("contenedor");
    contenedor.innerHTML="";

    recetas.forEach((receta) => {
        //TARJETA
        const tarjeta=document.createElement("div");
        tarjeta.className='tarjeta'

        const titulo=document.createElement("h3");
        titulo.textContent=receta.nombre;

        const categoria=document.createElement("p");
        categoria.innerHTML=`<strong>Categoría: </strong> ${receta.categoria}`;

        const cocina=document.createElement("p");
        cocina.innerHTML=`<strong>Cocina: </strong>${receta.cocina}`;

        const dificultad=document.createElement("p");
        dificultad.innerHTML=`<strong>Dificultad: </strong>${receta.dificultad}`;

        const tiempo=document.createElement("p");
        tiempo.innerHTML=`<strong>Tiempo total: </strong>${receta.tiempoTotal} min`;

        const raciones=document.createElement("p");
        raciones.innerHTML=`<strong>Raciones: </strong>${receta.raciones}`;
        
        //BOTONES
        const botonEditar=document.createElement("button");
        botonEditar.textContent="Editar";
        botonEditar.onclick=()=>{funcionEditar(receta.id)};

        const botonEliminar=document.createElement("button");
        botonEliminar.textContent="Eliminar";
        botonEliminar.onclick=()=>{funcionEliminar(receta.id)};
        
        tarjeta.append(titulo, categoria, cocina, dificultad, tiempo, raciones, botonEditar, botonEliminar);

        contenedor.appendChild(tarjeta);
    });
}

export const rellenarFormulario=(receta)=>{
    document.getElementById("id").value=receta.id;
    document.getElementById("nombre").value=receta.nombre;
    document.getElementById("categoria").value=receta.categoria;
    document.getElementById("cocina").value=receta.cocina;
    document.getElementById("dificultad").value=receta.dificultad;
    document.getElementById("tiempoPreparacion").value=receta.tiempoPreparacion;
    document.getElementById("tiempoCoccion").value=receta.tiempoCoccion;
    document.getElementById("raciones").value=receta.raciones;

    document.getElementById("tituloFormulario").textContent = `Editando: ${receta.nombre}`;
    document.getElementById("btnGuardar").textContent = "Guardar cambios";
};

export const leerFormulario=()=>{
    const preparacion=Number(document.getElementById("tiempoPreparacion").value);
    const coccion=Number(document.getElementById("tiempoCoccion").value);

    return{
        nombre:document.getElementById("nombre").value,
        categoria:document.getElementById("categoria").value,
        cocina:document.getElementById("cocina").value,
        dificultad:document.getElementById("dificultad").value,
        tiempoPreparacion:preparacion,
        tiempoCoccion:coccion,
        tiempoTotal:preparacion+coccion,
        raciones:Number(document.getElementById("raciones").value),
    };
};

export const limpiarFormulario=()=>{
    document.getElementById("formReceta").reset();
    document.getElementById("id").value="";
    document.getElementById("tituloFormulario").textContent = "Nueva receta";
    document.getElementById("btnGuardar").textContent = "Guardar";
}
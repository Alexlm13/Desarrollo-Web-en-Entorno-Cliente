const URL_API="http://localhost:3000/recetas";

// READ todas las recetas
export async function obtenerRecetas(){
    const respuesta=await fetch(URL_API);
    return await respuesta.json();
}

// READ recetas por id
export async function obtenerRecetaId(id){
    const respuesta=await fetch(`${URL_API}/${id}`);
    return await respuesta.json();
}

// CREATE
export async function crearReceta(receta){
    const respuesta = await fetch(URL_API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(receta),
    });

    return await respuesta.json();
}

// UPDATE
export async function actualizarReceta(id, receta){
    const respuesta=await fetch(`${URL_API}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(receta),
    });

    return await respuesta.json();
}

// DELETE
export async function eliminarReceta(id){
    await fetch(`${URL_API}/${id}`, {
        method:"DELETE",
    })
}
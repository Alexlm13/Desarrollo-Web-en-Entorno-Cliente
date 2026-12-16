import { obtenerRecetas, obtenerRecetaId, crearReceta, actualizarReceta, eliminarReceta } from "./api.js";
import { pintarRecetas, rellenarFormulario, leerFormulario, limpiarFormulario } from "./DOM.js";

const cargarRecetas = async () => {
  const recetas = await obtenerRecetas();
  pintarRecetas(recetas, editar, eliminar);
};

const editar = async (id) => {
  const receta = await obtenerRecetaId(id);
  rellenarFormulario(receta);
};

const eliminar = async (id) => {
  if (confirm("¿Seguro que quieres eliminar esta receta?")) {
    await eliminarReceta(id);
    cargarRecetas();
  }
};

const guardar = async (evento) => {
  evento.preventDefault();

  const receta = leerFormulario();
  const id = document.getElementById("id").value;

  if (id === "") {
    await crearReceta(receta);
  } else {
    await actualizarReceta(id, receta);
  }

  limpiarFormulario();
  cargarRecetas();
};

document.getElementById("formReceta").addEventListener("submit", guardar);
document.getElementById("btnCancelar").addEventListener("click", limpiarFormulario);

cargarRecetas();
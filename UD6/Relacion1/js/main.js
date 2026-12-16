import { obtenerRecetas } from "./api.js";

const recetas = await obtenerRecetas();
console.log(recetas);
export async function getData(url, callback, errorCallback) {
    try {
        const respuesta=await fetch(url);
        const datos=await respuesta.json();
        callback(datos);
    } catch (error) {
        errorCallback(error);
    }
}
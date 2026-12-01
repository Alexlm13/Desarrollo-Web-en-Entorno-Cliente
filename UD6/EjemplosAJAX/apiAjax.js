// export function getApi(url){
//     return fetch(url).then((result)=>result.json());
// }

// export function getApiCallback(url, callback){
//     fetch(url)
//     .then((result)=>result.json())
//     .then((datos)=>callback(datos))
//     //.then((error)=>calbackError(error))
// }

export async function getApiCallback(url, callback, calbackError){
    try{
        const result = await fetch(url);
        const datos = await result.json();
        callback(datos);
    }catch(error){
        calbackError(error)
    }
}
    
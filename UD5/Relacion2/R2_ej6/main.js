document.addEventListener("DOMContentLoaded", () => {
    // Imágenes preparadas en la carpeta img/
    let imagenes = [
        "img/imagen1.jfif",
        "img/imagen2.jfif",
        "img/imagen3.jfif"
    ];

    let posicion = 0;
    let img = document.getElementById("imagen");

    document.getElementById("siguiente").addEventListener("click", () => {
        posicion++;
        if (posicion === imagenes.length) {
            posicion = 0;   // vuelve a la primera
        }
        img.src = imagenes[posicion];
    });

    document.getElementById("anterior").addEventListener("click", () => {
        posicion--;
        if (posicion < 0) {
            posicion = imagenes.length - 1;   // salta a la última
        }
        img.src = imagenes[posicion];
    });
});
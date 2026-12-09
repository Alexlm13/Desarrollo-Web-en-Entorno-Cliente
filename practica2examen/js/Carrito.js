export class Carrito{
    constructor(){
        this.articulos=[];
    }

    add(elemento){
        this.articulos.push(elemento);
    }

    dibujaCarrito(){
        const carrito=document.createElement("ul");

        this.articulos.forEach(articulo => {
            const lista=document.createElement("li");
            lista.textContent=articulo;
            carrito.appendChild(lista);
        });

        return carrito;
    }
}
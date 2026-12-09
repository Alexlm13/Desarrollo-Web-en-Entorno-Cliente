export class Carrito {
    constructor() {
        this.productos=[]
    }

    add(dato){
        this.productos.push(dato);
    }

    dibujaCarrito(){
        const lista=document.createElement("ul");

        this.productos.forEach((producto)=>{
            const linea=document.createElement("li")
            linea.textContent=producto;
            lista.appendChild(linea);
        })
        return lista;
    }
}
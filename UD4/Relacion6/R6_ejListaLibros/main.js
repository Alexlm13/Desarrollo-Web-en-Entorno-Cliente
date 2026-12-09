class Book {
    constructor(titulo, genero, autor) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = autor;
        this.leido = false;
        this.fechaLectura = null;   // vacía hasta que se lea
    }

    marcarLeido() {
        this.leido = true;
        this.fechaLectura = new Date(Date.now());
    }
}

class BookList {
    constructor() {
        this.librosLeidos = 0;
        this.librosNoLeidos = 0;
        this.siguiente = null;
        this.actual = null;
        this.ultimo = null;
        this.libros = [];
    }

    // Primer libro sin leer que no sea el actual
    buscarSiguiente() {
        for (let libro of this.libros) {
            if (!libro.leido && libro !== this.actual) {
                return libro;
            }
        }
        return null;
    }

    contar() {
        this.librosLeidos = 0;
        this.librosNoLeidos = 0;
        for (let libro of this.libros) {
            if (libro.leido) {
                this.librosLeidos++;
            } else {
                this.librosNoLeidos++;
            }
        }
    }

    add(libro) {
        this.libros.push(libro);

        // Si no hay libro actual, este pasa a ser el actual
        if (this.actual === null) {
            this.actual = libro;
        }
        this.siguiente = this.buscarSiguiente();
        this.contar();
    }

    finishCurrentBook() {
        if (this.actual === null) {
            return;
        }
        this.actual.marcarLeido();
        this.ultimo = this.actual;
        this.actual = this.siguiente;
        this.siguiente = this.buscarSiguiente();
        this.contar();
    }
}

// ---------- Interfaz ----------
document.addEventListener("DOMContentLoaded", () => {
    let lista = new BookList();

    let formulario = document.getElementById("form");
    let ul = document.getElementById("lista");

    function formatearFecha(fecha) {
        return fecha.toLocaleDateString("en-US", {
            weekday: "long", year: "numeric", month: "long", day: "numeric"
        });
    }

    function nombreLibro(libro) {
        return libro === null ? "ninguno" : libro.titulo;
    }

    function pintar() {
        ul.innerHTML = "";

        for (let libro of lista.libros) {
            let li = document.createElement("li");
            if (libro === lista.actual) {
                li.className = "actual";
            }

            let estado = libro.leido
                ? `Read on ${formatearFecha(libro.fechaLectura)}`
                : "Not Read";

            li.innerHTML = `
                <div>
                    ${libro.titulo}<br>
                    <small>${libro.autor} - ${libro.genero}</small>
                </div>
                <span class="estado">${estado}</span>`;
            ul.appendChild(li);
        }

        document.getElementById("actual").innerHTML = `<b>Leyendo ahora:</b> ${nombreLibro(lista.actual)}`;
        document.getElementById("siguiente").innerHTML = `<b>Siguiente:</b> ${nombreLibro(lista.siguiente)}`;
        document.getElementById("ultimo").innerHTML = `<b>Último leído:</b> ${nombreLibro(lista.ultimo)}`;
        document.getElementById("contador").innerHTML =
            `Books Read: ${lista.librosLeidos} of ${lista.libros.length}`;
    }

    formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        let titulo = document.getElementById("titulo").value;
        let autor = document.getElementById("autor").value;
        let genero = document.getElementById("genero").value;

        lista.add(new Book(titulo, genero, autor));
        formulario.reset();
        pintar();
    });

    document.getElementById("terminar").addEventListener("click", () => {
        lista.finishCurrentBook();
        pintar();
    });

    pintar();
});
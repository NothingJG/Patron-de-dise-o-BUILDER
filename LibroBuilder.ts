import { Libro } from "./Libro";

export class LibroBuilder {
    private titulo: string = "";
    private autor: string = "";
    private genero: string = "";
    private cantidadDisponible: number = 0;
    private estado: string = "Disponible";
    private ratingPromedio: number = 0;

    setTitulo(titulo: string): this {
        this.titulo = titulo;
        return this;
    }

    setAutor(autor: string): this {
        this.autor = autor;
        return this;
    }

    setGenero(genero: string): this {
        this.genero = genero;
        return this;
    }

    setCantidadDisponible(cantidadDisponible: number): this {
        this.cantidadDisponible = cantidadDisponible;
        return this;
    }

    setEstado(estado: string): this {
        this.estado = estado;
        return this;
    }

    setRatingPromedio(ratingPromedio: number): this {
        this.ratingPromedio = ratingPromedio;
        return this;
    }

    build(): Libro {
        return new Libro(this.titulo,this.autor,this.genero,this.cantidadDisponible,this.estado,this.ratingPromedio);
    }
}
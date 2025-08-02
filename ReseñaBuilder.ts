import { Reseña } from "./Reseña";

export class ReseñaBuilder {
    private id: string = "";
    private rating: number = 0;
    private comentario: string = "";
    private fecha: Date = new Date();

    setId(id: string): this {
        this.id = id;
        return this;
    }

    setRating(rating: number): this {
        this.rating = rating;
        return this;
    }

    setComentario(comentario: string): this {
        this.comentario = comentario;
        return this;
    }

    setFecha(fecha: Date): this {
        this.fecha = fecha;
        return this;
    }

    build(): Reseña {
        return new Reseña(this.id, this.rating, this.comentario, this.fecha);
    }
}

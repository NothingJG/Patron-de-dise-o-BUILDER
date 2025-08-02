import { Evento } from "./Evento";

export class EventoBuilder {
    private fecha: Date = new Date();
    private tema: string = "";

    setFecha(fecha: Date): this {
        this.fecha = fecha;
        return this;
    }

    setTema(tema: string): this {
        this.tema = tema;
        return this;
    }

    build(): Evento {
        return new Evento(this.fecha, this.tema);
    }
}

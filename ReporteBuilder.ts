import { Reporte } from "./Reporte";

export class ReporteBuilder {
    private tipo: string = "";
    private fechaGeneracion: Date = new Date();

    setTipo(tipo: string): this {
        this.tipo = tipo;
        return this;
    }

    setFechaGeneracion(fecha: Date): this {
        this.fechaGeneracion = fecha;
        return this;
    }

    build(): Reporte {
        return new Reporte(this.tipo, this.fechaGeneracion);
    }
}

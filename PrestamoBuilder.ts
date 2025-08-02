import { Prestamo } from "./Prestamo";

export class PrestamoBuilder {
    private id: string = "";
    private fechaPrestamo: Date = new Date();
    private fechaDevolucion: Date = new Date();
    private renovado: boolean = false;

    setId(id: string): this {
        this.id = id;
        return this;
    }

    setFechaPrestamo(fecha: Date): this {
        this.fechaPrestamo = fecha;
        return this;
    }

    setFechaDevolucion(fecha: Date): this {
        this.fechaDevolucion = fecha;
        return this;
    }

    setRenovado(renovado: boolean): this {
        this.renovado = renovado;
        return this;
    }

    build(): Prestamo {
        return new Prestamo(this.id, this.fechaPrestamo, this.fechaDevolucion, this.renovado);
    }
}

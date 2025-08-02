import { Profesor } from "./Profesor";

export class ProfesorBuilder {
    private id: string = "";
    private fechaAfiliacion: Date = new Date();
    private esPremium: boolean = false;
    private nombre: string = "";
    private departamento: string = "";

    setId(id: string): this {
        this.id = id;
        return this;
    }

    setFechaAfiliacion(fecha: Date): this {
        this.fechaAfiliacion = fecha;
        return this;
    }

    setEsPremium(premium: boolean): this {
        this.esPremium = premium;
        return this;
    }

    setNombre(nombre: string): this {
        this.nombre = nombre;
        return this;
    }

    setDepartamento(departamento: string): this {
        this.departamento = departamento;
        return this;
    }

    build(): Profesor {
        return new Profesor(
            this.id,
            this.fechaAfiliacion,
            this.esPremium,
            this.nombre,
            this.departamento
        );
    }
}

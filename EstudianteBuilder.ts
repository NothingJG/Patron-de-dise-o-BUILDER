import { Estudiante } from "./Estudiante";

export class EstudianteBuilder {
    private id: string = "";
    private fechaAfiliacion: Date = new Date();
    private esPremium: boolean = false;
    private carrera: string = "";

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

    setCarrera(carrera: string): this {
        this.carrera = carrera;
        return this;
    }

    build(): Estudiante {
        return new Estudiante(this.id, this.fechaAfiliacion, this.esPremium, this.carrera);
    }
}

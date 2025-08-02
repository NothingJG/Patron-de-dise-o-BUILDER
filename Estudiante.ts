import { Usuario } from "./Usuario";

export class Estudiante extends Usuario {
    carrera: string;

    constructor(id: string, fechaAfiliacion: Date, esPremium: boolean, carrera: string) {
        super(id, fechaAfiliacion, esPremium);
        this.carrera = carrera;
    }

    obtenerDetalles(): string {
        return `${this.ID} - Carrera: ${this.carrera}`;
    }
}

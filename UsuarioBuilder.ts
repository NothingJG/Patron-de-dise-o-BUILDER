import { Usuario } from "./Usuario";

export class UsuarioBuilder {
    private id: string = "";
    private fechaAfiliacion: Date = new Date();
    private esPremium: boolean = false;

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

    build(): Usuario {
        return new Usuario(this.id, this.fechaAfiliacion, this.esPremium);
    }
}

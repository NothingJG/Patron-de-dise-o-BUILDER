import { ClubLectura } from "./ClubLectura";

export class ClubLecturaBuilder {
    private nombre: string = "";
    private generoEnfoque: string = "";

    setNombre(nombre: string): this {
        this.nombre = nombre;
        return this;
    }

    setGeneroEnfoque(genero: string): this {
        this.generoEnfoque = genero;
        return this;
    }

    build(): ClubLectura {
        return new ClubLectura(this.nombre, this.generoEnfoque);
    }
}

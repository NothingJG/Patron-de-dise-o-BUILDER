import { SistemaBiblioteca } from "./SistemaBiblioteca";

export class SistemaBibliotecaBuilder {
    private nombreSistema: string = "";
    private version: string = "";

    setNombreSistema(nombreSistema: string): this {
        this.nombreSistema = nombreSistema;
        return this;
    }

    setVersion(version: string): this {
        this.version = version;
        return this;
    }

    build(): SistemaBiblioteca {
        return new SistemaBiblioteca(this.nombreSistema,this.version);
    }
}
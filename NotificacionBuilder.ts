import { Notificacion } from "./Notificacion";

export class NotificacionBuilder {
    private tipo: string = "";
    private mensaje: string = "";
    private fechaEnvio: Date = new Date();

    setTipo(tipo: string): this {
        this.tipo = tipo;
        return this;
    }

    setMensaje(mensaje: string): this {
        this.mensaje = mensaje;
        return this;
    }

    setFechaEnvio(fecha: Date): this {
        this.fechaEnvio = fecha;
        return this;
    }

    build(): Notificacion {
        return new Notificacion(this.tipo, this.mensaje, this.fechaEnvio);
    }
}

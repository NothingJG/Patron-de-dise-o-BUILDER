import { LibroBuilder } from "./LibroBuilder";
import { UsuarioBuilder } from "./UsuarioBuilder";
import { EstudianteBuilder } from "./EstudianteBuilder";
import { ProfesorBuilder } from "./ProfesorBuilder";
import { PrestamoBuilder } from "./PrestamoBuilder";
import { ReseñaBuilder } from "./ReseñaBuilder";
import { ClubLecturaBuilder } from "./ClubLecturaBuilder";
import { EventoBuilder } from "./eventoBuilder";
import { NotificacionBuilder } from "./NotificacionBuilder";
import { ReporteBuilder } from "./ReporteBuilder";
import { SistemaBibliotecaBuilder } from "./SistemaBibliotecaBuilder";

// Libro
const libro = new LibroBuilder()
  .setTitulo("1984")
  .setAutor("George Orwell")
  .setGenero("Distopía")
  .setCantidadDisponible(5)
  .setEstado("Disponible")
  .setRatingPromedio(4.7)
  .build();
console.log(libro.obtenerDetalles());

// Usuario
const usuario = new UsuarioBuilder()
  .setId("U001")
  .setFechaAfiliacion(new Date("2023-01-01"))
  .setEsPremium(true)
  .build();
console.log(usuario.obtenerDetalles());

// Estudiante
const estudiante = new EstudianteBuilder()
  .setId("E001")
  .setFechaAfiliacion(new Date("2022-02-01"))
  .setEsPremium(false)
  .setCarrera("Ingeniería")
  .build();
console.log(estudiante.obtenerDetalles());

// Profesor
const profesor = new ProfesorBuilder()
  .setId("P001")
  .setFechaAfiliacion(new Date("2021-03-15"))
  .setEsPremium(true)
  .setNombre("Dr. Luis")
  .setDepartamento("Literatura")
  .build();
console.log(profesor.obtenerDetalles());

// Préstamo
const prestamo = new PrestamoBuilder()
  .setId("PR001")
  .setFechaPrestamo(new Date("2025-06-01"))
  .setFechaDevolucion(new Date("2025-06-15"))
  .setRenovado(true)
  .build();
console.log(prestamo.obtenerDetalles());

// Reseña
const resena = new ReseñaBuilder()
  .setId("R001")
  .setRating(5)
  .setComentario("Excelente libro")
  .setFecha(new Date("2025-06-07"))
  .build();
console.log(resena.obtenerDetalles());

// Club de lectura
const club = new ClubLecturaBuilder()
  .setNombre("Amantes de la Ciencia Ficción")
  .setGeneroEnfoque("Ciencia Ficción")
  .build();
console.log(club.obtenerDetalles());

// Evento
const evento = new EventoBuilder()
  .setFecha(new Date("2025-07-01"))
  .setTema("Encuentro mensual de lectores")
  .build();
console.log(evento.obtenerDetalles());

// Notificación
const notificacion = new NotificacionBuilder()
  .setTipo("Recordatorio")
  .setMensaje("Entrega de libro mañana")
  .setFechaEnvio(new Date())
  .build();
console.log(notificacion.obtenerDetalles());

// Reporte
const reporte = new ReporteBuilder()
  .setTipo("Libros más prestados")
  .setFechaGeneracion(new Date())
  .build();
console.log(reporte.obtenerDetalles());

// Sistema Biblioteca
const sistema = new SistemaBibliotecaBuilder()
  .setNombreSistema("Biblioteca U")
  .setVersion("1.0")
  .build();
console.log(sistema.obtenerDetalles());

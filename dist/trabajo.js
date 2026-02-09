"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
// ================= CLASES =================
class Estudiante {
    constructor(id, nombre, edad, carrera, activo, promedio) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.activo = activo;
        this.promedio = promedio;
    }
}
class SistemaEstudiantes {
    constructor() {
        this.estudiantes = [];
    }
    agregar(est) {
        for (let e of this.estudiantes) {
            if (e.id === est.id) {
                return { ok: false, mensaje: "ID repetido" };
            }
        }
        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Edad no válida" };
        }
        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Promedio no válido" };
        }
        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado", data: est };
    }
    listar() {
        return this.estudiantes;
    }
    buscarPorId(id) {
        for (let e of this.estudiantes) {
            if (e.id === id) {
                return { ok: true, mensaje: "Estudiante encontrado", data: e };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }
    actualizarPromedio(id, nuevoPromedio) {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return { ok: false, mensaje: "Promedio no válido" };
        }
        for (let e of this.estudiantes) {
            if (e.id === id) {
                e.promedio = nuevoPromedio;
                return { ok: true, mensaje: "Promedio actualizado", data: e };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }
    cambiarEstado(id, activo) {
        for (let e of this.estudiantes) {
            if (e.id === id) {
                e.activo = activo;
                return { ok: true, mensaje: "Estado actualizado", data: e };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }
    listarActivos() {
        let activos = [];
        for (let e of this.estudiantes) {
            if (e.activo) {
                activos.push(e);
            }
        }
        return activos;
    }
    promedioGeneral() {
        if (this.estudiantes.length === 0)
            return 0;
        let suma = 0;
        for (let e of this.estudiantes) {
            suma += e.promedio;
        }
        return suma / this.estudiantes.length;
    }
}
// ================= FUNCIONES =================
function mostrarMenu() {
    console.log("\n===== SISTEMA DE ESTUDIANTES =====");
    console.log("1. Agregar estudiante");
    console.log("2. Listar estudiantes");
    console.log("3. Buscar estudiante por ID");
    console.log("4. Actualizar promedio");
    console.log("5. Cambiar estado (activo/inactivo)");
    console.log("6. Listar estudiantes activos");
    console.log("7. Promedio general");
    console.log("0. Salir");
}
// ================= SCRIPT DE EJECUCIÓN =================
function main() {
    const sistema = new SistemaEstudiantes();
    let opcion;
    do {
        mostrarMenu();
        opcion = Number(prompt("Seleccione una opción: "));
        switch (opcion) {
            case 1:
                const id = Number(prompt("ID: "));
                const nombre = prompt("Nombre: ");
                const edad = Number(prompt("Edad: "));
                const carrera = prompt("Carrera: ");
                const promedio = Number(prompt("Promedio: "));
                console.log(sistema.agregar(new Estudiante(id, nombre, edad, carrera, true, promedio)));
                break;
            case 2:
                console.log(sistema.listar());
                break;
            case 3:
                console.log(sistema.buscarPorId(Number(prompt("ID a buscar: "))));
                break;
            case 4:
                console.log(sistema.actualizarPromedio(Number(prompt("ID: ")), Number(prompt("Nuevo promedio: "))));
                break;
            case 5:
                console.log(sistema.cambiarEstado(Number(prompt("ID: ")), false));
                break;
            case 6:
                console.log(sistema.listarActivos());
                break;
            case 7:
                console.log("Promedio general:", sistema.promedioGeneral());
                break;
        }
    } while (opcion !== 0);
    console.log("Programa finalizado.");
}
// ===== EJECUCIÓN DESDE TRABAJO.TS =====
main();

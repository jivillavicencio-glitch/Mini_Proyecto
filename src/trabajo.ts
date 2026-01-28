interface IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;
}
interface Iresultado<T> {
    ok: boolean;
    mensaje: string;
    data?: T;
}

//clases

class Estudiante implements IEstudiante {
  constructor(
    public id: number,
    public nombre: string,
    public edad: number,
    public carrera: string,
    public activo: boolean,
    public promedio: number
  ) {}
}

class SistemaEstudiantes {
  private estudiantes: Estudiante[] = [];

  agregar(est: Estudiante): Iresultado<Estudiante> {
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

  listar(): Estudiante[] {
    return this.estudiantes;
  }

  buscarPorId(id: number): Iresultado<Estudiante> {
    for (let e of this.estudiantes) {
      if (e.id === id) {
        return { ok: true, mensaje: "Estudiante encontrado", data: e };
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  actualizarPromedio(id: number, nuevoPromedio: number): Iresultado<Estudiante> {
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

  cambiarEstado(id: number, activo: boolean): Iresultado<Estudiante> {
    for (let e of this.estudiantes) {
      if (e.id === id) {
        e.activo = activo;
        return { ok: true, mensaje: "Estado actualizado", data: e };
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  listarActivos(): Estudiante[] {
    let activos: Estudiante[] = [];
    for (let e of this.estudiantes) {
      if (e.activo) {
        activos.push(e);
      }
    }
    return activos;
  }

  promedioGeneral(): number {
    if (this.estudiantes.length === 0) return 0;

    let suma = 0;
    for (let e of this.estudiantes) {
      suma += e.promedio;
    }
    return suma / this.estudiantes.length;
  }
}

//funciones sueltas

function mostrarMenu(): void {
    console.log("==== SISTEMA DE ESTUDIANTES ====");
    console.log("1. Agregar estudiante");
    console.log("2. Listar estudiantes");
    console.log("3. Buscar estudiante por ID");
    console.log("4. Actualizar promedio");
    console.log("5. Cambiar estado (activo/inactivo)");
    console.log("6. Listar estudiantes activos");
    console.log("7. Promedio general de estudiantes");
    console.log("0. Salir");
    console.log("================================");
}   

function ejecutarDemo(sistema: SistemaEstudiantes): void {
    console.log("\n--- AGREGANDO ESTUDIANTES ---");
    console.log(sistema.agregar(new Estudiante(1, "Ana", 20, "Ingeniería", true, 8.5)));
    console.log(sistema.agregar(new Estudiante(2, "Luis", 22, "Medicina", true, 9.0)));
    console.log(sistema.agregar(new Estudiante(1, "Carlos", 19, "Derecho", false, 7.5)));
    console.log(sistema.agregar(new Estudiante(3, "Marta", 17, "Arquitectura", true, 11.0)));

    console.log("\n--- LISTANDO ESTUDIANTES ---");
    console.log(sistema.listar());

    console.log("\n--- BUSCANDO ESTUDIANTE POR ID ---");
    console.log(sistema.buscarPorId(2));
    console.log(sistema.buscarPorId(5));    

    console.log("\n--- ACTUALIZANDO PROMEDIO ---");
    console.log(sistema.actualizarPromedio(2, 9.5));
    console.log(sistema.actualizarPromedio(3, 10.5));

    console.log("\n--- CAMBIANDO ESTADO ---");
    console.log(sistema.cambiarEstado(1, false));

    console.log("\n--- LISTANDO ESTUDIANTES ACTIVOS ---");
    console.log(sistema.listarActivos());

    console.log("\n--- PROMEDIO GENERAL DE ESTUDIANTES ---");
    console.log("Promedio General:", sistema.promedioGeneral());
}

const sistema = new SistemaEstudiantes();
mostrarMenu();
ejecutarDemo(sistema);
import { ValorReactivo } from "../../scripts/actualizadorValue.js";

const RECURSOS_INICIALES = {
    comida: 100,
    oxigeno: 100,
    energia: 100,
    monedas: 100,
    combustible: 100
};

const CANTIDAD_MAXIMA = 1000;

class Recursos {
    comida = new ValorReactivo(0);
    oxigeno = new ValorReactivo(0);
    energia = new ValorReactivo(0);
    monedas = new ValorReactivo(0);
    combustible = new ValorReactivo(0);

    maxRecurso = CANTIDAD_MAXIMA;
    static CLAVES_VALIDAS = Object.keys(RECURSOS_INICIALES);

    constructor() {
        Recursos.CLAVES_VALIDAS.forEach(clave => this[clave].actualizar(RECURSOS_INICIALES[clave]));
    }

    esRecursoValido(recurso) {
        return Recursos.CLAVES_VALIDAS.includes(recurso);
    }

    obtenerCantidad(recurso) {
        return this.esRecursoValido(recurso) ? this[recurso].obtener() : 0;
    }

    tieneSuficiente(recurso, cantidad) {
        return this.esRecursoValido(recurso) && cantidad > 0 && this.obtenerCantidad(recurso) >= cantidad;
    }

    obtenerEstadoActual() {
        return Object.fromEntries(Recursos.CLAVES_VALIDAS.map(clave => [clave, this.obtenerCantidad(clave)]));
    }

    disminuirCantidad(recurso, cantidad) {
        if (!this.tieneSuficiente(recurso, cantidad)) return false;
        this[recurso].actualizar(this.obtenerCantidad(recurso) - cantidad);
        return true;
    }

    aumentarCantidad(recurso, cantidad) {
        if (!this.esRecursoValido(recurso) || cantidad <= 0) return false;

        const nuevoValor = Math.min(this.maxRecurso, this.obtenerCantidad(recurso) + cantidad);
        if (nuevoValor === this.obtenerCantidad(recurso)) return false;

        this[recurso].actualizar(nuevoValor);
        return true;
    }
}

const recursos = new Recursos();
export default recursos;
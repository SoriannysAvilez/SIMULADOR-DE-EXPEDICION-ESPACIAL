import recursos from "../recursos/recursos.js";
import astronautas from "../astronautas/astronautas.js";
import { misiones as misionesData } from "../../data/misiones";
import { ValorReactivo } from "../../scripts/actualizadorValue.js";
import historial from "../historial/historial.js";

export const ESTADOS_MISION = {
    DISPONIBLE: "Disponible",
    EN_PROGRESO: "En Progreso",
    COMPLETADA: "Completada",
    FALLIDA: "Fallida"
};

const CLAVE_TRIPULACION = "astronautas";
const ESTADOS_ASTRONAUTA_ELEGIBLES = ["Disponible", "Reservado"];
const ENERGIA_CONSUMO_POR_DEFECTO = 10;
const SALUD_PENALIZACION_FRACASO = 20;

export function obtenerClavesRecursos(mision) {
    return Object.keys(mision.requerimientos).filter(clave => clave !== CLAVE_TRIPULACION);
}

export class Misiones {
    listMisiones = [];
    misionSeleccionada = new ValorReactivo(null);

    constructor() {
        this.recursos = recursos;
        this.astronautas = astronautas;
        this.historial = historial;
        this.listMisiones = misionesData;
        // Inicializar slots de tripulación
        this.listMisiones.forEach(m => this.#inicializarSlots(m));
    }

    #inicializarSlots(mision) {
        const total = mision.requerimientos[CLAVE_TRIPULACION] || 0;
        const obligatorios = mision.especialidades.map(e => e.rol);
        mision.slots = Array.from({ length: total }, (_, i) => ({
            id: i,
            mandatoryRole: obligatorios[i] ?? null,
            assignedAstronautId: null
        }));
        mision.listAstronautas = [];
    }

    setMisionSeleccionada(misionId) {
        const existe = this.listMisiones.some(mision => mision.id === misionId);
        if (!existe) return false;
        this.misionSeleccionada.actualizar(misionId);
        return true;
    }

    getMisionSeleccionada() {
        return this.obtenerMisionPorId(this.misionSeleccionada.obtener());
    }

    obtenerMisionPorId(misionId) {
        return this.listMisiones.find(mision => mision.id === misionId);
    }

    filtrarMisiones(busquedaTexto = "", filtroDificultad = "TODAS") {
        const texto = busquedaTexto.toLowerCase();
        return this.listMisiones.filter(mision => {
            const coincideNombre = mision.nombre.toLowerCase().includes(texto);
            const coincideDificultad = filtroDificultad === "TODAS" || mision.dificultad === parseInt(filtroDificultad, 10);
            return coincideNombre && coincideDificultad;
        });
    }

    getCandidatosParaSlot(slotIndex) {
        const mision = this.getMisionSeleccionada();
        if (!mision || !mision.slots) return [];
        const slot = mision.slots[slotIndex];
        if (!slot) return [];

        const idsOcupados = mision.slots
            .filter((_, idx) => idx !== slotIndex)
            .map(s => s.assignedAstronautId)
            .filter(id => id !== null);

        const todos = this.astronautas.getListAstronautas();

        return todos.filter(astro => {
            if (idsOcupados.includes(astro.id)) return false;
            if (slot.mandatoryRole && astro.especialidad !== slot.mandatoryRole) return false;
            const esAsignadoActual = String(astro.id) === String(slot.assignedAstronautId);
            return esAsignadoActual || ESTADOS_ASTRONAUTA_ELEGIBLES.includes(astro.estado);
        });
    }

    asignarAstronautaSlot(slotIndex, astronautaId) {
        const mision = this.getMisionSeleccionada();
        if (!mision || mision.estado !== ESTADOS_MISION.DISPONIBLE) return false;
        const slot = mision.slots?.[slotIndex];
        if (!slot) return false;

        if (!astronautaId) {
            if (slot.assignedAstronautId) this.#liberarAstronautaDeSlot(mision, slotIndex);
            return true;
        }

        const astro = this.astronautas.getListAstronautas().find(a => String(a.id) === String(astronautaId));
        if (!astro) return false;

        if (slot.mandatoryRole && astro.especialidad !== slot.mandatoryRole) return false;
        const yaAsignadoEnOtroSlot = mision.slots.some((s, idx) => idx !== slotIndex && String(s.assignedAstronautId) === String(astronautaId));
        if (yaAsignadoEnOtroSlot) return false;
        if (!ESTADOS_ASTRONAUTA_ELEGIBLES.includes(astro.estado)) return false;

        if (slot.assignedAstronautId) this.#liberarAstronautaDeSlot(mision, slotIndex);

        slot.assignedAstronautId = astronautaId;
        this.astronautas.cambiarEstado(astronautaId, "Reservado");
        this.#sincronizarListAstronautas(mision);
        return true;
    }

    quitarAstronautaSlot(slotIndex) {
        const mision = this.getMisionSeleccionada();
        if (!mision || mision.estado !== ESTADOS_MISION.DISPONIBLE) return false;
        if (mision.slots?.[slotIndex]?.assignedAstronautId) {
            this.#liberarAstronautaDeSlot(mision, slotIndex);
        }
        return true;
    }

    #liberarAstronautaDeSlot(mision, slotIndex) {
        const slot = mision.slots[slotIndex];
        if (!slot || !slot.assignedAstronautId) return;
        this.astronautas.cambiarEstado(slot.assignedAstronautId, "Disponible");
        slot.assignedAstronautId = null;
        this.#sincronizarListAstronautas(mision);
    }

    #sincronizarListAstronautas(mision) {
        mision.listAstronautas = mision.slots
            .filter(s => s.assignedAstronautId)
            .map(s => {
                const astro = this.astronautas.getListAstronautas().find(a => String(a.id) === String(s.assignedAstronautId));
                return astro ? { id: astro.id, nombre: astro.nombre, rol: astro.especialidad } : null;
            })
            .filter(Boolean);
    }

    cambiarEstadoMision(misionId, nuevoEstado) {
        const mision = this.obtenerMisionPorId(misionId);
        if (!mision) return false;
        mision.estado = nuevoEstado;
        return true;
    }

    #tieneTripulacionCompleta(mision) {
        const todosLlenos = mision.slots.every(s => s.assignedAstronautId !== null);
        if (!todosLlenos) return false;
        const rolesAsignados = mision.listAstronautas.map(a => a.rol);
        return mision.especialidades.every(esp => rolesAsignados.includes(esp.rol));
    }

    #tieneRecursosSuficientes(mision) {
        return obtenerClavesRecursos(mision).every(clave =>
            this.recursos.tieneSuficiente(clave, mision.requerimientos[clave])
        );
    }

    #tripulacionEnCondiciones(mision) {
        return mision.listAstronautas.every(asignado => {
            const astro = this.astronautas.getListAstronautas().find(x => x.id === asignado.id);
            return !!astro && astro.energia > 0 && astro.salud > 0 && ESTADOS_ASTRONAUTA_ELEGIBLES.includes(astro.estado);
        });
    }

    validarMision(mision) {
        if (!mision || mision.estado !== ESTADOS_MISION.DISPONIBLE) return false;
        return this.#tieneTripulacionCompleta(mision)
            && this.#tieneRecursosSuficientes(mision)
            && this.#tripulacionEnCondiciones(mision);
    }

    puedeIniciarMision() {
        return this.validarMision(this.getMisionSeleccionada());
    }

    #crearRegistroHistorial(mision) {
        return {
            id: Date.now(),
            fecha: new Date().toISOString().split("T")[0],
            nombreMision: mision.nombre,
            resultado: "Pendiente",
            recompensa: mision.recompensa,
            imagen: mision.imagen,
            descripcion: mision.descripcion,
            astronautas: mision.listAstronautas.map(a => a.nombre),
            duracion: `${mision.tiempo}s`,
            dificultad: mision.dificultad,
            recursosConsumidos: { ...mision.requerimientos },
            experienciaGanada: 0
        };
    }

    iniciarMision(alFinalizar) {
        const mision = this.getMisionSeleccionada();
        if (!this.validarMision(mision)) return false;

        const clavesRecurso = obtenerClavesRecursos(mision);
        clavesRecurso.forEach(clave => this.recursos.disminuirCantidad(clave, mision.requerimientos[clave]));

        mision.estado = ESTADOS_MISION.EN_PROGRESO;
        mision.finAt = Date.now() + mision.tiempo * 1000;
        mision.listAstronautas.forEach(a => this.astronautas.cambiarEstado(a.id, "En Misión"));

        mision.registroActual = this.#crearRegistroHistorial(mision);
        this.historial.push(mision.registroActual);

        mision.timerId = setTimeout(() => {
            this.finalizarMision(mision.id, true);
            if (typeof alFinalizar === "function") alFinalizar(mision.id);
        }, mision.tiempo * 1000);

        return true;
    }

    #aplicarEfectosPostMision(mision, exito) {
        mision.listAstronautas.forEach(a => {
            this.astronautas.disminuirEnergia(a.id, mision.requerimientos.energia || ENERGIA_CONSUMO_POR_DEFECTO);

            if (exito) {
                this.astronautas.aumentarExperiencia(a.id, mision.recompensa);
            } else {
                this.astronautas.disminuirSalud(a.id, SALUD_PENALIZACION_FRACASO);
            }

            const astro = this.astronautas.getListAstronautas().find(x => x.id === a.id);
            if (astro && astro.estado !== "No Disponible") {
                this.astronautas.cambiarEstado(a.id, exito ? "Disponible" : "Recuperación");
            }
        });

        if (exito) {
            this.recursos.aumentarCantidad('monedas', mision.recompensa);
        }
    }

    finalizarMision(misionId, exito = true) {
        const mision = this.obtenerMisionPorId(misionId);
        if (!mision) return null;

        if (mision.timerId) {
            clearTimeout(mision.timerId);
            mision.timerId = null;
        }
        mision.finAt = null;

        this.#aplicarEfectosPostMision(mision, exito);
        mision.estado = exito ? ESTADOS_MISION.COMPLETADA : ESTADOS_MISION.FALLIDA;

        if (mision.registroActual) {
            mision.registroActual.resultado = exito ? "Éxito" : "Fracaso";
            mision.registroActual.experienciaGanada = exito ? mision.recompensa : 0;
            mision.registroActual = null;
        }

        return {
            exito,
            recursos: this.recursos.obtenerEstadoActual(),
            experiencia: mision.recompensa
        };
    }
}

const misiones = new Misiones();
export default misiones;
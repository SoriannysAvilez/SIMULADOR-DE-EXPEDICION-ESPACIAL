import "../../css/styles.css";
import misiones, { ESTADOS_MISION } from "./misiones.js";
import { ValorReactivo } from "../../scripts/actualizadorValue.js";
import {
    construirEsqueletoPagina,
    crearMensajeSinResultados,
    renderMisionSeleccionada,
    actualizarBotonIniciar,
    notificar,
    limpiarNotificacion,
    TEXTOS_UI
} from "../../componentes/renderSelectMision.js";
import { crearTarjetaMision } from "../../componentes/cards/cardMision.js";

let busquedaTexto = "";
let filtroDificultad = "TODAS";

const tiempoRestante = new ValorReactivo(0);
let unsubscribeContador = null;
let intervaloContadorId = null;

export function paginaMisiones() {
    return construirEsqueletoPagina();
}

export function initMisiones() {
    configurarEventosFiltros();
    configurarEventosListaMisiones();
    configurarEventosMisionSeleccionada();
    renderizarListaMisiones();
}

/* ============================================================
   LISTA DE MISIONES
   ============================================================ */
function renderizarListaMisiones() {
    const contenedor = document.getElementById("misiones-container");
    if (!contenedor) return;

    const listaFiltrada = misiones.filtrarMisiones(busquedaTexto, filtroDificultad);
    contenedor.innerHTML = "";

    if (listaFiltrada.length === 0) {
        contenedor.appendChild(crearMensajeSinResultados());
        return;
    }

    const seleccionActual = misiones.misionSeleccionada.obtener();
    const sigueVisible = listaFiltrada.some(mision => mision.id === seleccionActual);
    if (!sigueVisible) seleccionarMision(listaFiltrada[0].id);

    listaFiltrada.forEach(mision => contenedor.appendChild(crearTarjetaMision(mision)));
}

function configurarEventosListaMisiones() {
    document.getElementById("misiones-container")?.addEventListener("click", manejarClickListaMisiones);
}

function manejarClickListaMisiones(evento) {
    if (evento.target.closest("button")) return;
    const tarjeta = evento.target.closest("[data-mision-id]");
    if (!tarjeta) return;
    seleccionarMision(parseInt(tarjeta.dataset.misionId, 10));
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function seleccionarMision(misionId) {
    detenerContadorVisual();
    misiones.setMisionSeleccionada(misionId);
    mostrarMisionSeleccionada();
}

function mostrarMisionSeleccionada() {
    const mision = misiones.getMisionSeleccionada();
    if (!mision) return;

    unsubscribeContador?.();
    unsubscribeContador = null;

    const resultado = renderMisionSeleccionada(mision, { misionesModel: misiones, tiempoRestante });
    unsubscribeContador = resultado?.unsubscribe ?? null;

    actualizarEstadoBoton();

    if (mision.estado === ESTADOS_MISION.EN_PROGRESO) iniciarContadorVisual(mision);
}

/* ============================================================
   CONTADOR VISUAL
   ============================================================ */
function iniciarContadorVisual(mision) {
    detenerContadorVisual();

    const actualizar = () => {
        const restante = Math.max(0, Math.ceil((mision.finAt - Date.now()) / 1000));
        tiempoRestante.actualizar(restante);
        if (restante <= 0) detenerContadorVisual();
    };

    actualizar();
    intervaloContadorId = setInterval(actualizar, 1000);
}

function detenerContadorVisual() {
    if (!intervaloContadorId) return;
    clearInterval(intervaloContadorId);
    intervaloContadorId = null;
}

/* ============================================================
   FILTROS
   ============================================================ */
function configurarEventosFiltros() {
    document.getElementById("search-mision")?.addEventListener("input", evento => {
        busquedaTexto = evento.target.value;
        renderizarListaMisiones();
    });

    document.getElementById("filter-dificultad")?.addEventListener("change", evento => {
        filtroDificultad = evento.target.value;
        renderizarListaMisiones();
    });
}

/* ============================================================
   EVENTOS DE LA MISIÓN SELECCIONADA
   ============================================================ */
function configurarEventosMisionSeleccionada() {
    const contenedor = document.getElementById("selected-mision-container");
    if (!contenedor) return;
    contenedor.addEventListener("click", manejarClickMisionSeleccionada);
    contenedor.addEventListener("change", manejarChangeMisionSeleccionada);
}

function manejarClickMisionSeleccionada(evento) {
    const mision = misiones.getMisionSeleccionada();
    if (!mision) return;

    if (evento.target.closest("#btn-iniciar-mision")) {
        return manejarIniciarMision(mision);
    }
}

function manejarChangeMisionSeleccionada(evento) {
    const select = evento.target.closest('select[id^="select-slot-"]');
    if (!select) return;

    const mision = misiones.getMisionSeleccionada();
    if (!mision) return;

    const slotIndex = parseInt(select.id.replace("select-slot-", ""), 10);
    const astronautaId = select.value;

    limpiarNotificacion();

    const ok = astronautaId === ""
        ? misiones.quitarAstronautaSlot(slotIndex)
        : misiones.asignarAstronautaSlot(slotIndex, astronautaId);

    if (!ok) {
        notificar(TEXTOS_UI.mensajes.errorAsignacion, "ERROR");
    }

    mostrarMisionSeleccionada();
    actualizarEstadoBoton();
}

function manejarIniciarMision(mision) {
    limpiarNotificacion();
    const ok = misiones.iniciarMision(misionId => onMisionFinalizada(misionId));

    if (ok) {
        notificar(TEXTOS_UI.mensajes.misionIniciada, "EXITO");
        mostrarMisionSeleccionada();
        renderizarListaMisiones();
    } else {
        notificar(TEXTOS_UI.mensajes.errorRequisitos, "ERROR");
    }
}

function onMisionFinalizada(misionId) {
    detenerContadorVisual();
    if (misiones.misionSeleccionada.obtener() === misionId) {
        mostrarMisionSeleccionada();
    }
    renderizarListaMisiones();
}

function actualizarEstadoBoton() {
    const mision = misiones.getMisionSeleccionada();
    if (!mision) return;
    actualizarBotonIniciar(mision, misiones.puedeIniciarMision());
}
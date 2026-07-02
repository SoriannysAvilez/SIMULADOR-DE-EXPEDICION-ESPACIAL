import { ElementoBuilder } from "../scripts/elementHtml.js";
import { ElementDom } from "../scripts/utils.js";
import { ESTADOS_MISION, obtenerClavesRecursos } from "./../page/misiones/misiones.js";
import { iconO2 } from "./icons/icon-O2.js";
import { iconBotella } from "./icons/icon-botella.js";
import { iconUser } from "./icons/icon-user.js";
import { iconRayo } from "./icons/icon-rayo.js";
import { iconCarga } from "./icons/icon-carga.js";

export const TEXTOS_UI = {
    titulo: "Panel de Misiones",
    subtitulo: "Gestión de operaciones espaciales y asignación de tripulación.",
    placeholderBusqueda: "Buscar por nombre...",
    todasLasDificultades: "Todas las Dificultades",
    sinResultados: "No se encontraron misiones",
    requerimientos: "Requerimientos",
    tripulacionRequerida: "Tripulación Requerida",
    seleccionarAstronauta: "Seleccionar...",
    quitar: "Quitar",
    tiempo: "TIEMPO",
    recompensa: "RECOMPENSA",
    estado: "ESTADO",
    dificultad: "DIFICULTAD",
    tiempoRestante: "Tiempo restante: ",
    iniciarMision: "Iniciar misión",
    iniciarMisionListo: "Iniciar misión 🚀",
    mensajes: {
        misionIniciada: "Misión iniciada correctamente 🚀",
        errorRequisitos: "No se cumplen los requisitos ❌",
        errorAsignacion: "No se pudo asignar el astronauta ❌"
    }
};

export const DIFICULTAD_INFO = {
    1: { texto: "Muy Fácil", clase: "dificultad-1" },
    2: { texto: "Fácil", clase: "dificultad-2" },
    3: { texto: "Normal", clase: "dificultad-3" },
    4: { texto: "Difícil", clase: "dificultad-4" },
    5: { texto: "Muy Difícil", clase: "dificultad-5" }
};

export function obtenerInfoDificultad(nivel) {
    return DIFICULTAD_INFO[nivel] ?? { texto: `Dificultad ${nivel}`, clase: "dificultad-default" };
}

const COLOR_POR_ESTADO = {
    [ESTADOS_MISION.DISPONIBLE]: "text-cyan-400",
    [ESTADOS_MISION.EN_PROGRESO]: "text-amber-400",
    [ESTADOS_MISION.COMPLETADA]: "text-emerald-400",
    [ESTADOS_MISION.FALLIDA]: "text-red-400"
};

export function obtenerColorEstado(estado) {
    return COLOR_POR_ESTADO[estado] ?? "text-slate-400";
}

export const TIPOS_NOTIFICACION = {
    EXITO: "text-green-500",
    ERROR: "text-red-500",
    INFO: "text-cyan-400"
};

const ICONOS_POR_RECURSO = {
    oxigeno: iconO2,
    comida: iconCarga,
    energia: iconRayo,
    combustible: iconBotella
};

export function obtenerIconoRecurso(clave) {
    const generarIcono = ICONOS_POR_RECURSO[clave];
    return generarIcono ? generarIcono("h-4 w-4") : "";
}

/* ============================================================
   PÁGINA / LAYOUT
   ============================================================ */
export function construirEsqueletoPagina() {
    const $contenedor = new ElementoBuilder("div").clase("text-white");

    const $encabezado = new ElementoBuilder("div").clase("flex justify-between items-center mb-6");
    const $textoEncabezado = new ElementoBuilder("div");
    const $titulo = new ElementoBuilder("h1").clase("text-2xl font-black tracking-wider uppercase").texto(TEXTOS_UI.titulo);
    const $subtitulo = new ElementoBuilder("p").clase("text-xs text-slate-400").texto(TEXTOS_UI.subtitulo);
    $textoEncabezado.hijo($titulo.build()).hijo($subtitulo.build());
    $encabezado.hijo($textoEncabezado.build());

    const $contenedorSeleccionada = new ElementoBuilder("div").clase("mb-6").atributo("id", "selected-mision-container");
    const $contenedorLista = new ElementoBuilder("ul")
        .clase("grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center")
        .atributo("id", "misiones-container");

    $contenedor
        .hijo($encabezado.build())
        .hijo($contenedorSeleccionada.build())
        .hijo(crearBarraFiltros())
        .hijo($contenedorLista.build());

    return $contenedor.build().outerHTML;
}

function crearBarraFiltros() {
    const $contenedor = new ElementoBuilder("div").clase("flex flex-col sm:flex-row gap-4 mb-6");

    const $input = new ElementoBuilder("input")
        .clase("flex-1 bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-500 uppercase tracking-wider")
        .atributo("id", "search-mision")
        .atributo("type", "text")
        .atributo("placeholder", TEXTOS_UI.placeholderBusqueda);

    const $select = new ElementoBuilder("select")
        .clase("bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-500 text-slate-400 cursor-pointer")
        .atributo("id", "filter-dificultad");

    const $opcionTodas = new ElementoBuilder("option").atributo("value", "TODAS").texto(TEXTOS_UI.todasLasDificultades);
    $select.hijo($opcionTodas.build());

    Object.entries(DIFICULTAD_INFO).forEach(([nivel, info]) => {
        $select.hijo(new ElementoBuilder("option").atributo("value", nivel).texto(info.texto).build());
    });

    $contenedor.hijo($input.build()).hijo($select.build());
    return $contenedor.build();
}

export function crearMensajeSinResultados() {
    const $contenedor = new ElementoBuilder("div").clase("col-span-full text-center p-10");
    const $titulo = new ElementoBuilder("h3").clase("text-red-400 text-xl").texto(TEXTOS_UI.sinResultados);
    $contenedor.hijo($titulo.build());
    return $contenedor.build();
}



/* ============================================================
   PANEL DE MISIÓN SELECCIONADA
   ============================================================ */
function crearFilaRecurso(mision, clave) {
    const $fila = new ElementoBuilder("div").clase("flex justify-between items-center text-[10px] text-slate-400 tracking-wider");

    const $etiqueta = new ElementoBuilder("span").clase("flex items-center gap-2");
    $etiqueta.hijo(new ElementoBuilder("span").inyectar(obtenerIconoRecurso(clave)).build());
    $etiqueta.hijo(new ElementoBuilder("span").texto(clave.toUpperCase()).build());

    const $valor = new ElementoBuilder("span")
        .clase("font-bold text-white")
        .texto(mision.requerimientos[clave])
        .atributo("id", `requisito-${clave}`);

    $fila.hijo($etiqueta.build()).hijo($valor.build());
    return $fila.build();
}

function crearFilaSlot(mision, slot, misionesModel, deshabilitado) {
    const index = slot.id;
    const esObligatorio = slot.mandatoryRole !== null;
    const label = esObligatorio ? slot.mandatoryRole.toUpperCase() : `Astronauta ${index + 1}`;
    const candidatos = misionesModel ? misionesModel.getCandidatosParaSlot(index) : [];

    const $etiqueta = new ElementoBuilder("span")
        .clase(esObligatorio ? "text-cyan-400" : "text-slate-400")
        .texto(label);

    const $select = new ElementoBuilder("select")
        .clase("bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300")
        .atributo("id", `select-slot-${index}`);
    if (deshabilitado) $select.atributo("disabled", "true");

    $select.hijo(new ElementoBuilder("option").atributo("value", "").texto(TEXTOS_UI.seleccionarAstronauta).build());

    candidatos.forEach(astro => {
        const selected = slot.assignedAstronautId && String(slot.assignedAstronautId) === String(astro.id);
        const $opcion = new ElementoBuilder("option")
            .atributo("value", astro.id)
            .texto(`${astro.nombre} (${astro.especialidad}) · ENE ${astro.energia}`);
        if (selected) $opcion.atributo("selected", "true");
        $select.hijo($opcion.build());
    });

    const $fila = new ElementoBuilder("div").clase("flex justify-between items-center gap-2 text-[10px] text-slate-400 tracking-wider");
    $fila.hijo($etiqueta.build()).hijo($select.build());
    return $fila.build();
}

function crearContadorTiempo(mision, tiempoRestante) {
    const $contador = new ElementoBuilder("div").clase("text-cyan-400 mt-2 font-mono text-sm").atributo("id", "contador-mision");
    if (mision.estado === ESTADOS_MISION.EN_PROGRESO) {
        const segundosActuales = tiempoRestante ? tiempoRestante.obtener() : mision.tiempo;
        $contador.hijo(new ElementoBuilder("span").texto(TEXTOS_UI.tiempoRestante).build());
        $contador.hijo(new ElementoBuilder("span").atributo("id", "contador-valor").texto(`${segundosActuales}s`).build());
    }
    return $contador.build();
}

function crearBotonIniciar(mision) {
    const disponible = mision.estado === ESTADOS_MISION.DISPONIBLE;
    const $boton = new ElementoBuilder("button")
        .atributo("id", "btn-iniciar-mision")
        .clase("px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50")
        .texto(disponible ? TEXTOS_UI.iniciarMision : mision.estado);
    if (!disponible) $boton.atributo("disabled", "true");
    return $boton.build();
}

export function renderMisionSeleccionada(mision, contexto = {}) {
    const { misionesModel, tiempoRestante } = contexto;
    const contenedor = document.getElementById("selected-mision-container");
    if (!contenedor) return { unsubscribe: null };

    contenedor.innerHTML = "";

    const misionActiva = mision.estado !== ESTADOS_MISION.DISPONIBLE;
    const infoDificultad = obtenerInfoDificultad(mision.dificultad);

    // Columna izquierda
    const $imagen = new ElementoBuilder("img")
        .clase("w-62 h-36 rounded-xl object-cover border border-slate-700 shadow-md shrink-0")
        .atributo("src", mision.imagen).atributo("alt", mision.nombre).atributo("id", "image-mision");

    const $filaTitulo = new ElementoBuilder("div").clase("flex flex-wrap items-center justify-center sm:justify-start gap-3");
    $filaTitulo.hijo(new ElementoBuilder("h2").clase("text-2xl font-bold text-white uppercase tracking-wide").texto(mision.nombre).atributo("id", "title-mision").build());
    $filaTitulo.hijo(new ElementoBuilder("span")
        .clase(`text-[9px] font-bold px-2 py-0.5 rounded border tracking-wider ${infoDificultad.clase}`)
        .texto(`● ${TEXTOS_UI.dificultad} ${mision.dificultad}`).atributo("id", "badge-mision").build());

    const $descripcion = new ElementoBuilder("p")
        .clase("text-xs text-slate-400 mt-2 leading-relaxed max-w-xl font-secondary")
        .texto(mision.descripcion).atributo("id", "description-mision");

    const $metadatos = new ElementoBuilder("div").clase("text-[10px] text-slate-500 space-y-0.5 font-medium tracking-wider mt-1");
    $metadatos.hijo(new ElementoBuilder("div").texto(`${TEXTOS_UI.tiempo}: ${mision.tiempo}s`).atributo("id", "time-mision").build());
    $metadatos.hijo(new ElementoBuilder("div").texto(`${TEXTOS_UI.recompensa}: ${mision.recompensa} pts`).atributo("id", "reward-mision").build());
    $metadatos.hijo(new ElementoBuilder("div").clase(obtenerColorEstado(mision.estado)).texto(`${TEXTOS_UI.estado}: ${mision.estado}`).atributo("id", "estado-mision-label").build());

    const $info = new ElementoBuilder("div").clase("flex flex-col gap-2 min-w-0 text-center sm:text-left");
    $info.hijo($filaTitulo.build()).hijo($descripcion.build()).hijo($metadatos.build());

    const $columnaIzquierda = new ElementoBuilder("div").clase("flex flex-col sm:flex-row gap-6 items-center justify-center md:justify-between w-full");
    $columnaIzquierda.hijo($imagen.build()).hijo($info.build());

    // Columna derecha
    const $listaRequerimientos = new ElementoBuilder("div").clase("grid grid-cols-2 md:grid-cols-4 gap-4");
    obtenerClavesRecursos(mision).forEach(clave =>
        $listaRequerimientos.hijo(crearFilaRecurso(mision, clave))
    );

    const $listaTripulacion = new ElementoBuilder("div").clase("flex flex-col gap-2").atributo("id", "crew-mision");
    if (mision.slots) {
        mision.slots.forEach(slot => {
            $listaTripulacion.hijo(crearFilaSlot(mision, slot, misionesModel, misionActiva));
        });
    }

    const $columnaDerecha = new ElementoBuilder("div").clase("w-full flex flex-col justify-center gap-4 shrink-0");
    $columnaDerecha
        .hijo(new ElementoBuilder("h4").clase("text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1").texto(TEXTOS_UI.requerimientos).build())
        .hijo($listaRequerimientos.build())
        .hijo(new ElementoBuilder("h4").clase("text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1 mt-4").texto(TEXTOS_UI.tripulacionRequerida).build())
        .hijo($listaTripulacion.build())
        .hijo(crearContadorTiempo(mision, tiempoRestante))
        .hijo(new ElementoBuilder("p").clase("mt-2 min-h-[1rem]").atributo("id", "mensaje-mision").build())
        .hijo(crearBotonIniciar(mision));

    const $tarjeta = new ElementoBuilder("div").clase("w-full bg-slate-950/70 border border-slate-800 rounded-xl p-6 shadow-2xl flex flex-col gap-8 items-center lg:items-stretch");
    $tarjeta
        .hijo($columnaIzquierda.build())
        .hijo(new ElementoBuilder("div").clase("hidden lg:block w-px bg-slate-900").build())
        .hijo($columnaDerecha.build());

    contenedor.appendChild($tarjeta.build());

    let unsubscribe = null;
    if (mision.estado === ESTADOS_MISION.EN_PROGRESO && tiempoRestante) {
        unsubscribe = tiempoRestante.suscribir(segundos => {
            const el = document.getElementById("contador-valor");
            if (el) el.textContent = `${segundos}s`;
        });
    }

    return { unsubscribe };
}

/* ============================================================
   ACTUALIZACIONES PARCIALES
   ============================================================ */
export function actualizarBotonIniciar(mision, puedeIniciar) {
    const boton = document.getElementById("btn-iniciar-mision");
    if (!boton) return;

    if (mision.estado !== ESTADOS_MISION.DISPONIBLE) {
        boton.disabled = true;
        boton.textContent = mision.estado;
        return;
    }
    boton.disabled = !puedeIniciar;
    boton.textContent = puedeIniciar ? TEXTOS_UI.iniciarMisionListo : TEXTOS_UI.iniciarMision;
}

/* ============================================================
   NOTIFICACIÓN
   ============================================================ */
export function notificar(texto, tipo = "INFO") {
    const color = TIPOS_NOTIFICACION[tipo] ?? TIPOS_NOTIFICACION.INFO;
    new ElementDom("mensaje-mision").texto(texto).clase(`${color} mt-2 min-h-[1rem]`, "replace");
}

export function limpiarNotificacion() {
    new ElementDom("mensaje-mision").texto("").clase("mt-2 min-h-[1rem]", "replace");
}
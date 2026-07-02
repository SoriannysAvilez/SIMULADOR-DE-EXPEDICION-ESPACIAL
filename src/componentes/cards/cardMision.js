import { ElementoBuilder } from '../../scripts/elementHtml.js';
import { obtenerInfoDificultad, obtenerColorEstado, TEXTOS_UI } from '../renderSelectMision.js';



export function crearTarjetaMision(mision) {
    const infoDificultad = obtenerInfoDificultad(mision.dificultad);
    const $tarjeta = new ElementoBuilder("li").clase("w-full max-w-md bg-slate-950/70 border border-slate-800 rounded-xl overflow-hidden shadow-lg cursor-pointer hover:border-cyan-500 transition-colors duration-200").atributo("data-mision-id", mision.id);
    const $imagen = new ElementoBuilder("img").clase("w-full h-36 object-cover").atributo("src", mision.imagen).atributo("alt", mision.nombre).atributo("loading", "lazy");
    const $filaSuperior = new ElementoBuilder("div").clase("flex justify-between items-center gap-2");
    const $nombre = new ElementoBuilder("h3").clase("text-sm font-bold text-white uppercase tracking-wide truncate").texto(mision.nombre);
    const $badge = new ElementoBuilder("span").clase(`text-[9px] font-bold px-2 py-0.5 rounded border tracking-wider shrink-0 ${infoDificultad.clase}`).texto(`● ${infoDificultad.texto.toUpperCase()}`);

    $filaSuperior.hijo($nombre.build()).hijo($badge.build());
    const $descripcion = new ElementoBuilder("p").clase("text-xs text-slate-400 line-clamp-2").texto(mision.descripcion);
    const $filaInferior = new ElementoBuilder("div").clase("flex justify-between items-center text-[10px] text-slate-500 tracking-wider font-medium");
    const $recompensa = new ElementoBuilder("span").texto(`${TEXTOS_UI.recompensa}: ${mision.recompensa} pts`);
    const $estado = new ElementoBuilder("span").clase(obtenerColorEstado(mision.estado)).texto(mision.estado);

    $filaInferior.hijo($recompensa.build()).hijo($estado.build());
    const $cuerpo = new ElementoBuilder("div").clase("p-4 flex flex-col gap-2");

    $cuerpo.hijo($filaSuperior.build()).hijo($descripcion.build()).hijo($filaInferior.build());
    $tarjeta.hijo($imagen.build()).hijo($cuerpo.build());
    return $tarjeta.build();
}
import { astronautas as astronautasData } from "../../data/astronautas.js";

export class Astronautas {
    listAstronautas = [];

    constructor() {
        this.listAstronautas = astronautasData;
    }
    generarIdHash(nombre) {
        return `${nombre.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
    }

    crearAstronauta(nombre, especialidad, descripcion, imagen) {
        const nuevoAstronauta = {
            id: this.generarIdHash(nombre),
            nombre,
            especialidad,
            experiencia: 0,
            energia: 100,
            salud: 100,
            estado: "Disponible",
            expediciones: 0,
            imagen: imagen || "https://photoaid.com/images/before-after/after/default.png",
            descripcion: descripcion || "Personal técnico integrado al panel de control."
        };
        this.listAstronautas.push(nuevoAstronauta);
        return nuevoAstronauta;
    }
    modificarAstronauta(id, dato) {
        const index = this.listAstronautas.findIndex(astronauta => astronauta.id === id);
        this.listAstronautas[index] = { ...this.listAstronautas[index], ...dato };
    }

    getListAstronautas() {
        return this.listAstronautas;
    }

    getAstronautaEspecialidad(especialidad) {
        return this.listAstronautas.filter(astronauta => astronauta.especialidad === especialidad);
    }

    setListAstronautas(listAstronautas) {
        this.listAstronautas = listAstronautas;
    }

    addAstronauta(astronauta) {
        this.listAstronautas.push(astronauta);
    }

    removeAstronauta(id) {
        if (!confirm("¿Deseas dar de baja a este astronauta?")) return;
        this.listAstronautas.splice(this.listAstronautas.findIndex(a => a.id === id), 1);
    }

    aumentarExperiencia(id, cantidad) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.experiencia = Math.min(100, (astro.experiencia || 0) + cantidad);
            astro.expediciones += 1;
        }
    }
    disminuirEnergia(id, cantidad) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.energia = Math.max(0, astro.energia - cantidad);
            if (astro.energia === 0) {
                astro.estado = "No Disponible";
            }
        }
    }

    recuperarEnergia(id, cantidad) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.energia = Math.min(100, astro.energia + cantidad);
        }
    }
    disminuirSalud(id, cantidad) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.salud = Math.max(0, astro.salud - cantidad);
            if (astro.salud === 0) astro.estado = "Incapacitado";
        }
    }

    recuperarSalud(id, cantidad) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.salud = Math.min(100, astro.salud + cantidad);
        }
    }

    cambiarEstado(id, nuevoEstado) {
        const astro = this.listAstronautas.find(a => a.id === id);
        if (astro) {
            astro.estado = nuevoEstado;
        }
    }



}

const astronautas = new Astronautas();
export default astronautas;


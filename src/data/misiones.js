export const misiones = [
  {
    "id": 1,
    "nombre": "Explorar Cráter Atlas",
    "descripcion": "Encontrar rocas",
    "dificultad": 3,
    "recompensa": 120,
    "tiempo": 5,
    "imagen": "https://cloudfront-eu-central-1.images.arcpublishing.com/prisaradio/S7QKQXPRGFKTBL6ITGESOJ32HQ.jpg",
    "requerimientos": { "combustible": 90, "oxigeno": 70, "astronautas": 4, "comida": 50, "energia": 40 },
    "consumo": { "astronautas": 2, "combustible": 90, "oxigeno": 70, "comida": 50, "energia": 40 },
    "especialidades": [// especialidades requeridas
      { "rol": "Ingeniero", "asignado": false },
      { "rol": "Médico", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" },
      { id: 2, nombre: "Alex", rol: "Médico" },
      { id: 3, nombre: "Alex", rol: "Científico" },
      { id: 4, nombre: "Alex", rol: "Piloto" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 2,
    "nombre": "Investigar Caverna Cristalina",
    "descripcion": "Recolectar cristales luminosos",
    "dificultad": 2,
    "recompensa": 95,
    "tiempo": 30,
    "imagen": "https://muyinteresante.okdiario.com/wp-content/uploads/sites/5/2023/03/07/6407609ec8f64.jpeg",
    "requerimientos": { "combustible": 65, "oxigeno": 55, "astronautas": 3, "comida": 40, "energia": 35 },
    "consumo": { "astronautas": 1, "combustible": 8, "oxigeno": 8, "comida": 8, "energia": 8 },
    "especialidades": [
      { "rol": "Científico", "asignado": false },
      { "rol": "Ingeniero", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 3,
    "nombre": "Extraer Minerales Raros",
    "descripcion": "Obtener muestras de mineral azul",
    "dificultad": 4,
    "recompensa": 150,
    "tiempo": 60,
    "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkNxkw1KoQICyJT6DnXvzPoT1ye0mRy24NA&s",
    "requerimientos": { "combustible": 100, "oxigeno": 80, "astronautas": 5, "comida": 60, "energia": 50 },
    "consumo": { "astronautas": 1, "combustible": 12, "oxigeno": 12, "comida": 12, "energia": 12 },
    "especialidades": [
      { "rol": "Ingeniero", "asignado": false },
      { "rol": "Piloto", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 4,
    "nombre": "Reparar Estación Relevo",
    "descripcion": "Restaurar comunicaciones orbitales",
    "dificultad": 3,
    "recompensa": 110,
    "tiempo": 50,
    "imagen": "https://www.mozaweb.com/es/mozaik3D/FOL/altalanos/urallomas/960.jpg",
    "requerimientos": { "combustible": 85, "oxigeno": 65, "astronautas": 4, "comida": 45, "energia": 55 },
    "consumo": { "astronautas": 1, "combustible": 9, "oxigeno": 9, "comida": 9, "energia": 9 },
    "especialidades": [
      { "rol": "Ingeniero", "asignado": false },
      { "rol": "Médico", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 5,
    "nombre": "Explorar Valle Sombrío",
    "descripcion": "Cartografiar terreno desconocido",
    "dificultad": 5,
    "recompensa": 200,
    "tiempo": 75,
    "imagen": "https://videocdn.cdnpk.net/videos/e440cb8d-21a1-5b03-9354-0a45e26ec7c2/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=6400561&w=740&q=80",
    "requerimientos": { "combustible": 120, "oxigeno": 100, "astronautas": 6, "comida": 70, "energia": 65 },
    "consumo": { "astronautas": 1, "combustible": 15, "oxigeno": 15, "comida": 15, "energia": 15 },
    "especialidades": [
      { "rol": "Piloto", "asignado": false },
      { "rol": "Médico", "asignado": false },
      { "rol": "Ingeniero", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ]
  },
  {
    "id": 6,
    "nombre": "Analizar Muestras Biológicas",
    "descripcion": "Estudiar bacterias alienígenas",
    "dificultad": 2,
    "recompensa": 90,
    "tiempo": 35,
    "imagen": "https://microbiometer.com/wp-content/uploads/2026/05/iStock-2235272349-1024x683.jpg",
    "requerimientos": { "combustible": 55, "oxigeno": 45, "astronautas": 3, "comida": 35, "energia": 30 },
    "consumo": { "astronautas": 1, "combustible": 7, "oxigeno": 7, "comida": 7, "energia": 7 },
    "especialidades": [
      { "rol": "Científico", "asignado": false },
      { "rol": "Médico", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 7,
    "nombre": "Rescatar Sonda Perdida",
    "descripcion": "Recuperar datos críticos",
    "dificultad": 4,
    "recompensa": 140,
    "tiempo": 65,
    "imagen": "https://s3.amazonaws.com/imagenespantv/noticia/2025/12/orig-1765559270943.jpg",
    "requerimientos": { "combustible": 95, "oxigeno": 75, "astronautas": 5, "comida": 55, "energia": 50 },
    "consumo": { "astronautas": 1, "combustible": 11, "oxigeno": 11, "comida": 11, "energia": 11 },
    "especialidades": [
      { "rol": "Piloto", "asignado": false },
      { "rol": "Ingeniero", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 8,
    "nombre": "Mapear Cueva Subterránea",
    "descripcion": "Generar planos tridimensionales",
    "dificultad": 3,
    "recompensa": 100,
    "tiempo": 55,
    "imagen": "https://imgmedia.larepublica.pe/1000x590/larepublica/original/2026/02/13/698fbac64dba32fec106402e.webp",
    "requerimientos": { "combustible": 75, "oxigeno": 60, "astronautas": 4, "comida": 45, "energia": 40 },
    "consumo": { "astronautas": 1, "combustible": 9, "oxigeno": 9, "comida": 9, "energia": 9 },
    "especialidades": [
      { "rol": "Científico", "asignado": false },
      { "rol": "Piloto", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 9,
    "nombre": "Instalar Paneles Solares",
    "descripcion": "Optimizar energía de la base",
    "dificultad": 2,
    "recompensa": 85,
    "tiempo": 25,
    "imagen": "https://www.factorenergia.com/wp-content/uploads/2023/03/AdobeStock_1272084889-1.jpeg",
    "requerimientos": { "combustible": 50, "oxigeno": 40, "astronautas": 3, "comida": 30, "energia": 60 },
    "consumo": { "astronautas": 1, "combustible": 6, "oxigeno": 6, "comida": 6, "energia": 6 },
    "especialidades": [
      { "rol": "Ingeniero", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 10,
    "nombre": "Investigar Señal Misteriosa",
    "descripcion": "Analizar transmisión desconocida",
    "dificultad": 5,
    "recompensa": 180,
    "tiempo": 80,
    "imagen": "https://media.es.wired.com/photos/6532c67f327575733a02488c/16:9/w_2560%2Cc_limit/rafaga%2520de%2520radio%2520universo.jpg",
    "requerimientos": { "combustible": 110, "oxigeno": 90, "astronautas": 5, "comida": 65, "energia": 70 },
    "consumo": { "astronautas": 1, "combustible": 14, "oxigeno": 14, "comida": 14, "energia": 14 },
    "especialidades": [
      { "rol": "Científico", "asignado": false },
      { "rol": "Ingeniero", "asignado": false },
      { "rol": "Médico", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ]
  },
  {
    "id": 11,
    "nombre": "Transportar Suministros",
    "descripcion": "Llevar carga a la base lunar",
    "dificultad": 1,
    "recompensa": 60,
    "tiempo": 20,
    "imagen": "https://www.shutterstock.com/shutterstock/videos/3694432009/thumb/6.jpg?ip=x480",
    "requerimientos": { "combustible": 40, "oxigeno": 30, "astronautas": 2, "comida": 25, "energia": 20 },
    "consumo": { "astronautas": 1, "combustible": 5, "oxigeno": 5, "comida": 5, "energia": 5 },
    "especialidades": [
      { "rol": "Piloto", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  },
  {
    "id": 12,
    "nombre": "Explorar Pico Estelar",
    "descripcion": "Recolectar datos geológicos",
    "dificultad": 4,
    "recompensa": 160,
    "tiempo": 70,
    "imagen": "https://img.magnific.com/foto-gratis/via-lactea-brilla-sobre-pico-montana-al-atardecer-generada-ia_188544-19863.jpg?semt=ais_hybrid&w=740&q=80",
    "requerimientos": { "combustible": 105, "oxigeno": 85, "astronautas": 5, "comida": 60, "energia": 55 },
    "consumo": { "astronautas": 1, "combustible": 13, "oxigeno": 13, "comida": 13, "energia": 13 },
    "especialidades": [
      { "rol": "Piloto", "asignado": false },
      { "rol": "Médico", "asignado": false },
      { "rol": "Ingeniero", "asignado": false }
    ],
    "listAstronautas": [
      { id: 1, nombre: "Alex", rol: "Ingeniero" }
    ],
    "estado": "Disponible"
  }
];

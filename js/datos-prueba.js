window.datosPrueba = {
  recursos: [
  {
    id: 1,
    nombre: "Circuito",
    franjas: ["07:00-07:55", "14:00-14:55", "18:00-18:55"]
  },
  {
    id: 2,
    nombre: "Spinning",
    franjas: ["09:00-09:55", "11:00-11:55", "17:00-17:55", "20:00-20:55"]
  },
  {
    id: 3,
    nombre: "Pilates",
    franjas: ["06:00-06:55", "09:00-09:55", "11:00-11:55", "17:00-17:55", "20:00-20:55"]
  }
  ],


  reservas: [
  { recurso: "1", fecha: fechaRelativa(2),  franja: "07:00-07:55", usuario: "1" },
  { recurso: "1", fecha: fechaRelativa(2),  franja: "14:00-14:55", usuario: "1" },

  { recurso: "1", fecha: fechaRelativa(10), franja: "07:00-07:55", usuario: "2" },
  { recurso: "1", fecha: fechaRelativa(10), franja: "18:00-18:55", usuario: "3" },

  { recurso: "1", fecha: fechaRelativa(2), franja: "07:00-07:55", usuario: "1" },
  { recurso: "1", fecha: fechaRelativa(2), franja: "14:00-14:55", usuario: "2" },
  { recurso: "1", fecha: fechaRelativa(2), franja: "18:00-18:55", usuario: "3" },

  { recurso: "1", fecha: fechaRelativa(27), franja: "14:00-14:55", usuario: "1" },

  { recurso: "1", fecha: fechaRelativa(15), franja: "07:00-07:55", usuario: "2" },
  { recurso: "1", fecha: fechaRelativa(15), franja: "14:00-14:55", usuario: "3" },
  { recurso: "1", fecha: fechaRelativa(15), franja: "18:00-18:55", usuario: "4" },

  { recurso: "2", fecha: fechaRelativa(10), franja: "09:00-09:55", usuario: "1" },

  { recurso: "2", fecha: fechaRelativa(18), franja: "11:00-11:55", usuario: "2" },
  { recurso: "2", fecha: fechaRelativa(18), franja: "20:00-20:55", usuario: "3" },

  { recurso: "2", fecha: fechaRelativa(3), franja: "09:00-09:55", usuario: "2" },
  { recurso: "2", fecha: fechaRelativa(3), franja: "11:00-11:55", usuario: "3" },
  { recurso: "2", fecha: fechaRelativa(3), franja: "17:00-17:55", usuario: "4" },
  { recurso: "2", fecha: fechaRelativa(3), franja: "20:00-20:55", usuario: "1" },

  { recurso: "2", fecha: fechaRelativa(10), franja: "09:00-09:55", usuario: "2" },
  { recurso: "2", fecha: fechaRelativa(10), franja: "11:00-11:55", usuario: "3" },
  { recurso: "2", fecha: fechaRelativa(10), franja: "17:00-17:55", usuario: "4" },
  { recurso: "2", fecha: fechaRelativa(10), franja: "20:00-20:55", usuario: "1" },

  { recurso: "3", fecha: fechaRelativa(12), franja: "09:00-09:55", usuario: "1" },
  { recurso: "3", fecha: fechaRelativa(12), franja: "17:00-17:55", usuario: "2" },

  { recurso: "3", fecha: fechaRelativa(4), franja: "06:00-06:55", usuario: "3" },
  { recurso: "3", fecha: fechaRelativa(4), franja: "09:00-09:55", usuario: "4" },
  { recurso: "3", fecha: fechaRelativa(4), franja: "11:00-11:55", usuario: "1" },
  { recurso: "3", fecha: fechaRelativa(4), franja: "17:00-17:55", usuario: "2" },
  { recurso: "3", fecha: fechaRelativa(4), franja: "20:00-20:55", usuario: "3" },

  { recurso: "3", fecha: fechaRelativa(25), franja: "06:00-06:55", usuario: "3" },
  { recurso: "3", fecha: fechaRelativa(25), franja: "09:00-09:55", usuario: "4" },
  { recurso: "3", fecha: fechaRelativa(25), franja: "11:00-11:55", usuario: "1" },
  { recurso: "3", fecha: fechaRelativa(25), franja: "17:00-17:55", usuario: "2" },
  { recurso: "3", fecha: fechaRelativa(25), franja: "20:00-20:55", usuario: "3" },
  ],


  fechasBloqueadas: [
  { mes: 0,  dia: 1,  nombre: "Año Nuevo" },
  { mes: 1,  dia: 20, nombre: "Cumple de la dueña" },
  { mes: 4,  dia: 1,  nombre: "Día del Trabajador" },
  { mes: 11, dia: 25, nombre: "Navidad" }
  ]
};


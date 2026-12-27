function fechaRelativa(diasDesdeHoy) {
  const D = new Date();
  D.setDate(D.getDate() + diasDesdeHoy);

  const y = D.getFullYear();
  const m = String(D.getMonth());
  const dia = String(D.getDate());
  return y + '-' + m + '-' + dia;
}

function ultimoDiaDelMes(anio, mes) {
  //Día cero del mes siguiente es lo mismo que último día de mes actual
  return new Date(anio, mes + 1, 0).getDate();
}

function diaSemana(anio, mes) {
  const D = new Date(anio, mes, 1);
  return (D.getDay() + 6) % 7;
}

function inicializarTablaEInputs() {
  imprimirCalendario(anioActual, mesActual, 1);

  document.getElementById("selectorMes").value = mesActual;
  document.getElementById("selectorAnio").value = anioActual;


  document.getElementById("selectorMes").addEventListener("change", () => {
    recargarTabla();
  });
  document.getElementById("selectorAnio").addEventListener("change", () => {
    recargarTabla();
  });
  document.getElementById("selectorClase").addEventListener("change", () => {
    recargarTabla();
  });
  document.getElementById("mesAnterior").addEventListener("click", () => {
    cambiarMes(-1);
  });
  document.getElementById("mesSiguiente").addEventListener("click", () => {
    cambiarMes(1);
  });
}

function recargarTabla() {
  //Limpiamos la tabla antes de reeescribirla
  document.getElementById("calendario").innerHTML = "";
  mesSeleccionado = document.getElementById("selectorMes").value;
  anioSeleccionado = document.getElementById("selectorAnio").value;
  claseSeleccionada = document.getElementById("selectorClase").value;

  imprimirCalendario(anioSeleccionado, mesSeleccionado, claseSeleccionada);
}

function cambiarMes(valor) {
  mesSeleccionado = document.getElementById("selectorMes").value;
  anioSeleccionado = document.getElementById("selectorAnio").value;

  mesSeleccionado = Number(mesSeleccionado) + valor;



  if (mesSeleccionado >= 11) {
    mesSeleccionado = 0;
    anioSeleccionado++;
  }

  if (mesSeleccionado < 0) {
    mesSeleccionado = 11;
    anioSeleccionado--;
  }

  document.getElementById("selectorMes").value = mesSeleccionado;
  document.getElementById("selectorAnio").value = anioSeleccionado;

  recargarTabla()
}

function generarCeldas(anio, mes, clase) {
  const totalDias = ultimoDiaDelMes(anio, mes);
  const anteriores = diaSemana(anio, mes);
  const celdas = [];
  const reservasPorFecha = new Map();

  //find permite que busquemos los recursos por id cuando se hace (r) => r.id === clase
  const recurso = window.datosPrueba.recursos.find(
    (r) => r.id === Number(clase)
  );



  window.datosPrueba.reservas.forEach((reserva) => {
    //Cantidad pregunta al mapa cuántas reservas existen para la <reserva.recurso-reserva.fecha> dada, si no encuentra esa entrada en el mapa, devuelve 0
    const cantidad = reservasPorFecha.get(reserva.recurso + "-" + reserva.fecha) ?? 0;
    //Una vez consultadas las reservas por recurso + día, incrementamos en 1 la cantidad de reservas para ese dia en concreto
    reservasPorFecha.set(reserva.recurso + "-" + reserva.fecha, cantidad + 1)
  });


  for (let i = 0; i < anteriores; i++) {
    celdas.push({ tipo: "vacia" });
  }

  for (let dia = 1; dia <= totalDias; dia++) {

    if (reservasPorFecha.get(clase + "-" + anio + "-" + mes + "-" + dia) >= recurso.franjas.length) {
      celdas.push({ tipo: "completo", dia: dia });
    }
    else {
      celdas.push({ tipo: "mes", dia: dia });
    }
  }

  while (celdas.length % 7 !== 0) {
    celdas.push({ tipo: "vacia" });
  }

  return celdas;
}
function imprimirCalendario(anio, mes, clase) {

  const celdas = generarCeldas(anio, mes, clase);
  const tbody = document.getElementById("calendario");

  const fechaHoy = new Date(anioActual, mesActual, diaActual);

  titulo.textContent = NOMBRES_MESES[mes] + '-' + anio;
  for (i = 0; i < celdas.length; i += 7) {
    const fila = document.createElement("tr");
    for (j = 0; j < 7; j++) {
      const celda = celdas[i + j];
      const td = document.createElement("td");

      if (celda.tipo === "vacia") {
        td.classList.add("dia-vacio", "bg-secondary");
        td.textContent = "";
      } else {
        td.classList.add("dia-normal");
        td.dataset.dia = celda.dia;
        td.dataset.anio = anio;
        td.dataset.mes = mes;
        td.textContent = celda.dia;
        // Crea la fecha de esta celda para compararla con el día de hoy.
        const fechaCelda = new Date(anio, mes, celda.dia);
        const esHoy = fechaCelda.getTime() === fechaHoy.getTime();
        const esFestivoCelda = esFestivo(celda.dia, mes);
        const esFinDeSemana = j > 4;
        const esDiaAnterior = fechaCelda < fechaHoy;
        const estaCompleto = celda.tipo === "completo";

        // Prioridad de colores: hoy, festivo, fin de semana, días anteriores, completo y día normal.
        if (esHoy) {
          td.classList.add("dia-actual");
          td.classList.add(esFinDeSemana ? "bg-secondary" : "bg-primary");
        } else if (esFestivoCelda) {
          td.classList.add("bg-secondary");
        } else if (esFinDeSemana) {
          td.classList.add("bg-secondary");
        } else if (esDiaAnterior) {
          td.classList.add("dia-anterior");
        } else if (estaCompleto) {
          td.classList.add("completo");
        }
        else {
          td.classList.add("bg-light-green");
        }
      }

      fila.appendChild(td);
    }
    tbody.appendChild(fila);
  }
}

function mostrarFranjasDisponibles(fecha, clase) {
  const recurso = window.datosPrueba.recursos.find(
    (r) => r.id === Number(clase)
  );

  const selector = document.getElementById("franjaReserva");
  selector.innerHTML = "";

  //recorremos las franjas del recurso
  for (let i = 0; i < recurso.franjas.length; i++) {
    const franja = recurso.franjas[i];
    let estaLibre = true;

    //recorremos todas las reservas y las comparamos con la franja del bucle i
    for( let j= 0; j<window.datosPrueba.reservas.length; j++){
      const reserva = window.datosPrueba.reservas[j];

      //Debe coincidir: clase, fecha y franja para que la franja sea considerada como ocupada
      if(reserva.recurso === String(clase) && reserva.fecha === fecha && reserva.franja === franja){
        estaLibre = false;
        break;
      }

    }

    //Si esta libre creamos una opcion y se la ponemos al 
    if (estaLibre){
      console.log(franja)
      const opcion = document.createElement("option");
      opcion.value = franja;
      opcion.textContent = franja;
      selector.appendChild(opcion);
    }

  }
}

function esFestivo(dia, mes) {
  let festivo = false;
  window.datosPrueba.fechasBloqueadas.forEach((fecha) => {
    if (fecha.dia === Number(dia) && fecha.mes === Number(mes)) {
      festivo = true;
    }
  });
  return festivo;
}

const NOMBRES_MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];
const hoy = new Date();
const anioActual = hoy.getFullYear();
const mesActual = hoy.getMonth();
const diaActual = hoy.getDate();
document.addEventListener("DOMContentLoaded", () => {
  const calendario = document.getElementById("calendario");
  const mensajeCalendario = document.getElementById("mensajeCalendario");

  if (!calendario) {
    return;
  }

  calendario.addEventListener("click", (evento) => {
    const dia = evento.target.closest("td.dia-normal");

    if (!dia || !calendario.contains(dia)) {
      return;
    }

    const numeroDia = Number(dia.dataset.dia);
    const anio = Number(dia.dataset.anio);
    const mes = Number(dia.dataset.mes);
    const fechaCelda = new Date(anio, mes, numeroDia);
    const fechaHoy = new Date(anioActual, mesActual, diaActual);

    let motivoNoReservable = "";
    if (esFestivo(numeroDia, mes)) {
      motivoNoReservable = "es un día festivo";
    } else if (dia.cellIndex > 4) {
      motivoNoReservable = "es fin de semana";
    } else if (fechaCelda < fechaHoy) {
      motivoNoReservable = "la fecha ya ha pasado";
    } else if (dia.classList.contains("completo")) {
      motivoNoReservable = "todas las franjas están reservadas";
    }

    if (motivoNoReservable) {
      mensajeCalendario.textContent =
        "No se puede reservar el día " + numeroDia + ": " + motivoNoReservable;
      mensajeCalendario.hidden = false;
      return;
    }

    //Coge todos los elementos .dia-seleccionado y les quita la clase .dia-seleccionado para que solo haya uno seleccionado
    calendario.querySelectorAll(".dia-seleccionado").forEach((diaSeleccionado) => {
      diaSeleccionado.classList.remove("dia-seleccionado");
    });

    //tras eliminar, pone la clase .dia-seleccionado en el td que acabamos de clicar
    dia.classList.add("dia-seleccionado");
    mensajeCalendario.textContent = "";
    mensajeCalendario.hidden = true;

    //Hacemos un cast con String para convertirlos en strings y así tener acceso a la funcion padStart, si no, no funciona al ponerle el valor al input fecha
    const mesFormateado = String(mes + 1).padStart(2, "0");
    const diaFormateado = String(numeroDia).padStart(2, "0");
    document.getElementById("fechaReserva").value =
      anio + "-" + mesFormateado + "-" + diaFormateado;

    console.log(
      "Día seleccionado: " + numeroDia + " de " +
      NOMBRES_MESES[mes] + " de " + anio
    );

    const clase = document.getElementById("selectorClase").value;
    mostrarFranjasDisponibles(anio + "-" + mes + "-" + numeroDia, clase);
  });

  calendario.addEventListener("mouseover", (evento) => {
    const dia = evento.target.closest("td.dia-normal");

    if (!dia || !calendario.contains(dia)) {
      return;
    }

    calendario.querySelectorAll(".dia-hover").forEach((diaResaltado) => {
      diaResaltado.classList.remove("dia-hover");
    });
    dia.classList.add("dia-hover");
  });

  calendario.addEventListener("mouseout", (evento) => {
    const dia = evento.target.closest("td.dia-normal");

    if (dia && !dia.contains(evento.relatedTarget)) {
      dia.classList.remove("dia-hover");
    }
  });
});

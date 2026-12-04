// Datos compartidos de las actividades

const catalogoCategoriasActividad = [
  {
    categoria: "Deporte",
    actividades: [
      { id: "futbol", nombre: "Fútbol", icono: "futbol.svg" },
      { id: "baloncesto", nombre: "Baloncesto", icono: "baloncesto.svg" },
      { id: "natacion", nombre: "Natación", icono: "nadar.svg" },
      { id: "padel", nombre: "Pádel / tenis", icono: "pael.svg" },
      { id: "gym", nombre: "Gym", icono: "gym.svg" },
      { id: "running", nombre: "Running", icono: "running.svg" },
      { id: "pilates-yoga", nombre: "Pilates / yoga", icono: "yoga.svg" },
    ],
  },
  {
    categoria: "Clases",
    actividades: [
      { id: "musica", nombre: "Música", icono: "musica.svg" },
      { id: "idiomas", nombre: "Idiomas", icono: "idiomas.svg", busqueda: ["inglés"] },
      { id: "baile", nombre: "Baile", icono: "baile.svg" },
      { id: "teatro", nombre: "Teatro", icono: "teatro.svg" },
      { id: "catequesis", nombre: "Catequesis", icono: "catequesis.svg" },
      { id: "dibujo", nombre: "Dibujo", icono: "dibujo.svg" },
      { id: "apoyo-escolar", nombre: "Apoyo escolar", icono: "tarea.svg" },
    ],
  },
  {
    categoria: "Salud",
    actividades: [
      { id: "medico", nombre: "Médico", icono: "medico.svg" },
      { id: "dentista", nombre: "Dentista", icono: "dentista.svg" },
      { id: "vacuna", nombre: "Vacuna", icono: "vacuna.svg" },
      { id: "terapia", nombre: "Terapia", icono: "terapia.svg" },
    ],
  },
  {
    categoria: "Colegio",
    actividades: [
      { id: "reunion", nombre: "Reunión / tutoría", icono: "reunion.svg" },
      { id: "excursion", nombre: "Excursión", icono: "excursion.svg" },
      { id: "festival", nombre: "Festival", icono: "festival.svg" },
      { id: "entrega-trabajo", nombre: "Entrega de trabajo", icono: "entrega.svg" },
      { id: "examen", nombre: "Examen", icono: "examen.svg" },
    ],
  },
  {
    categoria: "Familia y ocio",
    actividades: [
      { id: "cumple", nombre: "Cumpleaños", icono: "cumpleaños.svg" },
      { id: "celebracion", nombre: "Celebración", icono: "celebración.svg" },
    ],
  },
  {
    categoria: "Cuidado personal",
    actividades: [
      { id: "peluqueria", nombre: "Peluquería", icono: "peluqueria.svg" },
      { id: "estetica", nombre: "Estética", icono: "estetica.svg" },
    ],
  },
  {
    categoria: "Otra actividad",
    actividades: [
      { id: "personalizada", nombre: "Personalizada", icono: "personalizado.svg" },
    ],
  },
];

const rutaIconosActividades = "Branding/iconos/SVG/";
const catalogoPlanoActividades = catalogoCategoriasActividad.flatMap(function (grupo) {
  return grupo.actividades;
});

const rutasIconosActividades = Object.fromEntries(
  catalogoPlanoActividades.map(function (actividad) {
    return [actividad.id, `${rutaIconosActividades}${encodeURIComponent(actividad.icono)}`];
  })
);

const nombresActividades = Object.fromEntries(
  catalogoPlanoActividades.map(function (actividad) {
    return [actividad.id, actividad.nombre];
  })
);

// Conserva la lectura de las actividades antiguas guardadas como «ingles».
rutasIconosActividades.ingles = rutasIconosActividades.idiomas;
nombresActividades.ingles = "Idiomas";

function obtenerNombreActividad(actividad) {
  if (actividad.actividad === "personalizada") {
    return actividad.nombrePersonalizado || "Actividad personalizada";
  }

  return nombresActividades[actividad.actividad] || "Actividad";
}

// Estos datos se cargan desde Supabase después de iniciar sesión.
const actividades = [];

let idActividadSeleccionada = null;
let origenFichaActividad = "inicio";
let fechaOcurrenciaFichaActividad = null;

const fechaActual = new Date();
const anoActual = fechaActual.getFullYear();
const mesActual = String(fechaActual.getMonth() + 1).padStart(2, "0");
const diaActual = String(fechaActual.getDate()).padStart(2, "0");

const nombresDiasSemana = [
  "domingo",
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
  "sabado",
];

// Elementos de la agenda de hoy

const numeroPlanesHoy = document.querySelector("#numero-planes-hoy");
const mensajeSinPlanes = document.querySelector("#mensaje-sin-planes");
const listaActividadesHoy = document.querySelector("#lista-actividades-hoy");
const diasCalendarioHorizontal = document.querySelector("#dias-calendario-horizontal");
const tituloPlanesHoy = document.querySelector("#titulo-planes-hoy");
const carruselPlanesDias = document.querySelector("#carrusel-planes-dias");
const tituloDiaAnterior = document.querySelector("#titulo-dia-anterior");
const numeroPlanesDiaAnterior = document.querySelector("#numero-planes-dia-anterior");
const mensajeSinPlanesAnterior = document.querySelector("#mensaje-sin-planes-anterior");
const listaActividadesAnterior = document.querySelector("#lista-actividades-anterior");
const tituloDiaSiguiente = document.querySelector("#titulo-dia-siguiente");
const numeroPlanesDiaSiguiente = document.querySelector("#numero-planes-dia-siguiente");
const mensajeSinPlanesSiguiente = document.querySelector("#mensaje-sin-planes-siguiente");
const listaActividadesSiguiente = document.querySelector("#lista-actividades-siguiente");

let fechaAgendaSeleccionada = new Date();
fechaAgendaSeleccionada.setHours(0, 0, 0, 0);

// Elementos de la ficha de actividad

const fichaActividad = document.querySelector("#ficha-actividad");
const contenidoFichaActividad = document.querySelector("#contenido-ficha-actividad");
const mensajePermisoActividad = document.querySelector("#mensaje-permiso-actividad");
const botonVolverActividad = document.querySelector("#boton-volver-actividad");
const botonEditarActividad = document.querySelector("#boton-editar-actividad");
const botonEliminarActividad = document.querySelector("#boton-eliminar-actividad");

function obtenerUltimoDiaDelMes(ano, mes) {
  return new Date(ano, mes, 0).getDate();
}

function convertirFechaAFormatoInput(fecha) {
  const ano = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function convertirTextoEnFecha(fecha) {
  const partesFecha = fecha.split("-");

  return new Date(
    Number(partesFecha[0]),
    Number(partesFecha[1]) - 1,
    Number(partesFecha[2])
  );
}

function actividadOcurreEnFecha(actividad, fechaConsultada) {
  const fechaConsultadaFormatoInput = convertirFechaAFormatoInput(fechaConsultada);

  if (actividad.fecha > fechaConsultadaFormatoInput) {
    return false;
  }

  if (actividad.recurrencia === "puntual") {
    return actividad.fecha === fechaConsultadaFormatoInput;
  }

  if (actividad.recurrencia === "semanal") {
    const nombreDia = nombresDiasSemana[fechaConsultada.getDay()];
    return (actividad.dias || []).includes(nombreDia);
  }

  if (actividad.recurrencia === "mensual") {
    const numeroDiaActividad = Number(actividad.fecha.split("-")[2]);
    const ultimoDiaMes = obtenerUltimoDiaDelMes(
      fechaConsultada.getFullYear(),
      fechaConsultada.getMonth() + 1
    );
    const diaActividadEsteMes = Math.min(numeroDiaActividad, ultimoDiaMes);

    return diaActividadEsteMes === fechaConsultada.getDate();
  }

  if (actividad.recurrencia === "anual") {
    const partesFechaActividad = actividad.fecha.split("-");
    const mesActividad = Number(partesFechaActividad[1]);
    const numeroDiaActividad = Number(partesFechaActividad[2]);
    const mesConsultado = fechaConsultada.getMonth() + 1;

    if (mesActividad !== mesConsultado) {
      return false;
    }

    const ultimoDiaMes = obtenerUltimoDiaDelMes(
      fechaConsultada.getFullYear(),
      mesConsultado
    );
    const diaActividadEsteAno = Math.min(numeroDiaActividad, ultimoDiaMes);

    return diaActividadEsteAno === fechaConsultada.getDate();
  }

  return false;
}

function obtenerProximaFechaActividad(actividad) {
  const ahora = new Date();
  const horaActual =
    `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;
  const hoy = new Date(ahora);
  hoy.setHours(0, 0, 0, 0);

  let fechaBuscada = new Date(hoy);
  const fechaInicio = convertirTextoEnFecha(actividad.fecha);

  if (fechaInicio > fechaBuscada) {
    fechaBuscada = fechaInicio;
  }

  for (let diasRevisados = 0; diasRevisados <= 370; diasRevisados++) {
    if (actividadOcurreEnFecha(actividad, fechaBuscada)) {
      const esHoy = convertirFechaAFormatoInput(fechaBuscada) === convertirFechaAFormatoInput(hoy);
      const yaHaPasado = esHoy && actividad.hora < horaActual;

      if (!yaHaPasado) {
        return new Date(fechaBuscada);
      }
    }

    fechaBuscada.setDate(fechaBuscada.getDate() + 1);
  }

  return null;
}

function obtenerActividadesDeFecha(fecha) {
  return actividades.filter(function (actividad) {
    return actividadOcurreEnFecha(actividad, fecha);
  });
}

function actividadYaHaPasadoEnFecha(actividad, fecha) {
  if (!actividad.hora) {
    return false;
  }

  const fechaSeleccionada = new Date(fecha);
  fechaSeleccionada.setHours(0, 0, 0, 0);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (fechaSeleccionada < hoy) {
    return true;
  }

  if (fechaSeleccionada > hoy) {
    return false;
  }

  const ahora = new Date();
  const horaActual =
    `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;

  return actividad.hora < horaActual;
}

function esMismoDia(fechaA, fechaB) {
  return convertirFechaAFormatoInput(fechaA) === convertirFechaAFormatoInput(fechaB);
}

function renderizarCalendarioHorizontal() {
  if (!diasCalendarioHorizontal) {
    return;
  }

  diasCalendarioHorizontal.replaceChildren();

  const inicioSemana = new Date(fechaAgendaSeleccionada);
  const diasDesdeLunes = (inicioSemana.getDay() + 6) % 7;
  inicioSemana.setDate(inicioSemana.getDate() - diasDesdeLunes);

  for (let indiceDia = 0; indiceDia < 7; indiceDia++) {
    const fechaDia = new Date(inicioSemana);
    fechaDia.setDate(inicioSemana.getDate() + indiceDia);

    const botonDia = document.createElement("button");
    botonDia.type = "button";
    botonDia.className = "boton-dia-calendario-horizontal";
    botonDia.setAttribute("aria-pressed", String(esMismoDia(fechaDia, fechaAgendaSeleccionada)));
    botonDia.setAttribute(
      "aria-label",
      fechaDia.toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    );

    if (esMismoDia(fechaDia, fechaAgendaSeleccionada)) {
      botonDia.classList.add("dia-calendario-horizontal-seleccionado");
    }

    const nombreDia = document.createElement("span");
    nombreDia.className = "nombre-dia-calendario-horizontal";
    nombreDia.textContent = fechaDia
      .toLocaleDateString("es-ES", { weekday: "short" })
      .replace(".", "");

    const numeroDia = document.createElement("span");
    numeroDia.className = "numero-dia-calendario-horizontal";
    numeroDia.textContent = String(fechaDia.getDate());

    botonDia.append(nombreDia, numeroDia);
    botonDia.addEventListener("click", function () {
      fechaAgendaSeleccionada = new Date(fechaDia);
      fechaAgendaSeleccionada.setHours(0, 0, 0, 0);
      renderizarCalendarioHorizontal();
      renderizarActividadesDeHoy();
    });

    diasCalendarioHorizontal.append(botonDia);
  }
}

function actualizarTituloPlanesHoy() {
  if (!tituloPlanesHoy) {
    return;
  }

  const hoy = new Date();
  let titulo = "Hoy";

  if (!esMismoDia(fechaAgendaSeleccionada, hoy)) {
    titulo = fechaAgendaSeleccionada.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
    });
    titulo = titulo.charAt(0).toLocaleUpperCase("es-ES") + titulo.slice(1);
  }

  tituloPlanesHoy.textContent = titulo;
}

function formatearFechaActividad(fecha) {
  if (!fecha) {
    return "Fecha no disponible";
  }

  const partesFecha = fecha.split("-");

  const ano = Number(partesFecha[0]);
  const mes = Number(partesFecha[1]) - 1;
  const dia = Number(partesFecha[2]);

  const fechaCompleta = new Date(ano, mes, dia);

  return fechaCompleta.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function crearDatoFichaActividad(etiqueta, texto, clase) {
  const datoFichaActividad = document.createElement("div");
  datoFichaActividad.classList.add("dato-ficha-actividad", clase);

  const etiquetaDatoActividad = document.createElement("dt");
  etiquetaDatoActividad.textContent = etiqueta;

  const textoDatoActividad = document.createElement("dd");
  textoDatoActividad.textContent = texto;

  datoFichaActividad.append(
    etiquetaDatoActividad,
    textoDatoActividad
  );

  return datoFichaActividad;
}

function obtenerTextoAvisoActividad(actividad) {
  if (actividad.aviso === "una-hora-antes") {
    return "Aviso 1 hora antes";
  }

  if (actividad.aviso === "un-dia-antes") {
    return "Aviso 1 día antes";
  }

  if (actividad.aviso === "hora-concreta") {
    return `Aviso a las ${actividad.horaAviso}`;
  }

  return "Sin aviso";
}

function puedeBorrarActividadActual(actividad) {
  const persona = personas.find((item) => item.id === actividad.personaId);
  if (!persona || !usuarioActualId) return false;

  if (persona.tipoPersona === "menor") {
    return actividad.creadaPor === null || actividad.creadaPor === usuarioActualId;
  }

  if (persona.usuarioId === usuarioActualId) {
    return actividad.creadaPor === null || actividad.creadaPor === usuarioActualId;
  }

  const familiaPersona = familiasUsuario.find((familia) => familia.id === persona.familiaId);

  return persona.usuarioId === null
    && familiaPersona?.rol === "propietaria"
    && (actividad.creadaPor === null || actividad.creadaPor === usuarioActualId);
}

function puedeEditarActividadActual(actividad) {
  if (puedeBorrarActividadActual(actividad)) return true;

  return actividad.visibilidad === "compartida"
    && actividad.creadaPor !== null
    && autoresEditablesPorUsuario.has(actividad.creadaPor);
}

function abrirFichaActividad(
  idActividad,
  nuevoOrigen,
  guardarEnHistorial = true,
  fechaOcurrencia = null
) {
  const actividadSeleccionada = actividades.find(function (actividad) {
    return actividad.id === idActividad;
  });

  if (!actividadSeleccionada) {
    return;
  }

  const personaActividad = personas.find(function (persona) {
    return persona.id === actividadSeleccionada.personaId;
  });

  if (!personaActividad) {
    return;
  }

  if (nuevoOrigen) {
    origenFichaActividad = nuevoOrigen;
  }

  idActividadSeleccionada = idActividad;
  const puedeEditar = puedeEditarActividadActual(actividadSeleccionada);
  const puedeBorrar = puedeBorrarActividadActual(actividadSeleccionada);
  botonEditarActividad.hidden = !puedeEditar;
  mensajePermisoActividad.hidden = puedeEditar;
  if (puedeEditar && !puedeBorrar) {
    mensajePermisoActividad.textContent = "Puedes editar este plan compartido. Solo quien lo creó puede eliminarlo.";
    mensajePermisoActividad.hidden = false;
  } else if (!puedeEditar) {
    mensajePermisoActividad.textContent = "Puedes consultar este plan, pero solo quien lo creó puede editarlo o eliminarlo.";
  }
  fechaOcurrenciaFichaActividad = fechaOcurrencia;
  contenidoFichaActividad.replaceChildren();
  contenidoFichaActividad.style.setProperty(
    "--color-persona",
    personaActividad.color
  );

  const cabeceraFichaActividad = document.createElement("div");
  cabeceraFichaActividad.classList.add("cabecera-ficha-actividad");

  const tituloFichaActividad = document.createElement("div");
  tituloFichaActividad.classList.add("titulo-ficha-actividad");

  const iconoFichaActividad = document.createElement("div");
  iconoFichaActividad.classList.add("icono-ficha-actividad");

  const imagenFichaActividad = document.createElement("img");
  imagenFichaActividad.src = rutasIconosActividades[actividadSeleccionada.actividad];
  imagenFichaActividad.alt = "";

  iconoFichaActividad.append(imagenFichaActividad);

  const nombreFichaActividad = document.createElement("h2");
  nombreFichaActividad.textContent = obtenerNombreActividad(actividadSeleccionada);

  const personaFichaActividad = document.createElement("p");
  personaFichaActividad.classList.add("persona-ficha-actividad");
  personaFichaActividad.textContent = personaActividad.nombre;

  tituloFichaActividad.append(
    nombreFichaActividad,
    personaFichaActividad
  );

  cabeceraFichaActividad.append(
    iconoFichaActividad,
    tituloFichaActividad
  );

  const horarioFichaActividad = document.createElement("dl");
  horarioFichaActividad.classList.add("horario-ficha-actividad");

  const fechaParaMostrar =
    fechaOcurrenciaFichaActividad || actividadSeleccionada.fecha;

  const fechaFichaActividad = crearDatoFichaActividad(
    "Fecha",
    formatearFechaActividad(fechaParaMostrar),
    "fecha-ficha-actividad"
  );

  const horaFichaActividad = crearDatoFichaActividad(
    "Horario",
    actividadSeleccionada.horaFin
      ? `${actividadSeleccionada.hora}–${actividadSeleccionada.horaFin}`
      : actividadSeleccionada.hora,
    "hora-ficha-actividad"
  );

  let textoRecurrencia;

  if (actividadSeleccionada.recurrencia === "semanal") {
    const diasBonitos = actividadSeleccionada.dias.map(function (dia) {
      return dia.charAt(0).toUpperCase() + dia.slice(1);
    });

    textoRecurrencia = `Semanal · ${diasBonitos.join(", ")}`;
  } else if (actividadSeleccionada.recurrencia === "mensual") {
    textoRecurrencia = "Mensual";
  } else if (actividadSeleccionada.recurrencia === "anual") {
    textoRecurrencia = "Anual";
  } else {
    textoRecurrencia = "Puntual";
  }

  const recurrenciaFichaActividad = crearDatoFichaActividad(
    "Se repite",
    textoRecurrencia,
    "recurrencia-ficha-actividad"
  );

  const avisoFichaActividad = crearDatoFichaActividad(
    "Aviso",
    obtenerTextoAvisoActividad(actividadSeleccionada),
    "aviso-ficha-actividad"
  );

  horarioFichaActividad.append(
    fechaFichaActividad,
    horaFichaActividad,
    recurrenciaFichaActividad,
    avisoFichaActividad
  );

  contenidoFichaActividad.append(
    cabeceraFichaActividad,
    horarioFichaActividad
  );

  if (actividadSeleccionada.recordatorio?.trim()) {
    const recordatorioFichaActividad = crearDatoFichaActividad(
      "Notas",
      actividadSeleccionada.recordatorio,
      "recordatorio-ficha-actividad"
    );

    horarioFichaActividad.append(recordatorioFichaActividad);
  }

  pantallaInicio.hidden = true;
  cerrarPanelPersona();
  pantallaPersonasDesdeApp.hidden = true;
  fichaPersona.hidden = true;
  fichaActividad.hidden = false;

  if (guardarEnHistorial) {
    registrarPantalla("actividad", {
      idActividad: idActividad,
      origen: origenFichaActividad,
      fechaOcurrencia: fechaOcurrenciaFichaActividad,
    });
  }
}

function volverDesdeActividad() {
  history.back();
}

function crearTarjetaActividad(actividad, fechaActividad) {
  const personaActividad = personas.find(function (persona) {
    return persona.id === actividad.personaId;
  });

  if (!personaActividad) {
    return null;
  }

  const tarjetaActividad = document.createElement("button");
  tarjetaActividad.type = "button";
  tarjetaActividad.classList.add("tarjeta-actividad");

  const actividadHaPasado = actividadYaHaPasadoEnFecha(actividad, fechaActividad);
  if (actividadHaPasado) {
    tarjetaActividad.classList.add("tarjeta-actividad-pasada");
  }

  tarjetaActividad.addEventListener("click", function () {
    abrirFichaActividad(
      actividad.id,
      "inicio",
      true,
      convertirFechaAFormatoInput(fechaActividad)
    );
  });

  const bloqueHora = document.createElement("div");
  bloqueHora.classList.add("bloque-hora-actividad");

  const horaActividad = document.createElement("time");
  horaActividad.classList.add("hora-actividad");
  horaActividad.dateTime = actividad.hora;
  horaActividad.textContent = actividad.horaFin
    ? `${actividad.hora}–${actividad.horaFin}`
    : actividad.hora;

  const nombrePersonaActividad = document.createElement("span");
  nombrePersonaActividad.classList.add("nombre-persona-actividad");
  nombrePersonaActividad.textContent = personaActividad.nombre;
  bloqueHora.append(horaActividad, nombrePersonaActividad);

  const separadorActividad = document.createElement("div");
  separadorActividad.classList.add("separador-actividad");

  const contenedorIconoActividad = document.createElement("div");
  contenedorIconoActividad.classList.add("icono-actividad");
  contenedorIconoActividad.style.backgroundColor = personaActividad.color;

  const iconoActividad = document.createElement("img");
  iconoActividad.src = rutasIconosActividades[actividad.actividad];
  iconoActividad.alt = "";
  contenedorIconoActividad.append(iconoActividad);

  const informacionActividad = document.createElement("div");
  informacionActividad.classList.add("informacion-actividad");

  const tituloActividad = document.createElement("h3");
  tituloActividad.textContent = obtenerNombreActividad(actividad);
  informacionActividad.append(tituloActividad);

  if (actividad.recordatorio !== "") {
    const recordatorioActividad = document.createElement("p");
    recordatorioActividad.textContent = actividad.recordatorio;
    informacionActividad.append(recordatorioActividad);
  }

  tarjetaActividad.append(
    bloqueHora,
    separadorActividad,
    contenedorIconoActividad,
    informacionActividad
  );

  return tarjetaActividad;
}

function renderizarContenidoDia(fecha, lista, mensaje) {
  const actividadesDelDia = obtenerActividadesDeFecha(fecha);
  lista.replaceChildren();
  mensaje.hidden = actividadesDelDia.length !== 0;

  actividadesDelDia.sort(function (primeraActividad, segundaActividad) {
    const primeraHaPasado = actividadYaHaPasadoEnFecha(primeraActividad, fecha);
    const segundaHaPasado = actividadYaHaPasadoEnFecha(segundaActividad, fecha);

    if (primeraHaPasado !== segundaHaPasado) {
      return primeraHaPasado ? 1 : -1;
    }

    return primeraActividad.hora.localeCompare(segundaActividad.hora);
  });

  const hayActividadesPasadas = actividadesDelDia.some(function (actividad) {
    return actividadYaHaPasadoEnFecha(actividad, fecha);
  });
  let grupoMostrado = null;

  for (const actividad of actividadesDelDia) {
    const actividadHaPasado = actividadYaHaPasadoEnFecha(actividad, fecha);
    const grupoActividad = actividadHaPasado ? "pasadas" : "proximas";

    if (hayActividadesPasadas && grupoActividad !== grupoMostrado) {
      const tituloGrupo = document.createElement("p");
      tituloGrupo.classList.add("titulo-grupo-actividades");
      tituloGrupo.textContent = actividadHaPasado ? "Ya han pasado" : "Próximos planes";

      if (actividadHaPasado) {
        tituloGrupo.classList.add("titulo-actividades-pasadas");
      }

      lista.append(tituloGrupo);
      grupoMostrado = grupoActividad;
    }

    const tarjetaActividad = crearTarjetaActividad(actividad, fecha);
    if (tarjetaActividad) {
      lista.append(tarjetaActividad);
    }
  }

  return actividadesDelDia.length;
}

function textoContadorPlanes(cantidad) {
  return cantidad === 1 ? "1 Plan" : `${cantidad} Planes`;
}

function renderizarActividadesDeHoy() {
  actualizarTituloPlanesHoy();

  const fechaDiaAnterior = new Date(fechaAgendaSeleccionada);
  fechaDiaAnterior.setDate(fechaDiaAnterior.getDate() - 1);
  const fechaDiaSiguiente = new Date(fechaAgendaSeleccionada);
  fechaDiaSiguiente.setDate(fechaDiaSiguiente.getDate() + 1);

  const cantidadPlanesAnterior = renderizarContenidoDia(
    fechaDiaAnterior,
    listaActividadesAnterior,
    mensajeSinPlanesAnterior
  );
  const cantidadPlanesHoy = renderizarContenidoDia(
    fechaAgendaSeleccionada,
    listaActividadesHoy,
    mensajeSinPlanes
  );
  const cantidadPlanesSiguiente = renderizarContenidoDia(
    fechaDiaSiguiente,
    listaActividadesSiguiente,
    mensajeSinPlanesSiguiente
  );

  numeroPlanesDiaAnterior.textContent = textoContadorPlanes(cantidadPlanesAnterior);
  numeroPlanesHoy.textContent = textoContadorPlanes(cantidadPlanesHoy);
  numeroPlanesDiaSiguiente.textContent = textoContadorPlanes(cantidadPlanesSiguiente);

  const textoFechaAnterior = fechaDiaAnterior.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
  });
  tituloDiaAnterior.textContent = esMismoDia(fechaAgendaSeleccionada, new Date())
    ? "Ayer"
    : textoFechaAnterior.charAt(0).toLocaleUpperCase("es-ES") + textoFechaAnterior.slice(1);
  mensajeSinPlanesAnterior.textContent = "No hay planes para este día.";

  if (esMismoDia(fechaAgendaSeleccionada, new Date())) {
    mensajeSinPlanes.textContent = "Todavía no hay planes. Cuando añadas una actividad, aparecerá aquí.";
    tituloDiaSiguiente.textContent = "Mañana";
    mensajeSinPlanesSiguiente.textContent = "Mañana está despejado.";
  } else {
    mensajeSinPlanes.textContent = "Todavía no hay planes para este día.";
    const textoFechaSiguiente = fechaDiaSiguiente.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
    });
    tituloDiaSiguiente.textContent = textoFechaSiguiente.charAt(0).toLocaleUpperCase("es-ES")
      + textoFechaSiguiente.slice(1);
    mensajeSinPlanesSiguiente.textContent = "No hay planes para este día.";
  }

  if (carruselPlanesDias) {
    const tarjetaAnterior = carruselPlanesDias.children[0];
    const tarjetaActual = carruselPlanesDias.children[1];
    carruselPlanesDias.scrollLeft = tarjetaActual.offsetLeft - tarjetaAnterior.offsetLeft;
  }
}

carruselPlanesDias?.addEventListener("scrollend", function () {
  const tarjetas = [...carruselPlanesDias.children];
  const centroVisible = carruselPlanesDias.scrollLeft + carruselPlanesDias.clientWidth / 2;
  const indiceMasCercano = tarjetas.reduce((mejorIndice, tarjeta, indice) => {
    const centroTarjeta = tarjeta.offsetLeft - tarjetas[0].offsetLeft + tarjeta.offsetWidth / 2;
    const centroMejor = tarjetas[mejorIndice].offsetLeft - tarjetas[0].offsetLeft
      + tarjetas[mejorIndice].offsetWidth / 2;
    return Math.abs(centroTarjeta - centroVisible) < Math.abs(centroMejor - centroVisible)
      ? indice : mejorIndice;
  }, 1);

  const diferenciaDias = indiceMasCercano - 1;
  if (diferenciaDias === 0) return;

  fechaAgendaSeleccionada.setDate(fechaAgendaSeleccionada.getDate() + diferenciaDias);
  renderizarCalendarioHorizontal();
  renderizarActividadesDeHoy();
});

function eliminarActividadSeleccionada() {
  if (idActividadEnEdicion === null) return;
  const indiceActividad = actividades.findIndex(function (actividad) {
    return actividad.id === idActividadEnEdicion;
  });

  if (indiceActividad === -1) {
    return;
  }

  const actividadSeleccionada = actividades[indiceActividad];
  if (!puedeBorrarActividadActual(actividadSeleccionada)) {
    mostrarAviso("No puedes eliminar este plan", "Solo quien creó esta actividad puede eliminarla.");
    return;
  }
  const nombreActividad = obtenerNombreActividad(actividadSeleccionada);

  abrirConfirmacion(
    "Eliminar actividad",
    `¿Quieres eliminar ${nombreActividad}? Esta acción no se puede deshacer.`,
    async function () {
      const { data, error } = await clienteSupabase
        .from("actividades")
        .delete()
        .eq("id", actividadSeleccionada.id)
        .select("id");

      if (error) {
        console.log("No se pudo eliminar la actividad:", error);
        registrarErrorApp("Eliminar actividad", error);
        mostrarAviso("No se pudo eliminar", "Ha ocurrido un problema al eliminar la actividad. Inténtalo otra vez.");
        return;
      }

      if (data.length === 0) {
        mostrarAviso(
          "No se pudo eliminar",
          "Solo quien creó esta actividad puede eliminarla. La actividad sigue guardada."
        );
        return;
      }

      cerrarEmergenteNuevaActividad();
      idActividadEnEdicion = null;
      actividades.splice(indiceActividad, 1);

      renderizarActividadesDeHoy();
      mostrarMes();
      volverDesdeActividad();
    }
  );
}


botonVolverActividad.addEventListener("click", volverDesdeActividad);
botonEliminarActividad.addEventListener("click", eliminarActividadSeleccionada);

renderizarCalendarioHorizontal();
renderizarActividadesDeHoy();
setInterval(renderizarActividadesDeHoy, 60000);

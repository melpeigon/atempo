// Elementos del calendario

const pantallaCalendario = document.querySelector("#pantalla-calendario");
const tituloMesCalendario = document.querySelector("#mes-calendario");
const anoCalendario = document.querySelector("#ano-calendario");
const cuadriculaCalendario = document.querySelector("#cuadricula-calendario");
const botonMesAnterior = document.querySelector("#boton-mes-anterior");
const botonMesSiguiente = document.querySelector("#boton-mes-siguiente");
const seccionActividadesDia = document.querySelector("#actividades-dia-calendario");
const tituloActividadesDia = document.querySelector("#titulo-actividades-dia");
const numeroActividadesDia = document.querySelector("#numero-actividades-dia");
const listaActividadesDia = document.querySelector("#lista-actividades-dia");
const botonAnadirActividadDia = document.querySelector("#boton-anadir-actividad-dia");
botonAnadirActividadDia.disabled = false;
const mensajeInicialCalendario = document.querySelector("#mensaje-inicial-calendario");
const fondoPanelDia = document.querySelector("#fondo-panel-dia");
const cabeceraPanelDia = document.querySelector("#cabecera-panel-dia");
const asaPanelDia = document.querySelector("#asa-panel-dia");
let estadoPaginaPanelDia = null;
let temporizadorPanelDia = null;
let arrastrePanelDia = null;
let ignorarToquePanelHasta = 0;

function abrirPanelDia() {
  clearTimeout(temporizadorPanelDia);
  if (!estadoPaginaPanelDia) {
    const propiedades = ["position", "top", "left", "right", "width", "overflow"];
    const fondo = [...pantallaCalendario.querySelectorAll(
      ".cabecera-calendario, .navegacion-calendario, .cuerpo-calendario, .mensaje-inicial-calendario"
    )];
    estadoPaginaPanelDia = {
      x: window.scrollX,
      y: window.scrollY,
      estilos: Object.fromEntries(propiedades.map(nombre => [nombre, document.body.style[nombre]])),
      foco: cuadriculaCalendario.querySelector(".dia-calendario-seleccionado"),
      fondo: fondo.map(elemento => [elemento, elemento.inert]),
    };
    Object.assign(document.body.style, {
      position: "fixed", top: `-${estadoPaginaPanelDia.y}px`,
      left: "0", right: "0", width: "100%", overflow: "hidden",
    });
    fondo.forEach(elemento => { elemento.inert = true; });
  }
  arrastrePanelDia = null;
  seccionActividadesDia.style.removeProperty("--arrastre-panel-dia");
  seccionActividadesDia.classList.remove("panel-dia-cerrando", "panel-dia-arrastrando");
  fondoPanelDia.hidden = false;
  seccionActividadesDia.hidden = false;
  // Establece la posición inicial antes de animar la entrada.
  void seccionActividadesDia.offsetHeight;
  seccionActividadesDia.classList.add("panel-dia-abierto");
  listaActividadesDia.scrollTop = 0;
  asaPanelDia.focus({ preventScroll: true });
}

function cerrarPanelDia({ inmediato = false, devolverFoco = true } = {}) {
  clearTimeout(temporizadorPanelDia);
  arrastrePanelDia = null;
  seccionActividadesDia.classList.remove("panel-dia-abierto", "panel-dia-arrastrando");
  seccionActividadesDia.style.removeProperty("--arrastre-panel-dia");
  fondoPanelDia.hidden = true;
  if (estadoPaginaPanelDia) {
    const estado = estadoPaginaPanelDia;
    estadoPaginaPanelDia = null;
    Object.assign(document.body.style, estado.estilos);
    estado.fondo.forEach(([elemento, inert]) => { elemento.inert = inert; });
    window.scrollTo({ left: estado.x, top: estado.y, behavior: "instant" });
    if (devolverFoco && !pantallaCalendario.hidden) {
      estado.foco?.focus({ preventScroll: true });
    }
  }
  const finalizar = () => {
    seccionActividadesDia.hidden = true;
    seccionActividadesDia.classList.remove("panel-dia-cerrando");
  };
  if (inmediato || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finalizar();
  } else if (!seccionActividadesDia.hidden) {
    seccionActividadesDia.classList.add("panel-dia-cerrando");
    temporizadorPanelDia = setTimeout(finalizar, 280);
  }
}

cabeceraPanelDia.addEventListener("click", () => {
  if (performance.now() >= ignorarToquePanelHasta) cerrarPanelDia();
});
cabeceraPanelDia.addEventListener("pointerdown", evento => {
  if (!evento.isPrimary || evento.button !== 0) return;
  arrastrePanelDia = { id: evento.pointerId, y: evento.clientY, distancia: 0, movido: false };
  cabeceraPanelDia.setPointerCapture(evento.pointerId);
});
cabeceraPanelDia.addEventListener("pointermove", evento => {
  if (!arrastrePanelDia || arrastrePanelDia.id !== evento.pointerId) return;
  const distancia = evento.clientY - arrastrePanelDia.y;
  arrastrePanelDia.movido ||= Math.abs(distancia) > 6;
  arrastrePanelDia.distancia = Math.max(0, distancia);
  seccionActividadesDia.classList.add("panel-dia-arrastrando");
  seccionActividadesDia.style.setProperty("--arrastre-panel-dia", `${arrastrePanelDia.distancia}px`);
});
function terminarArrastrePanelDia(evento) {
  if (!arrastrePanelDia || arrastrePanelDia.id !== evento.pointerId) return;
  const arrastre = arrastrePanelDia;
  arrastrePanelDia = null;
  if (arrastre.movido) ignorarToquePanelHasta = performance.now() + 500;
  seccionActividadesDia.classList.remove("panel-dia-arrastrando");
  seccionActividadesDia.style.removeProperty("--arrastre-panel-dia");
  const umbral = Math.min(100, seccionActividadesDia.clientHeight * 0.2);
  if (evento.type === "pointerup" && arrastre.distancia >= umbral) cerrarPanelDia();
}
cabeceraPanelDia.addEventListener("pointerup", terminarArrastrePanelDia);
cabeceraPanelDia.addEventListener("pointercancel", terminarArrastrePanelDia);
cabeceraPanelDia.addEventListener("lostpointercapture", terminarArrastrePanelDia);
fondoPanelDia.addEventListener("click", () => cerrarPanelDia());
document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && estadoPaginaPanelDia && !document.querySelector("dialog[open]")) {
    evento.preventDefault();
    cerrarPanelDia();
  }
});

const mensajesDiaSinPlanes = [
  "Hoy no hay planes. Quizá sea un buen día para darte un capricho 💜",
  "Un día sin planes… suena a un ratito para ti 💜",
  "La agenda está tranquila. Hazle sitio a algo que te haga feliz 💜",
];

const fechaCalendario = new Date();
fechaCalendario.setDate(1);
let fechaSeleccionadaCalendario = null;

function seleccionarDiaCalendario(casillaDia, fechaDia) {
  const casillaSeleccionadaAnterior = cuadriculaCalendario.querySelector(
    ".dia-calendario-seleccionado"
  );

  if (casillaSeleccionadaAnterior) {
    casillaSeleccionadaAnterior.classList.remove("dia-calendario-seleccionado");
    casillaSeleccionadaAnterior.setAttribute("aria-pressed", "false");
  }

  fechaSeleccionadaCalendario = convertirFechaAFormatoInput(fechaDia);
  casillaDia.classList.add("dia-calendario-seleccionado");
  casillaDia.setAttribute("aria-pressed", "true");
}

function mostrarMes() {
  ocultarActividadesDelDia();

  const ano = fechaCalendario.getFullYear();
  const mes = fechaCalendario.getMonth();
  const hoy = new Date();

  const primerDiaDelMes = new Date(ano, mes, 1);
  const ultimoDiaDelMes = new Date(ano, mes + 1, 0);

  const cantidadDias = ultimoDiaDelMes.getDate();
  const espaciosIniciales = (primerDiaDelMes.getDay() + 6) % 7;

  tituloMesCalendario.textContent = fechaCalendario.toLocaleDateString("es-ES", {
    month: "long",
  });
  anoCalendario.textContent = ano;
  tituloMesCalendario.setAttribute("aria-label", fechaCalendario.toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  }));

  cuadriculaCalendario.replaceChildren();

  for (let espacio = 0; espacio < espaciosIniciales; espacio++) {
    const casillaVacia = document.createElement("span");
    casillaVacia.classList.add("casilla-vacia-calendario");
    cuadriculaCalendario.append(casillaVacia);
  }

  for (let numeroDia = 1; numeroDia <= cantidadDias; numeroDia++) {
    const casillaDia = document.createElement("div");
    casillaDia.classList.add("dia-calendario");

    const numeroDiaCalendario = document.createElement("span");
    numeroDiaCalendario.classList.add("numero-dia-calendario");
    numeroDiaCalendario.textContent = numeroDia;

    const iconosDia = document.createElement("div");
    iconosDia.classList.add("iconos-dia-calendario");

    const fechaDia = new Date(ano, mes, numeroDia);

    casillaDia.setAttribute("role", "button");
    casillaDia.setAttribute("tabindex", "0");
    casillaDia.setAttribute("aria-label", fechaDia.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }));
    casillaDia.setAttribute("aria-pressed", "false");

    if (fechaSeleccionadaCalendario === convertirFechaAFormatoInput(fechaDia)) {
      casillaDia.classList.add("dia-calendario-seleccionado");
      casillaDia.setAttribute("aria-pressed", "true");
    }

    casillaDia.addEventListener("click", function () {
      seleccionarDiaCalendario(casillaDia, fechaDia);
      mostrarActividadesDelDia(fechaDia, actividadesDelDia);
    });

    casillaDia.addEventListener("keydown", function (evento) {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        seleccionarDiaCalendario(casillaDia, fechaDia);
        mostrarActividadesDelDia(fechaDia, actividadesDelDia);
      }
    });

    if (
      numeroDia === hoy.getDate() &&
      mes === hoy.getMonth() &&
      ano === hoy.getFullYear()
    ) {
      casillaDia.classList.add("dia-calendario-hoy");
      numeroDiaCalendario.setAttribute("aria-current", "date");
    }

    const actividadesDelDia = actividades.filter(function (actividad) {
      return actividadOcurreEnFecha(actividad, fechaDia);
    });

    const actividadesVisibles = actividadesDelDia.slice(0, 2);

    for (const actividad of actividadesVisibles) {
      const personaActividad = personas.find(function (persona) {
        return persona.id === actividad.personaId;
      });

      if (!personaActividad) {
        continue;
      }

      const iconoActividad = document.createElement("span");
      iconoActividad.classList.add("icono-actividad-calendario");
      iconoActividad.style.backgroundColor = personaActividad.color;
      iconoActividad.setAttribute("aria-hidden", "true");

      const imagenActividad = document.createElement("img");
      imagenActividad.src = rutasIconosActividades[actividad.actividad];
      imagenActividad.alt = "";

      iconoActividad.append(imagenActividad);
      iconosDia.append(iconoActividad);
    }

    if (actividadesDelDia.length > 2) {
      const numeroActividadesOcultas = actividadesDelDia.length - 2;
      const indicadorMasActividades = document.createElement("span");

      indicadorMasActividades.classList.add("mas-actividades-calendario");
      indicadorMasActividades.textContent = `+${numeroActividadesOcultas}`;
      indicadorMasActividades.setAttribute("aria-hidden", "true");

      iconosDia.append(indicadorMasActividades);
    }

    casillaDia.append(numeroDiaCalendario, iconosDia);
    cuadriculaCalendario.append(casillaDia);
  }
}

function mostrarActividadesDelDia(fechaDia, actividadesDelDia) {
  listaActividadesDia.replaceChildren();
  mensajeInicialCalendario.hidden = true;
  fechaSeleccionadaCalendario = convertirFechaAFormatoInput(fechaDia);
  const actividadesOrdenadas = actividadesDelDia
    .filter(actividad => personas.some(persona => persona.id === actividad.personaId))
    .slice()
    .sort((a, b) => (a.hora || "99:99").localeCompare(b.hora || "99:99"));
  numeroActividadesDia.textContent = `${actividadesOrdenadas.length} ${actividadesOrdenadas.length === 1 ? "plan" : "planes"}`;

  tituloActividadesDia.textContent = fechaDia.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  if (actividadesOrdenadas.length === 0) {
    const mensajeDiaVacio = document.createElement("p");
    mensajeDiaVacio.classList.add("mensaje-dia-vacio");
    mensajeDiaVacio.textContent =
      mensajesDiaSinPlanes[Math.floor(Math.random() * mensajesDiaSinPlanes.length)];
    listaActividadesDia.append(mensajeDiaVacio);
  }

  for (const actividad of actividadesOrdenadas) {
    const personaActividad = personas.find(function (persona) {
      return persona.id === actividad.personaId;
    });

    if (!personaActividad) {
      continue;
    }

    const tarjetaActividad = document.createElement("button");
    tarjetaActividad.classList.add("tarjeta-actividad-dia");
    tarjetaActividad.type = "button";

    const horarioActividad = document.createElement("span");
    horarioActividad.classList.add("horario-actividad-dia");
    const horaInicio = document.createElement("span");
    horaInicio.textContent = actividad.hora || "Sin hora";
    horarioActividad.append(horaInicio);
    if (actividad.horaFin) {
      const horaFin = document.createElement("span");
      horaFin.classList.add("hora-fin-actividad-dia");
      horaFin.textContent = `– ${actividad.horaFin}`;
      horarioActividad.append(horaFin);
    }

    const puntoActividad = document.createElement("span");
    puntoActividad.classList.add("punto-actividad-dia");
    puntoActividad.style.backgroundColor = personaActividad.color;
    puntoActividad.setAttribute("aria-hidden", "true");

    const iconoActividad = document.createElement("div");
    iconoActividad.classList.add("icono-actividad-dia");
    iconoActividad.style.backgroundColor = personaActividad.color;

    const imagenActividad = document.createElement("img");
    imagenActividad.src = rutasIconosActividades[actividad.actividad];
    imagenActividad.alt = "";

    const informacionActividad = document.createElement("div");
    informacionActividad.classList.add("informacion-actividad-dia");

    const nombreActividad = document.createElement("p");
    nombreActividad.classList.add("nombre-actividad-dia");
    nombreActividad.textContent = obtenerNombreActividad(actividad);

    const datosActividad = document.createElement("p");
    datosActividad.classList.add("datos-actividad-dia");
    datosActividad.textContent = personaActividad.nombre;

    iconoActividad.append(imagenActividad);
    informacionActividad.append(nombreActividad, datosActividad);
    tarjetaActividad.append(horarioActividad, puntoActividad, iconoActividad, informacionActividad);

    tarjetaActividad.addEventListener("click", function () {
      cerrarPanelDia({ inmediato: true, devolverFoco: false });
      pantallaCalendario.hidden = true;
      abrirFichaActividad(
        actividad.id,
        "calendario",
        true,
        convertirFechaAFormatoInput(fechaDia)
      );
    });

    listaActividadesDia.append(tarjetaActividad);
  }

  abrirPanelDia();
}

function ocultarActividadesDelDia() {
  cerrarPanelDia({ inmediato: true, devolverFoco: false });
  listaActividadesDia.replaceChildren();
}

function abrirCalendario() {
  registrarPantalla("calendario");
  mostrarPantallaDesdeHistorial(history.state);
}

function mostrarMesAnterior() {
  fechaCalendario.setMonth(fechaCalendario.getMonth() - 1);
  mostrarMes();
}

function mostrarMesSiguiente() {
  fechaCalendario.setMonth(fechaCalendario.getMonth() + 1);
  mostrarMes();
}

botonMesAnterior.addEventListener("click", mostrarMesAnterior);
botonMesSiguiente.addEventListener("click", mostrarMesSiguiente);
botonAnadirActividadDia.addEventListener("click", function () {
  if (fechaSeleccionadaCalendario === null) {
    return;
  }

  cerrarPanelDia({ inmediato: true, devolverFoco: false });
  abrirEmergenteNuevaActividad(null, fechaSeleccionadaCalendario);
});

mostrarMes();

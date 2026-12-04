
// Estos datos se cargan desde Supabase después de iniciar sesión.
const personas = [];
let idPersonaSeleccionada = null;
let idPersonaEnEdicion = null;

const rutasIconos = {
  mujer: "Branding/iconos/SVG/mama.svg",
  nino: "Branding/iconos/SVG/ni%C3%B1o.svg",
  bebe: "Branding/iconos/SVG/bebe.svg",
  hombre: "Branding/iconos/SVG/papa.svg",
  nina: "Branding/iconos/SVG/ni%C3%B1a.svg",
  abuela: "Branding/iconos/SVG/abuela.svg",
  abuelo: "Branding/iconos/SVG/abuelo.svg",
  beba: "Branding/iconos/SVG/beba.svg",
};
// Devolver fecha actual //

const tituloBienvenida = document.querySelector("#bienvenida-titulo");
const mensajeBienvenida = document.querySelector("#bienvenida-mensaje");


const ahora = new Date();
function mostrarBienvenidaDelDia() {
  const hora = ahora.getHours();
  let mensajes;

  if (hora < 13) {
    mensajes = [
      "Vamos a por el día, a tu ritmo.",
      "Hoy puede ser un día precioso. ¡Vamos a por él! 💜",
      "Aquí tienes lo importante de hoy.",
      "Ojalá hoy te regale algo bonito.",
    ];
  } else if (hora < 20) {
    mensajes = [
      "Seguimos, sin prisa y con lo importante a mano.",
      "Así va lo que queda del día.",
      "Un vistazo y a continuar.",
      "Aquí tienes los planes que quedan.",
    ];
  } else {
    mensajes = [
      "Un último vistazo y a descansar.",
      "Lo de mañana puede esperar un poquito.",
      "Aquí sigue todo, cuando lo necesites.",
      "Revisa lo necesario y deja descansar la cabeza.",
    ];
  }

  const inicioAno = new Date(ahora.getFullYear(), 0, 0);
  const numeroDiaAno = Math.floor((ahora - inicioAno) / 86400000);
  const mensajeElegido = mensajes[numeroDiaAno % mensajes.length];

  mensajeBienvenida.textContent = mensajeElegido;
}

mostrarBienvenidaDelDia();

function actualizarBienvenidaUsuario(nombre) {
  const nombreVisible = nombre && !nombre.includes("@") ? nombre.trim() : "";
  tituloBienvenida.textContent = nombreVisible ? `Hola, ${nombreVisible}.` : "Hola.";
}

function crearInsigniaCompartida() {
  const insignia = document.createElement("span");
  insignia.className = "insignia-perfil-compartido";
  insignia.setAttribute("role", "img");
  insignia.setAttribute("aria-label", "Perfil compartido");
  insignia.title = "Perfil compartido";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="m8.7 13.7 6.6-4.3m-6.6 5.9 6.6 4.3" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="6.4" cy="15" r="3.2" fill="currentColor"/><circle cx="17.6" cy="7.5" r="3.2" fill="currentColor"/><circle cx="17.6" cy="21" r="3.2" fill="currentColor"/>';

  insignia.append(svg);
  return insignia;
}

function puedeEliminarPersonaActual(persona) {
  if (!persona) return false;
  if (persona.creadaPor && persona.creadaPor === usuarioActualId) return true;

  return persona.creadaPor === null
    && familiasUsuario.some((familia) =>
      familia.id === persona.familiaId && familia.rol === "propietaria"
    );
}

// boton añadir personas //

const botonPersona = document.querySelector("#boton-primera-persona");
const emergenteNuevaPersona = document.querySelector("#emergente-nueva-persona");
const botonCerrarEmergente = document.querySelector("#boton-cerrar-emergente");
const formularioNuevaPersona = document.querySelector("#formulario-nueva-persona");

const estadoSinPersonas = document.querySelector("#estado-sin-personas");
const listaPersonas = document.querySelector("#lista-personas");
const listaPersonasCompleta = document.querySelector("#lista-personas-completa");
const botonAnadirPersonaLista = document.querySelector("#boton-anadir-persona-lista");
const pantallaPersonasDesdeApp = document.querySelector("#pantalla-personas");


const pantallaInicio = document.querySelector("#pantalla-inicio");
const fichaPersona = document.querySelector("#ficha-persona");
const contenidoFichaPersona = document.querySelector("#contenido-ficha-persona");
const botonEliminarPersona = document.querySelector("#boton-eliminar-persona");
const botonEditarPersona = document.querySelector("#boton-editar-persona");
const tituloEmergentePersona = document.querySelector("#titulo-emergente-nueva-persona");
const botonGuardarPersona = document.querySelector("#boton-guardar-persona");
const mensajeErrorPersona = document.querySelector("#mensaje-error-persona");
const emergenteConfirmacion = document.querySelector("#emergente-confirmacion");
const tituloConfirmacion = document.querySelector("#titulo-confirmacion");
const mensajeConfirmacionEmergente = document.querySelector("#mensaje-confirmacion");
const botonCancelarConfirmacion = document.querySelector("#boton-cancelar-confirmacion");
const botonAceptarConfirmacion = document.querySelector("#boton-aceptar-confirmacion");

let accionPendienteConfirmacion = null;

function abrirConfirmacion(titulo, mensaje, accion) {
  tituloConfirmacion.textContent = titulo;
  mensajeConfirmacionEmergente.textContent = mensaje;
  botonCancelarConfirmacion.hidden = false;
  botonAceptarConfirmacion.textContent = "Eliminar";
  accionPendienteConfirmacion = accion;
  emergenteConfirmacion.showModal();
}

function mostrarAviso(titulo, mensaje) {
  tituloConfirmacion.textContent = titulo;
  mensajeConfirmacionEmergente.textContent = mensaje;
  botonCancelarConfirmacion.hidden = true;
  botonAceptarConfirmacion.textContent = "Entendido";
  accionPendienteConfirmacion = null;
  emergenteConfirmacion.showModal();
}

function cancelarConfirmacion() {
  accionPendienteConfirmacion = null;
  emergenteConfirmacion.close();
}

function aceptarConfirmacion() {
  const accionConfirmada = accionPendienteConfirmacion;

  accionPendienteConfirmacion = null;
  emergenteConfirmacion.close();

  if (accionConfirmada) {
    accionConfirmada();
  }
}

function abrirEmergenteNuevaPersona() {
  idPersonaEnEdicion = null;
  document.querySelector("#acciones-eliminar-persona").hidden = true;

  formularioNuevaPersona.reset();
  mensajeErrorPersona.hidden = true;

  tituloEmergentePersona.textContent = "Añade una persona";

  botonGuardarPersona.textContent = "Guardar persona";

  emergenteNuevaPersona.showModal();
}

function cerrarEmergenteNuevaPersona() {
  emergenteNuevaPersona.close();
}

function abrirFichaPersona(idPersona, guardarEnHistorial = true) {
  const personaSeleccionada = personas.find(function (persona) {
    return persona.id === idPersona;
  });

  if (!personaSeleccionada) {
    return;
  }

  botonAnadirActividadPersona.disabled = false;
  botonEditarPersona.disabled = false;

  contenidoFichaPersona.replaceChildren();

  const avisoBorradoPersona = document.createElement("p");
  avisoBorradoPersona.className = "aviso-borrado-persona";
  avisoBorradoPersona.textContent = puedeEliminarPersonaActual(personaSeleccionada)
    ? "Si eliminas esta persona, también se borrarán sus actividades."
    : "Esta persona está compartida. Solo quien creó la ficha puede eliminarla.";
  avisoBorradoPersona.hidden = puedeEliminarPersonaActual(personaSeleccionada);

  const seccionProximasActividades = document.createElement("section");
  seccionProximasActividades.classList.add("proximas-actividades-persona");

  const tituloProximasActividades = document.createElement("h3");
  tituloProximasActividades.textContent = "Próximas actividades";

  const listaProximasActividades = document.createElement("div");
  listaProximasActividades.classList.add("lista-proximas-actividades");

  const proximasActividades = actividades
    .filter(function (actividad) {
      return actividad.personaId === personaSeleccionada.id;
    })
    .map(function (actividad) {
      return {
        actividad: actividad,
        proximaFecha: obtenerProximaFechaActividad(actividad),
      };
    })
    .filter(function (proximaActividad) {
      return proximaActividad.proximaFecha !== null;
    })
    .sort(function (primeraActividad, segundaActividad) {
      const diferenciaFechas =
        primeraActividad.proximaFecha - segundaActividad.proximaFecha;

      if (diferenciaFechas !== 0) {
        return diferenciaFechas;
      }

      return primeraActividad.actividad.hora.localeCompare(
        segundaActividad.actividad.hora
      );
    });

  if (proximasActividades.length === 0) {
    const mensajeSinActividades = document.createElement("p");
    mensajeSinActividades.classList.add("mensaje-sin-actividades-persona");
    mensajeSinActividades.textContent = "Todavía no hay próximas actividades.";

    listaProximasActividades.append(mensajeSinActividades);
  } else {
    listaProximasActividades.classList.add("cronologia-persona");
    listaProximasActividades.style.setProperty("--color-persona", personaSeleccionada.color);
    let mostrandoTodas = false;

    function mostrarPlanesPersona() {
      listaProximasActividades.replaceChildren();
      const visibles = mostrandoTodas ? proximasActividades : proximasActividades.slice(0, 3);
      let claveMesAnterior = null;
      let grupoMes;

      for (const { actividad, proximaFecha } of visibles) {
        const claveMes = `${proximaFecha.getFullYear()}-${proximaFecha.getMonth()}`;

        if (claveMes !== claveMesAnterior) {
          grupoMes = document.createElement("section");
          grupoMes.className = "mes-planes-persona";
          const tituloMes = document.createElement("h4");
          tituloMes.className = "titulo-mes-persona";
          tituloMes.textContent = proximaFecha.toLocaleDateString("es-ES", {
            month: "long", year: "numeric",
          });
          grupoMes.append(tituloMes);
          listaProximasActividades.append(grupoMes);
          claveMesAnterior = claveMes;
        }

        const tarjeta = document.createElement("button");
        tarjeta.type = "button";
        tarjeta.className = "tarjeta-proxima-actividad";
        tarjeta.addEventListener("click", () => {
          abrirFichaActividad(actividad.id, "persona", true, convertirFechaAFormatoInput(proximaFecha));
        });

        const horario = document.createElement("span");
        horario.className = "horario-plan-persona";
        const horas = document.createElement("span");
        horas.className = "horas-plan-persona";
        const horaInicio = document.createElement("span");
        horaInicio.textContent = actividad.hora;
        horas.append(horaInicio);
        if (actividad.horaFin) {
          const horaFin = document.createElement("span");
          horaFin.className = "hora-fin-plan-persona";
          horaFin.textContent = `–${actividad.horaFin}`;
          horas.append(horaFin);
        }
        const dia = document.createElement("span");
        dia.className = "fecha-planes-persona";
        dia.textContent = proximaFecha.toLocaleDateString("es-ES", {
          weekday: "long", day: "numeric",
        });
        horario.append(horas, dia);

        const icono = document.createElement("span");
        icono.className = "icono-proxima-actividad";
        const imagen = document.createElement("img");
        imagen.src = rutasIconosActividades[actividad.actividad];
        imagen.alt = "";
        icono.append(imagen);

        const nombre = document.createElement("span");
        nombre.className = "nombre-proxima-actividad";
        nombre.textContent = obtenerNombreActividad(actividad);
        tarjeta.append(horario, icono, nombre);
        grupoMes.append(tarjeta);
      }

      if (proximasActividades.length > 3) {
        const botonVerTodas = document.createElement("button");
        botonVerTodas.type = "button";
        botonVerTodas.className = "boton-ver-todas-actividades";
        botonVerTodas.textContent = mostrandoTodas
          ? "Ver solo las próximas 3"
          : `Ver todas (${proximasActividades.length})`;
        botonVerTodas.setAttribute("aria-expanded", String(mostrandoTodas));
        botonVerTodas.addEventListener("click", () => {
          mostrandoTodas = !mostrandoTodas;
          mostrarPlanesPersona();
          listaProximasActividades.querySelector(".boton-ver-todas-actividades").focus({ preventScroll: true });
        });
        listaProximasActividades.append(botonVerTodas);
      }
    }

    mostrarPlanesPersona();
  }

  const cabeceraPlanes = document.createElement("div");
  cabeceraPlanes.className = "cabecera-planes-persona";
  cabeceraPlanes.append(tituloProximasActividades, botonAnadirActividadPersona);
  seccionProximasActividades.append(
    cabeceraPlanes,
    listaProximasActividades
  );

  idPersonaSeleccionada = idPersona;

  contenidoFichaPersona.append(
    avisoBorradoPersona,
    seccionProximasActividades
  );

  abrirPanelPersona(guardarEnHistorial);
}

function editarPersonaSeleccionada() {
  const personaSeleccionada = personas.find(function (persona) {
    return persona.id === idPersonaSeleccionada;
  });

  if (!personaSeleccionada) {
    return;
  }

  idPersonaEnEdicion = personaSeleccionada.id;
  const puedeEliminar = puedeEliminarPersonaActual(personaSeleccionada);
  document.querySelector("#acciones-eliminar-persona").hidden = false;
  document.querySelector("#ayuda-eliminar-persona").hidden = puedeEliminar;
  botonEliminarPersona.disabled = !puedeEliminar;
  botonEliminarPersona.title = puedeEliminar
    ? "Eliminar esta persona y sus actividades"
    : "Solo quien creó esta ficha puede eliminarla";

  formularioNuevaPersona.elements.nombre.value =
    personaSeleccionada.nombre;

  formularioNuevaPersona.elements.color.value =
    personaSeleccionada.color;

  formularioNuevaPersona.elements.icono.value =
    personaSeleccionada.icono;

  tituloEmergentePersona.textContent = "Editar persona";

  botonGuardarPersona.textContent = "Guardar cambios";
  mensajeErrorPersona.hidden = true;

  emergenteNuevaPersona.showModal();
}

function volverInicio() {
  history.back();
}

function eliminarPersonaSeleccionada() {
  if (idPersonaEnEdicion === null) return;
  const indicePersona = personas.findIndex(function (persona) {
    return persona.id === idPersonaEnEdicion;
  });

  if (indicePersona === -1) {
    return;
  }

  const persona = personas[indicePersona];
  if (!puedeEliminarPersonaActual(persona)) {
    mostrarAviso("Esta persona es compartida", "Solo quien creó esta ficha puede eliminarla.");
    return;
  }
  const numeroActividadesPersona = actividades.filter(function (actividad) {
    return actividad.personaId === persona.id;
  }).length;

  let mensajeConfirmacion = `¿Quieres eliminar a ${persona.nombre}?`;

  if (numeroActividadesPersona === 1) {
    mensajeConfirmacion += " También se eliminará su actividad.";
  } else if (numeroActividadesPersona > 1) {
    mensajeConfirmacion += ` También se eliminarán sus ${numeroActividadesPersona} actividades.`;
  }

  abrirConfirmacion("Eliminar persona", mensajeConfirmacion, async function () {
    const { data, error } = await clienteSupabase
      .from("personas")
      .delete()
      .eq("id", persona.id)
      .select("id");

    if (error) {
      console.log("No se pudo eliminar la persona:", error);
      registrarErrorApp("Eliminar persona", error);

      mostrarAviso("No se pudo eliminar", "Ha ocurrido un problema al eliminar a esta persona. Inténtalo otra vez.");
      return;
    }

    if (data.length === 0) {
      console.log("Supabase no permitió eliminar la persona. Revisa la política RLS de DELETE.");
      registrarErrorApp(
        "Eliminar persona",
        {
          message: "Supabase no permitió eliminar la persona.",
          code: "SIN_FILAS_AFECTADAS",
        }
      );
      mostrarAviso("No se pudo eliminar", "La base de datos no ha permitido eliminar a esta persona.");
      return;
    }

    cerrarEmergenteNuevaPersona();
    idPersonaEnEdicion = null;
    personas.splice(indicePersona, 1);

    for (let indice = actividades.length - 1; indice >= 0; indice--) {
      if (actividades[indice].personaId === persona.id) {
        actividades.splice(indice, 1);
      }
    }

    renderizarPersonas();
    renderizarActividadesDeHoy();
    mostrarMes();

    volverInicio();

    idPersonaSeleccionada = null;
  });
}

// formulario de añadir nueva persona//

async function guardarNuevaPersona(evento) {
  evento.preventDefault();

  mensajeErrorPersona.hidden = true;

  const datosFormulario = new FormData(formularioNuevaPersona);
  const idDeLaPersonaEditada = idPersonaEnEdicion;

  const datosPersona = {
    nombre: datosFormulario.get("nombre"),
    color: datosFormulario.get("color"),
    icono: datosFormulario.get("icono"),
  };

  botonGuardarPersona.disabled = true;

  if (idPersonaEnEdicion !== null) {
    const personaExistente = personas.find(function (persona) {
      return persona.id === idPersonaEnEdicion;
    });

    if (!personaExistente) {
      botonGuardarPersona.disabled = false;
      return;
    }

    const { error } = await clienteSupabase
      .from("personas")
      .update({
        nombre: datosPersona.nombre,
        color: datosPersona.color,
        icono: datosPersona.icono,
      })
      .eq("id", personaExistente.id);

    if (error) {
      console.log("No se pudo editar la persona:", error);
      registrarErrorApp("Editar persona", error);
      mensajeErrorPersona.textContent = "No hemos podido guardar los cambios. Inténtalo otra vez.";
      mensajeErrorPersona.hidden = false;
      botonGuardarPersona.disabled = false;
      return;
    }

    personaExistente.nombre = datosPersona.nombre;
    personaExistente.color = datosPersona.color;
    personaExistente.icono = datosPersona.icono;
  } else {
    const { data, error } = await clienteSupabase
      .from("personas")
      .insert({
        familia_id: familiaActual.id,
        nombre: datosPersona.nombre,
        color: datosPersona.color,
        icono: datosPersona.icono,
      })
      .select("id, familia_id, nombre, color, icono, tipo_persona, usuario_id, creada_por")
      .single();

    if (error) {
      console.log("No se pudo crear la persona:", error);
      registrarErrorApp("Crear persona", error);
      mensajeErrorPersona.textContent = "No hemos podido añadir a esta persona. Inténtalo otra vez.";
      mensajeErrorPersona.hidden = false;
      botonGuardarPersona.disabled = false;
      return;
    }

    const nuevaPersona = {
      id: data.id,
      nombre: data.nombre,
      color: data.color,
      icono: data.icono,
      familiaId: data.familia_id,
      tipoPersona: data.tipo_persona,
      usuarioId: data.usuario_id,
      creadaPor: data.creada_por,
      compartida: false,
    };

    personas.push(nuevaPersona);
  }

  botonGuardarPersona.disabled = false;

  renderizarPersonas();
  mostrarMes();

  formularioNuevaPersona.reset();

  cerrarEmergenteNuevaPersona();

  idPersonaEnEdicion = null;

  if (idDeLaPersonaEditada !== null) {
    abrirFichaPersona(idDeLaPersonaEditada, false);
  }
}

function renderizarPersonas() {
  // Aparta la ficha reutilizable antes de reconstruir las tarjetas de la lista.
  const fichaAbierta = typeof prepararRenderPersonas === "function"
    ? prepararRenderPersonas() : null;
  listaPersonas.replaceChildren();
  listaPersonasCompleta.replaceChildren();
  botonPersona.disabled = false;

  estadoSinPersonas.hidden = personas.length !== 0;

  for (const persona of personas) {
    const tarjetaPersona = document.createElement("button");
    tarjetaPersona.type = "button";

    tarjetaPersona.classList.add("tarjeta-persona");
    tarjetaPersona.dataset.id = persona.id;

    tarjetaPersona.addEventListener("click", function () {
      abrirFichaPersona(persona.id);
    });

    const avatarPersona = document.createElement("div");
    avatarPersona.classList.add("avatar-persona");
    avatarPersona.style.backgroundColor = persona.color;

    const iconoPersona = document.createElement("img");
    iconoPersona.src = rutasIconos[persona.icono];
    iconoPersona.alt = "";

    const nombrePersona = document.createElement("p");
    nombrePersona.textContent = persona.nombre;

    avatarPersona.append(iconoPersona);
    if (persona.compartida) {
      avatarPersona.append(crearInsigniaCompartida());
    }

    tarjetaPersona.append(avatarPersona, nombrePersona);

    listaPersonas.append(tarjetaPersona);

    const tarjetaCompleta = document.createElement("article");
    tarjetaCompleta.className = "tarjeta-persona-desplegable";
    const detallePersona = document.createElement("div");
    detallePersona.className = "detalle-persona-desplegable";
    detallePersona.id = `detalle-persona-${persona.id}`;
    detallePersona.hidden = true;

    const filaPersona = document.createElement("button");
    filaPersona.type = "button";
    filaPersona.className = "fila-persona-completa";
    filaPersona.dataset.id = persona.id;
    filaPersona.id = `cabecera-persona-${persona.id}`;
    filaPersona.setAttribute("aria-controls", detallePersona.id);
    filaPersona.setAttribute("aria-expanded", "false");
    filaPersona.addEventListener("click", function () {
      if (filaPersona.getAttribute("aria-expanded") === "true") {
        bajarPanelPersona();
        return;
      }
      abrirFichaPersona(persona.id);
    });

    const avatarCompleto = document.createElement("span");
    avatarCompleto.className = "avatar-persona-completa";
    avatarCompleto.style.backgroundColor = persona.color;

    const iconoCompleto = document.createElement("img");
    iconoCompleto.src = rutasIconos[persona.icono];
    iconoCompleto.alt = "";
    avatarCompleto.append(iconoCompleto);

    const informacionPersona = document.createElement("span");
    informacionPersona.className = "informacion-persona-completa";

    const nombreCompleto = document.createElement("strong");
    nombreCompleto.className = "nombre-persona-completa";
    nombreCompleto.textContent = persona.nombre;

    const etiquetasPersona = document.createElement("span");
    etiquetasPersona.className = "etiquetas-persona-completa";

    const tipoCompleto = document.createElement("span");
    tipoCompleto.className = "etiqueta-persona-completa";
    tipoCompleto.textContent = persona.tipoPersona === "menor" ? "Infantil" : "Adulto";

    const compartirCompleto = document.createElement("span");
    compartirCompleto.className = persona.compartida
      ? "etiqueta-persona-completa etiqueta-compartida-completa"
      : "etiqueta-persona-completa etiqueta-no-compartida-completa";
    compartirCompleto.textContent = persona.compartida ? "Compartida" : "Solo en tu agenda";

    const flechaPersona = document.createElement("span");
    flechaPersona.className = "flecha-persona-completa";
    flechaPersona.setAttribute("aria-hidden", "true");

    etiquetasPersona.append(tipoCompleto, compartirCompleto);
    informacionPersona.append(nombreCompleto, etiquetasPersona);
    filaPersona.append(avatarCompleto, informacionPersona, flechaPersona);
    tarjetaCompleta.append(filaPersona, detallePersona);
    listaPersonasCompleta.append(tarjetaCompleta);
  }
  if (fichaAbierta && personas.some(persona => persona.id === fichaAbierta)) {
    abrirFichaPersona(fichaAbierta, false);
  }
}


botonPersona.addEventListener("click", abrirEmergenteNuevaPersona);
botonCerrarEmergente.addEventListener("click", cerrarEmergenteNuevaPersona);
botonAnadirPersonaLista.addEventListener("click", abrirEmergenteNuevaPersona);

formularioNuevaPersona.addEventListener("submit", guardarNuevaPersona);

botonEliminarPersona.addEventListener("click", eliminarPersonaSeleccionada);
botonEditarPersona.addEventListener("click", editarPersonaSeleccionada);

botonCancelarConfirmacion.addEventListener("click", cancelarConfirmacion);
botonAceptarConfirmacion.addEventListener("click", aceptarConfirmacion);

emergenteConfirmacion.addEventListener("cancel", function () {
  accionPendienteConfirmacion = null;
});

renderizarPersonas();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("./service-worker.js", { updateViaCache: "none" })
      .then(function () {
        console.log("Service worker registrado correctamente.");
      })
      .catch(function (error) {
        console.log("No se pudo registrar el service worker:", error);
        registrarErrorApp("Registrar service worker", error);
      });
  });
}

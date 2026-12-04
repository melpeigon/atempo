// Navegación con el botón Atrás del móvil

const pantallaPersonas = document.querySelector("#pantalla-personas");
const pantallaCompartir = document.querySelector("#pantalla-compartir");

function registrarPantalla(nombrePantalla, datos = {}) {
  history.pushState(
    {
      pantalla: nombrePantalla,
      ...datos,
    },
    ""
  );
}

function cerrarDialogosDeNavegacion() {
  if (emergenteMenu.open) {
    emergenteMenu.close();
  }

  if (emergenteNotificaciones.open) {
    emergenteNotificaciones.close();
  }
}

function mostrarInicioDesdeHistorial() {
  const retornoPersona = cerrarPanelPersona();
  cerrarPanelDia({ inmediato: true, devolverFoco: false });
  pantallaPersonas.hidden = true;
  pantallaCompartir.hidden = true;
  cerrarDialogosDeNavegacion();

  pantallaInicio.hidden = false;
  pantallaCalendario.hidden = true;
  fichaPersona.hidden = true;
  fichaActividad.hidden = true;
  pantallaGuia.hidden = true;
  return retornoPersona;
}

function mostrarPantallaDesdeHistorial(estado) {
  const pantalla = estado?.pantalla || "inicio";

  const retornoPersona = mostrarInicioDesdeHistorial();
  if (pantalla === "personas") {
    pantallaInicio.hidden = true;
    pantallaPersonas.hidden = false;
    window.scrollTo({ top: retornoPersona?.origen === "personas" ? retornoPersona.y : 0, behavior: "instant" });
    retornoPersona?.foco?.focus({ preventScroll: true });
    return;
  }

  if (pantalla === "compartir") {
    pantallaInicio.hidden = true;
    pantallaCompartir.hidden = false;
    window.scrollTo(0, 0);
    return;
  }

  if (pantalla === "calendario") {
    pantallaInicio.hidden = true;
    pantallaCalendario.hidden = false;
    return;
  }

  if (pantalla === "persona") {
    pantallaInicio.hidden = true;
    pantallaPersonas.hidden = false;
    window.scrollTo({ top: estado.origenPersona === "personas" ? estado.scrollPersona || 0 : 0, behavior: "instant" });
    abrirFichaPersona(estado.idPersona, false);
    return;
  }

  if (pantalla === "actividad") {
    if (estado.origen === "calendario") {
      pantallaCalendario.hidden = true;
    }

    abrirFichaActividad(
      estado.idActividad,
      estado.origen,
      false,
      estado.fechaOcurrencia
    );
    return;
  }

  if (pantalla === "menu") {
    emergenteMenu.showModal();
    return;
  }

  if (pantalla === "notificaciones") {
    abrirConfiguracionNotificacionesDesdeHistorial();
    return;
  }

  if (pantalla === "guia") {
    pantallaInicio.hidden = true;
    pantallaGuia.hidden = false;
    window.scrollTo(0, 0);
  }
  if (pantalla === "inicio") {
    window.scrollTo({ top: estado?.scrollInicio ?? (retornoPersona?.origen === "inicio" ? retornoPersona.y : 0), behavior: "instant" });
    if (retornoPersona?.origen === "inicio") {
      [...listaPersonas.querySelectorAll("[data-id]")]
        .find(boton => boton.dataset.id === String(retornoPersona.id))?.focus({ preventScroll: true });
    }
  }
}

function abrirConfiguracionNotificacionesDesdeHistorial() {
  selectorModoNotificaciones.value = configuracionNotificaciones.modo;
  campoHoraResumen.value = configuracionNotificaciones.horaResumen;
  casillaActivarNotificaciones.checked =
    "Notification" in window &&
    Notification.permission === "granted" &&
    configuracionNotificaciones.activasEnDispositivo !== false;
  mensajeConfiguracion.hidden = true;

  cambiarOpcionesNotificaciones();
  emergenteNotificaciones.showModal();
}

history.replaceState({ pantalla: "inicio" }, "");

window.addEventListener("popstate", function (evento) {
  mostrarPantallaDesdeHistorial(evento.state);
});

emergenteMenu.addEventListener("cancel", function (evento) {
  evento.preventDefault();
  history.back();
});

emergenteNotificaciones.addEventListener("cancel", function (evento) {
  evento.preventDefault();
  history.back();
});

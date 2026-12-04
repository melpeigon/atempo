// Una sola ficha se coloca dentro de la tarjeta elegida, conservando sus eventos.
const posicionOriginalFicha = document.createComment("Posición de la ficha fuera de Personas");
fichaPersona.before(posicionOriginalFicha);
let estadoPanelPersona = null;
let temporizadorScrollPersona = null;
const animacionesPersonas = new Map();

function animarDetallePersona(detalle, desde, hasta, alTerminar) {
  animacionesPersonas.get(detalle)?.cancel();
  animacionesPersonas.delete(detalle);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    alTerminar?.();
    return;
  }
  const animacion = detalle.animate(
    [{ height: `${desde}px` }, { height: `${hasta}px` }],
    { duration: 240, easing: "cubic-bezier(0.22, 0.75, 0.3, 1)" }
  );
  animacionesPersonas.set(detalle, animacion);
  animacion.onfinish = () => {
    animacionesPersonas.delete(detalle);
    alTerminar?.();
  };
}

function abrirPanelPersona(guardarEnHistorial) {
  clearTimeout(temporizadorScrollPersona);
  const anterior = estadoPanelPersona;
  const estadoHistorial = history.state?.pantalla === "persona" ? history.state : null;
  const desdeInicio = !pantallaInicio.hidden;
  const origen = anterior?.origen || estadoHistorial?.origenPersona || (desdeInicio ? "inicio" : "personas");
  const scrollOrigen = anterior?.y ?? estadoHistorial?.scrollPersona ?? window.scrollY;
  const mismaPersona = anterior?.id === idPersonaSeleccionada;
  const boton = [...listaPersonasCompleta.querySelectorAll(".fila-persona-completa")]
    .find(elemento => elemento.dataset.id === String(idPersonaSeleccionada));
  if (!boton) return;
  if (!mismaPersona) cerrarPanelPersona();

  if (guardarEnHistorial) {
    // Conserva también la posición de Inicio al cerrar la tarjeta antes de volver.
    if (desdeInicio && !estadoHistorial) {
      history.replaceState({ ...history.state, scrollInicio: window.scrollY }, "");
    }
    const datos = {
      pantalla: "persona", idPersona: idPersonaSeleccionada, origenPersona: origen,
      scrollPersona: scrollOrigen,
    };
    if (estadoHistorial) history.replaceState(datos, "");
    else registrarPantalla("persona", datos);
  }

  // Ambos accesos muestran la misma lista y el mismo contenido desplegado.
  pantallaInicio.hidden = true;
  pantallaPersonasDesdeApp.hidden = false;
  const tarjeta = boton.closest(".tarjeta-persona-desplegable");
  const detalle = tarjeta.querySelector(".detalle-persona-desplegable");
  const alturaAnterior = detalle.getBoundingClientRect().height;
  animacionesPersonas.get(detalle)?.cancel();
  detalle.hidden = false;
  detalle.append(fichaPersona);
  fichaPersona.setAttribute("aria-labelledby", boton.id);
  fichaPersona.hidden = false;
  tarjeta.classList.add("persona-desplegada");
  boton.setAttribute("aria-expanded", "true");
  estadoPanelPersona = { id: idPersonaSeleccionada, origen, tarjeta, detalle, foco: boton, y: scrollOrigen };
  if (!mismaPersona) {
    animarDetallePersona(detalle, alturaAnterior, detalle.scrollHeight);
    boton.focus({ preventScroll: true });
    temporizadorScrollPersona = setTimeout(() => {
      const limites = boton.getBoundingClientRect();
      if (limites.top < 16 || limites.bottom > window.innerHeight - 116) {
        window.scrollBy({
          top: limites.top - 16,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }
    }, 260);
  }
  actualizarSeleccionMenuInferior("personas");
}

function cerrarPanelPersona(animar = true) {
  clearTimeout(temporizadorScrollPersona);
  const estado = estadoPanelPersona;
  estadoPanelPersona = null;
  const altura = estado?.detalle?.getBoundingClientRect().height || 0;
  fichaPersona.hidden = true;
  fichaPersona.removeAttribute("aria-labelledby");
  posicionOriginalFicha.after(fichaPersona);
  if (estado?.tarjeta) {
    estado.tarjeta.classList.remove("persona-desplegada");
    estado.foco.setAttribute("aria-expanded", "false");
    if (animar) animarDetallePersona(estado.detalle, altura, 0, () => { estado.detalle.hidden = true; });
    else {
      animacionesPersonas.get(estado.detalle)?.cancel();
      animacionesPersonas.delete(estado.detalle);
      estado.detalle.hidden = true;
    }
  }
  return estado;
}

function prepararRenderPersonas() {
  const id = estadoPanelPersona?.id ?? null;
  if (id) cerrarPanelPersona(false);
  for (const animacion of animacionesPersonas.values()) animacion.cancel();
  animacionesPersonas.clear();
  return id;
}

function bajarPanelPersona() {
  if (!estadoPanelPersona) return;
  if (estadoPanelPersona.origen === "inicio") {
    // Recoger la tarjeta mantiene la lista; Atrás sigue llevando a Inicio.
    const estado = cerrarPanelPersona();
    history.replaceState({ pantalla: "personas" }, "");
    estado.foco.focus({ preventScroll: true });
  } else {
    history.back();
  }
}

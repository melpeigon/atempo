const NOMBRE_CACHE = "atempo-v99";

const ARCHIVOS_PRINCIPALES = [
  "./",
  "./index.html",
  "./invitaciones.html",
  "./bienvenida.html",
  "./manifest.json",
  "./css/base.css",
  "./css/base.css?v=20261204-1",
  "./css/inicio.css?v=20261204-1",
  "./css/fichas.css",
  "./css/formularios.css",
  "./css/calendario.css",
  "./css/menu.css",
  "./css/novedades.css",
  "./css/guia.css",
  "./css/instalacion.css",
  "./css/acceso.css",
  "./css/invitaciones.css",
  "./css/bienvenida.css",
  "./css/menu-inferior.css",
  "./css/personas.css",
  "./css/compartir.css",
  "./css/responsive.css",
  "./js/app.js",
  "./js/supabase.js",
  "./js/configuracion.js",
  "./js/seguimiento.js",
  "./js/datos-supabase.js",
  "./js/novedades.js",
  "./js/autenticacion.js",
  "./js/invitaciones.js?v=20261203-1",
  "./js/bienvenida.js",
  "./js/actividades.js",
  "./js/formulario-actividades.js",
  "./js/calendario.js",
  "./js/panel-persona.js",
  "./js/menu-inferior.js",
  "./js/compartir.js",
  "./js/menu.js",
  "./js/guia.js",
  "./js/instalacion.js",
  "./js/navegacion.js",
  "./Branding/logos/SVG/logo oscuro.svg",
  "./Branding/logos/SVG/simbolo solo.svg",
  "./Branding/logos/SVG/fabicon.svg",
  "./Branding/logos/PNG/simbolo-180.png",
  "./Branding/logos/PNG/simbolo-192.png",
  "./Branding/logos/PNG/simbolo-512.png",
  "./Branding/iconos/SVG/bebe.svg",
  "./Branding/iconos/SVG/catequesis.svg",
  "./Branding/iconos/SVG/cumplea%C3%B1os.svg",
  "./Branding/iconos/SVG/dentista.svg",
  "./Branding/iconos/SVG/dia.svg",
  "./Branding/iconos/SVG/futbol.svg",
  "./Branding/iconos/SVG/guia.svg",
  "./Branding/iconos/SVG/gym.svg",
  "./Branding/iconos/SVG/hora.svg",
  "./Branding/iconos/SVG/mama.svg",
  "./Branding/iconos/SVG/medico.svg",
  "./Branding/iconos/SVG/musica.svg",
  "./Branding/iconos/SVG/personalizado.svg",
  "./Branding/iconos/SVG/ni%C3%B1o.svg",
  "./Branding/iconos/SVG/notificaciones.svg",
  "./Branding/iconos/SVG/pael.svg",
  "./Branding/iconos/SVG/papa.svg",
  "./Branding/iconos/SVG/peluqueria.svg",
  "./Branding/iconos/SVG/recordatorio.svg",
  "./Branding/iconos/SVG/recurrente.svg",
  "./Branding/iconos/SVG/tarea.svg",
  "./Branding/iconos/SVG/ni%C3%B1a.svg",
  "./Branding/iconos/SVG/abuela.svg",
  "./Branding/iconos/SVG/abuelo.svg",
  "./Branding/iconos/SVG/beba.svg",
  "./Branding/iconos/SVG/baile.svg",
  "./Branding/iconos/SVG/hoy.svg",
  "./Branding/iconos/SVG/compartir.svg",
  "./Branding/iconos/SVG/baloncesto.svg",
  "./Branding/iconos/SVG/celebraci%C3%B3n.svg",
  "./Branding/iconos/SVG/dibujo.svg",
  "./Branding/iconos/SVG/entrega.svg",
  "./Branding/iconos/SVG/estetica.svg",
  "./Branding/iconos/SVG/examen.svg",
  "./Branding/iconos/SVG/excursion.svg",
  "./Branding/iconos/SVG/festival.svg",
  "./Branding/iconos/SVG/idiomas.svg",
  "./Branding/iconos/SVG/nadar.svg",
  "./Branding/iconos/SVG/reunion.svg",
  "./Branding/iconos/SVG/running.svg",
  "./Branding/iconos/SVG/teatro.svg",
  "./Branding/iconos/SVG/terapia.svg",
  "./Branding/iconos/SVG/vacuna.svg",
  "./Branding/iconos/SVG/yoga.svg"
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(NOMBRE_CACHE).then(function (cache) {
      return cache.addAll(ARCHIVOS_PRINCIPALES);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys()
      .then(function (nombresCache) {
        const cachesAntiguas = nombresCache.filter(function (nombreCache) {
          return nombreCache !== NOMBRE_CACHE;
        });

        return Promise.all(
          cachesAntiguas.map(function (nombreCache) {
            return caches.delete(nombreCache);
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (evento) {
  if (evento.request.method !== "GET") {
    return;
  }

  evento.respondWith(
    fetch(evento.request)
      .then(function (respuestaInternet) {
        const copiaRespuesta = respuestaInternet.clone();

        if (respuestaInternet.ok || respuestaInternet.type === "opaque") {
          caches.open(NOMBRE_CACHE).then(function (cache) {
            cache.put(evento.request, copiaRespuesta);
          });
        }

        return respuestaInternet;
      })
      .catch(function () {
        return caches.match(evento.request).then(function (respuestaGuardada) {
          if (respuestaGuardada) {
            return respuestaGuardada;
          }

          if (evento.request.mode === "navigate") {
            return caches.match("./index.html");
          }

          return Response.error();
        });
      })
  );
});

self.addEventListener("notificationclick", function (evento) {
  evento.notification.close();
  const destino = new URL(
    evento.notification.data?.url || "./",
    self.registration.scope
  ).href;

  evento.waitUntil(
    abrirAtempoDesdeNotificacion(destino)
  );
});

async function abrirAtempoDesdeNotificacion(destino) {
  const ventanasAbiertas = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });

  for (const ventana of ventanasAbiertas) {
    if (!ventana.url.startsWith(self.registration.scope)) {
      continue;
    }

    try {
      await ventana.focus();

      if ("navigate" in ventana && ventana.url !== destino) {
        await ventana.navigate(destino);
      }

      return ventana;
    } catch (error) {
      console.log("No se pudo recuperar la ventana de Atempo:", error);
    }
  }

  return self.clients.openWindow(destino);
}

self.addEventListener("push", function (evento) {
  let datosNotificacion = {
    titulo: "Atempo",
    mensaje: "Tienes un nuevo aviso.",
    url: "./",
  };

  if (evento.data) {
    try {
      const datosRecibidos = evento.data.json();

      datosNotificacion.titulo =
        datosRecibidos.titulo || datosRecibidos.title || datosNotificacion.titulo;
      datosNotificacion.mensaje =
        datosRecibidos.mensaje || datosRecibidos.body || datosNotificacion.mensaje;
      datosNotificacion.url = datosRecibidos.url || datosNotificacion.url;
      datosNotificacion.tag = datosRecibidos.tag;
    } catch (error) {
      datosNotificacion.mensaje = evento.data.text();
    }
  }

  evento.waitUntil(
    self.registration.showNotification(datosNotificacion.titulo, {
      body: datosNotificacion.mensaje,
      icon: "./Branding/logos/PNG/simbolo-192.png",
      badge: "./Branding/logos/PNG/simbolo-192.png",
      tag: datosNotificacion.tag || "aviso-atempo",
      data: {
        url: datosNotificacion.url,
      },
    })
  );
});

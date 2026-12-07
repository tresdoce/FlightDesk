// Service worker de los avisos del FlightDesk: recibe el push que manda el equipo y muestra la notificación.
// El mensaje llega cifrado de punta a punta; el navegador lo descifra antes de pasárselo acá.
// Formato: {"t": título, "b": texto, "u": link a la página del equipo, "g": etiqueta}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (_) {
    d = { b: e.data ? e.data.text() : "" };
  }
  const avion = typeof d.g === "string" && d.g.startsWith("avion-");
  e.waitUntil(
    self.registration.showNotification(d.t || "FlightDesk", {
      body: d.b || "",
      icon: "icono-192.png",
      badge: "insignia.png",
      tag: d.g || undefined,
      renotify: !!d.g,
      data: { u: d.u || "" },
      actions: avion && d.u ? [{ action: "ver", title: "Ver en el mapa" }] : [],
    })
  );
});

// Tocar el aviso abre la página del FlightDesk (funciona si el celular está en el mismo Wi-Fi)
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const u = e.notification.data && e.notification.data.u;
  if (!u) return;
  e.waitUntil(self.clients.openWindow(e.action === "ver" ? u + "#vivo" : u));
});

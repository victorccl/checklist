/* Deixa o formulário em branco abrir mesmo sem sinal, depois da primeira vez. Guarda só a página. */
const C = "formulario-1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add("./"))) });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try {
      const r = await fetch(e.request, { signal: AbortSignal.timeout(6000) });
      if (r.ok) await c.put("./", r.clone());
      return r;
    } catch { return (await c.match("./")) || Response.error() }
  })());
});

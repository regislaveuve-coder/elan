// Garde l'appli et ses vidéos sur le téléphone. La version arrive par l'adresse : sw.js?v=1.2.3
const V = new URL(location).searchParams.get('v') || '0', COQUE = 'elan-' + V, MEDIAS = 'elan-medias';
const FICHIERS = ['index.html', `app.css?v=${V}`, `app.js?v=${V}`, `donnees.js?v=${V}`, `medias.js?v=${V}`, 'font/lexend.woff2', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(COQUE);
  await Promise.all(FICHIERS.map(async f => { const r = await fetch(f + (f.includes('?') ? '&' : '?') + 'frais=' + V, { cache: 'no-store' }); if (!r.ok) throw new Error(f); await c.put(f, r); }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('elan-') && k !== COQUE && k !== MEDIAS) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json')) return;
  if (e.request.mode === 'navigate') return e.respondWith((async () => (await (await caches.open(COQUE)).match('index.html')) || fetch(e.request))());
  e.respondWith((async () => {
    const r = await caches.match(e.request.url); if (!r) return fetch(e.request);
    const plage = /bytes=(\d*)-(\d*)/.exec(e.request.headers.get('range') || ''); if (!plage) return r;
    // les lecteurs vidéo demandent des morceaux : on les découpe dans le fichier enregistré
    const b = await r.blob(), t = b.size; let d = plage[1] ? +plage[1] : t - +plage[2], f = plage[1] && plage[2] ? Math.min(+plage[2], t - 1) : t - 1; d = Math.max(0, d);
    if (d >= t) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${t}` } });
    return new Response(b.slice(d, f + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${d}-${f}/${t}`, 'Content-Length': f - d + 1, 'Accept-Ranges': 'bytes' } });
  })());
});

// RÃÂÃÂ©seau d'abord (les mises ÃÂÃÂ  jour arrivent tout de suite), cache en secours hors ligne.
var CACHE = "muscu-v28";
var FILES = ["./", "manifest.webmanifest", "favicon.svg", "favicon-48.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k.indexOf("muscu-") === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  var key = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){ var copy = r.clone(); e.waitUntil(caches.open(CACHE).then(function(c){ return c.put(key, copy); })); }
    return r;
  }).catch(function(){ return caches.match(key).then(function(r){ return r || Response.error(); }); }));
});

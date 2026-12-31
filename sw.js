// L’app s’ouvre tout de suite, même avec un réseau faible en salle :
// page : réseau d’abord, mais la copie gardée prend le relais après 2,5 s (la mise à jour sert à l’ouverture suivante)
// images : copie gardée d’abord. Une image qui change doit changer de nom.
var CACHE = "muscu-v45", PICS = "objecfit-img-1";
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
  var u = new URL(e.request.url); if(e.request.method !== "GET" || u.origin !== location.origin) return;
  var pic = u.pathname.indexOf("/img/") > -1, box = pic ? PICS : CACHE, key = e.request.mode === "navigate" ? "./" : e.request;
  var net = function(){ return fetch(e.request).then(function(r){
    if(r.ok){ var copy = r.clone(); return caches.open(box).then(function(c){ return c.put(key, copy); }).catch(function(){}).then(function(){ return r; }); }
    return r;
  }); };
  e.respondWith(caches.open(box).then(function(c){ return c.match(key); }).then(function(old){
    if(!old) return net();
    if(pic) return old;
    var n = net(); e.waitUntil(n.catch(function(){}));
    return Promise.race([n, new Promise(function(ok){ setTimeout(function(){ ok(old.clone()); }, 2500); })]).then(function(r){ return r.ok ? r : old; }, function(){ return old; });
  }));
});

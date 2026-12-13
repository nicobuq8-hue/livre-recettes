/* Service worker — généré par build-sw.py (ne pas modifier à la main) */
const CACHE = "livre-recettes-95840390e5";
const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/ajout.js",
  "js/app.js",
  "js/recettes.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "img/ajout-blanquette-de-veau.jpg",
  "img/ajout-gyozas-poulet.jpg",
  "img/ajout-navettes.jpg",
  "img/ajout-pain-epices-lignac.jpg",
  "img/ajout-pate-de-tete-de-porc.jpg",
  "img/ajout-tartiflette-traditionnelle.jpg",
  "img/ajout-tete-de-veau-sauce-gribiche.jpg",
  "img/boeuf-marrons.jpg",
  "img/boudin-blanc.jpg",
  "img/brioche.jpg",
  "img/buns.jpg",
  "img/cassoulet.jpg",
  "img/clafoutis-pommes-tatin.jpg",
  "img/coulant-chocolat.jpg",
  "img/crumble-aux-pommes.jpg",
  "img/flan-patissier-quentin-lechat.jpg",
  "img/fondant-aux-pommes.jpg",
  "img/fondant-chocolat.jpg",
  "img/gateau-courgettes-corinne.jpg",
  "img/langue-boeuf-sauce-piquante.jpg",
  "img/mousse-chocolat.jpg",
  "img/omelette-norvegienne.jpg",
  "img/paella-fernande.jpg",
  "img/pate-brisee.jpg",
  "img/pate-campagne-rustique.jpg",
  "img/pate-pizza-patons.jpg",
  "img/polenta.jpg",
  "img/quenelles-poisson-nantua.jpg",
  "img/savarin-francoise.jpg",
  "img/souffle-fromage.jpg",
  "img/tarte-citron-meringuee.jpg",
  "img/terrine-deux-poissons.jpg",
  "img/terrine-saumon.jpg",
  "data/recettes-ajoutees.json",
  "data/recettes-masquees.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req, { cache: "no-cache" }).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});

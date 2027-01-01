/* Keeps a copy of Cotla on the device, so it also opens without internet. Raise the number after every change.
   hilo-75 (Manager, founder: "it goes slow"):
   - Install keeps only what the app needs to open (pages, scripts, style, fonts, icons). The photos are kept
     later, one by one, when the page asks for it after it has loaded ("warm"), or when a photo is first shown.
     So after the first full visit everything still works offline, but the first visit does not fight the photos.
   - Files are fetched fresh at install ("reload"), so the 10-minute web cache cannot mix old and new files.
   - Then every file comes from the copy on the device first; only a file that is not kept yet uses the internet.
     A new version arrives with a new NAME (the phone checks sw.js by itself).
   hilo-77 (Tester LOW 2 and LOW 4):
   - Install and every later fetch ask with "no-cache": the browser checks with the server and gets a short
     "not changed" answer for a file it already has, so the first visit no longer downloads the app twice
     (was "reload", about 0.9 MB again), and a new version can never use an old photo or reader file from the
     10-minute web cache.
   - The new version takes over at once (skipWaiting, clients.claim); hilo.js reloads the page once, with a
     guard, so one reload is enough to get the new version.
   hilo-78 (Tester LOW B): only one warm-up runs at a time (a reload joins the one already running), a photo
   already kept is skipped, and a photo that is already on its way (warm-up or screen) is waited for, not
   fetched a second time.
   hilo-79: the new faceless sheep and the new name Cotla (the cache name keeps the old "hilo-" prefix).
   hilo-80: the plain letter C as the app icon (language and product texts stay as in hilo-79), a lighter sheep head and legs,
   the page recovers by itself if a script arrives empty (index.html), and "Inicio" / "Accueil" for Home in the helper.
   hilo-81: Tester's 3 LOW items (recovery note in the chosen language, back legs 3:1 on the intro glow, retry flag scoped). */
var NAME = "hilo-81",FILES=["./","index.html","hilo.css","content.js","new-fibres.js","eu-fibres.js","es.js","fr.js","local-notes-fr.js","origins-fr.js","label.js","lines.js","photo.js","shops.js","photos.js","garments.js","score.js","origins.js","hilo.js","motion.js","hilo-sheep.js","intro.js","guide.js","sheep-faq.js","helper.js","sheep-faq-fr.js","photos/silk-cloth.webp","photos/cotton-cloth.webp","photos/linen-cloth.webp","photos/wool-cloth.webp","photos/viscose-cloth.webp","photos/hemp-cloth.webp","photos/merino-cloth.webp","photos/acetate-cloth.webp","photos/pp-cloth.webp","photos/lyocell-cloth.webp","photos/acrylic-stash.webp","photos/elastane-yarn.webp","photos/garments/g-cotton-polo.webp","photos/garments/g-cotton-shirt.webp","photos/garments/g-hemp-shirt.webp","photos/garments/g-linen-shirt.webp","photos/garments/g-nylon-jacket.webp","photos/garments/g-poly-shirt.webp","photos/garments/g-silk-shirt.webp","photos/garments/g-sweater.webp","photos/garments/g-tee.webp","photos/garments/g-viscose-blouse.webp","photos/garments/g-viscose-dress.webp","photos/garments/g-wool-socks.webp","photos/garments/g-wool-sweater.webp","photos/garments/g-wool-trousers.webp","photos/origins/cotton-boll.webp","photos/origins/flax-field.webp","photos/origins/wool-sheep.webp","photos/origins/silkworms-leaves.webp","photos/origins/pulp-bales.webp","photos/origins/plastic-pellets-blue.webp","photos/origins/merino.webp","photos/origins/hemp-field.webp","photos/origins/acrylic-yarn.webp","photos/origins/alpaca.webp","photos/origins/angora.webp","photos/origins/banana-abaca.webp","photos/origins/beech-forest.webp","photos/origins/camel.webp","photos/origins/cashmere-goats.webp","photos/origins/cotton-field.webp","photos/origins/cotton-flower.webp","photos/origins/cotton-seeds.webp","photos/origins/elastane-fibre.webp","photos/origins/eucalyptus-leaves.webp","photos/origins/eucalyptus-plantation.webp","photos/origins/flax-fibre.webp","photos/origins/hemp-fibre.webp","photos/origins/jute-field.webp","photos/origins/kapok-pod.webp","photos/origins/llama.webp","photos/origins/metal-yarn.webp","photos/origins/mohair-goat.webp","photos/origins/pe-pellets.webp","photos/origins/polyamide-pellets.webp","photos/origins/pu-foam.webp","photos/origins/ramie.webp","photos/origins/recycled-wool.webp","photos/origins/rubber-sheet.webp","photos/origins/rubber-tree.webp","photos/origins/vicuna.webp","photos/origins/wool-yarn.webp","photos/origins/yak.webp","photos/origins/cotton-waste.webp","photos/origins/pla-filament.webp","manifest.webmanifest","icon-180.png","fonts/LibreCaslonDisplay.woff2","fonts/HankenGrotesk.woff2"];
var CORE=FILES.filter(function(f){return f.indexOf("photos/")!==0}),PHOTOS=FILES.filter(function(f){return f.indexOf("photos/")===0});
function fresh(f){return new Request(f,{cache:"no-cache"})}
self.addEventListener("install",function(e){e.waitUntil(caches.open(NAME).then(function(c){return c.addAll(CORE.map(fresh)).then(function(){return Promise.all([c.add(fresh("shops-local/shops-local.js")).catch(function(){}),c.add(fresh("brands-local/brands-local.js")).catch(function(){})])})}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("hilo-")===0&&n!==NAME}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* Three quiet lanes, each one photo at a time, so a screen the person opens is never slowed down by this
   (one lane alone waited too long on each photo on a slow phone network). */
var warming=null,busy={};
function key(u){return new URL(u,location.href).href.split("?")[0]}
function warm(){return warming||(warming=caches.open(NAME).then(function(c){function lane(i){return PHOTOS.filter(function(f,j){return j%3===i}).reduce(function(p,f){return p.then(function(){var k=key(f);return busy[k]||c.match(f).then(function(r){if(r)return;return busy[k]||(busy[k]=fetch(fresh(f)).then(function(x){if(x.ok)return c.put(f,x)}).catch(function(){}).then(function(){delete busy[k]}))})})},Promise.resolve())}return Promise.all([lane(0),lane(1),lane(2)])}).then(function(){warming=null},function(){warming=null}))}
/* From the internet; the copy is kept, and others asking for the same file meanwhile wait for it. */
function net(e,k){var q=fetch(e.request.mode==="navigate"?e.request:new Request(e.request,{cache:"no-cache"}));if(!busy[k])busy[k]=q.then(function(r){if(r.ok){var copy=r.clone();return caches.open(NAME).then(function(c){return c.put(e.request,copy)})}}).catch(function(){}).then(function(){delete busy[k]});return q}
self.addEventListener("message",function(e){if(e.data==="warm")e.waitUntil(warm())});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  /* hilo-69 (Tester LOW 8): the fonts never change, so they come from the copy on the device first (no ERR_CACHE_MISS on reload). */
  if(/\/fonts\/[^/]+\.woff2$/.test(new URL(e.request.url).pathname))return e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request)}));
  var k=key(e.request.url);
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){return hit||(busy[k]?busy[k].then(function(){return caches.match(e.request,{ignoreSearch:true})}).then(function(h){return h||net(e,k)}):net(e,k))}));
});

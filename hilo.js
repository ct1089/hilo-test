/* Cotla: all screens. Fabric facts come from content.js and new-fibres.js, shops from shops.js, label reading from label.js and photo.js.
   Nothing is sent anywhere. Saved garments stay on the person's own device. */
(function(){
"use strict";
var C=window.VEZELWIJS_CONTENT,$=function(s,r){return(r||document).querySelector(s)},main=$("#main");
/* Every fibre has its own thread. Plants are blue, animals camel, remade plants cream, synthetics burgundy. */
var THREAD={cotton:"#1D335C","organic-cotton":"#2F4F86",linen:"#7590BC",hemp:"#4C6A9A",wool:"#B68A4A",merino:"#C9A263",cashmere:"#DCC08F",silk:"#DDA63F","recycled-cotton":"#5B7DB3",banana:"#A3B5D3","natural-rubber":"#233F70","recycled-wool":"#A67C3F",alpaca:"#8F6A38",llama:"#D1B07A",mohair:"#E3CFA6",eucalyptus:"#C2C0B9",rubber:"#A9A79F",viscose:"#DDD0B4",modal:"#C9B78F",lyocell:"#E6DDCB",polyester:"#6E1F2E",polyamide:"#97404F",acrylic:"#4C1220",elastane:"#B4707B",polypropylene:"#7F5560"};
/* Threads for the EU fibre names of eu-fibres.js, in the colour family of their type. */
(function(){var t={kapok:"#3A5A8C",jute:"#5F7FAF",ramie:"#8DA6CC",yak:"#7A5A2E",camel:"#C79A55",angora:"#EAD9B5",vicuna:"#A47A40",acetate:"#D5C59E",triacetate:"#BFAE86",cupro:"#EDE4D2",polyurethane:"#561826",elastomultiester:"#8A3346",elastolefin:"#4A1420",modacrylic:"#9E4A5C",polyethylene:"#7D2A3A",polylactide:"#B06070",metal:"#B8B6AF"};for(var k in t)if(!THREAD[k])THREAD[k]=t[k]})();
var COL={plant:["#1D335C"],animal:["#B68A4A"],regenerated:["#DDD0B4"],synthetic:["#6E1F2E"],unknown:["#C2C0B9","#D8D6D0","#A9A79F"]};
var KIND={plant:"Plant fibre",animal:"Animal fibre",regenerated:"Regenerated fibre",synthetic:"Synthetic fibre",unknown:"Not known"};
var SHAPES=[["sweater","Sweater"],["polo","Polo shirt"],["tee","T-shirt"],["trousers","Trousers"]];
var state={item:{id:"",text:"",shape:"sweater",name:"",wash:""},group:"",fq:"",reading:false,check:null,shape:"sweater",result:null,saved:[],cmp:["100% linen","60% cotton, 40% polyester"],q:"",ct:"",cf:"",depth:0,shop:0,store:0,brand:0,at:-1,photo:null,draft:"",home:0};

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function num(n){var t=HILO_LABEL.num(n);return LANG==="en"?t:t.replace(".",",")}
/* Language. The code, the saved garments and the label reader always keep English words.
   Only what is shown is translated, with the texts in es.js and fr.js. A text without a translation stays English. */
var LANG="en",ES=window.HILO_ES,FR=window.HILO_FR||{ui:{},facts:{}},FRL=window.HILO_FR_LOCAL||{notes:{}};
function D(){return LANG==="fr"?FR:ES}
function T(s){var t=LANG!=="en"&&D().ui[s]||s,a=arguments;return t.replace(/\{(\d)\}/g,function(m,i){return a[+i+1]})}
/* Fact texts of a fabric or symbol in the chosen language. */
function fact(o,k){var e=LANG!=="en"&&D().facts[o.id],v=k==="name"&&o.names?o.names:o[k];return e&&e[k]||LANG!=="en"&&v[LANG]||v.en}
/* "algodón egipcio": the extra words of the label stay visible after the fibre name, as written. */
function fibre(x){var e=x.extra?" ("+x.extra+")":"";
  if(LANG==="en"||!x.f)return x.name+e;
  if(LANG==="fr"){var m=fact(x.f,"name").replace(/ \(.*/,"");return(m===(x.f.names||x.f.name).en.replace(/ \(.*/,"")?x.name:/^Recycled /.test(x.name)&&!/^recycled-/.test(x.f.id)?m+(/^(laine|soie|viscose|ramie|fibre)/i.test(m)?" recyclée":" recyclé"):m)+e}
  var n=fact(x.f,"name").replace(/ \(.*/,"");return(/^Recycled /.test(x.name)&&!/^recycled-/.test(x.f.id)?n+(/a$/.test(n)?" reciclada":" reciclado"):n)+e;
}
/* The words of a label, as shown. The label reader understands these words in both languages. */
/* "Lining (Sleeves)": the lining of the sleeves. Both words are translated. */
function part(n){var m=/^(.+) \((.+)\)$/.exec(n);if(m)return part(m[1])+" ("+part(m[2]).toLowerCase()+")";return n==="Back"&&LANG==="es"?T("Back part"):T(n)}
function list(p){return p.list.map(function(x){return num(x.p)+"% "+fibre(x).toLowerCase()}).join(", ")}
/* hilo-40: French puts a space before the colon ("Votre étiquette : …"). Only for shown text, not for what is parsed. */
function CL(){return LANG==="fr"?" : ":": "}
function head(r){return(r.part?part(r.part)+": ":"")+list(r)}
function full(r){return[head(r)].concat(r.others.map(function(o){return part(o.part)+": "+list(o)}),silent(r)).join("\n")}
/* Parts that the shop says nothing about, such as "Waistband: not stated by the shop". */
function silent(r){return(r.missing||[]).map(function(n){return part(n)+": "+T("not stated by the shop")})}
function local(t){var r=HILO_LABEL.read(t);return r.ok?full(r):t}
/* A photo proposal can have a "?" in it, so only the known names are changed there. */
function proposal(t){
  if(LANG==="en")return t;
  return t.split("\n").map(function(l){var m=/^([^:%]+): /.exec(l);return(m?part(m[1])+": ":"")+l.slice(m?m[0].length:0).split(", ").map(function(w){var r=HILO_LABEL.read("100% "+w.replace(/^(\?|[\d.]+)% /,""));return r.ok&&r.list[0].f?w.match(/^(\?|[\d.]+)/)[0].replace(".",",")+"% "+fibre(r.list[0]).toLowerCase():w}).join(", ")}).join("\n");
}
function setLang(l){
  LANG=l==="es"&&ES?"es":l==="fr"?"fr":"en";document.documentElement.lang=LANG;document.title=T("Cotla: what are you really wearing?");
  document.querySelectorAll("[data-t]").forEach(function(b){b.textContent=T(b.dataset.t)});
  $(".wordmark").setAttribute("aria-label",T("Cotla, home"));$(".tabs").setAttribute("aria-label",T("Main"));
  /* hilo-40 (founder): three short codes, EN · ES · FR. The chosen one is pressed. */
  var b=$("#lang");b.setAttribute("aria-label",T("Language"));b.querySelectorAll("[data-lang]").forEach(function(x){x.setAttribute("aria-pressed",String(x.dataset.lang===LANG))});topHeart();
}
/* For searching: small letters and no accents, so "algodon" finds "algodón". */
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim()}
function paint(r){var u=0;r.list.forEach(function(x){x.c=x.f?THREAD[x.f.id]||COL[x.type][0]:COL.unknown[u++%3]});return r}
function read(t){var r=paint(HILO_LABEL.read(t));(r.others||[]).forEach(paint);return r}

/* Saved garments, on this device only. */
var WASH=[["30","30 degrees"],["40","40 degrees"],["60","60 degrees"],["hand","Hand wash"],["no","Do not wash"]];
/* The example garments of the design overview are never stored. */
function mine(g){return!/^demo/.test(g.id)}
function store(){try{localStorage.setItem("hilo-garments",JSON.stringify(state.saved.filter(mine)));return true}catch(e){return false}}
try{state.saved=JSON.parse(localStorage.getItem("hilo-garments")||"[]").filter(function(g){return g&&typeof g.text==="string"&&mine(g)&&HILO_LABEL.read(g.text).ok&&SHAPES.some(function(s){return s[0]===g.shape})})}catch(e){state.saved=[]}
function shapeName(s){return T(SHAPES.filter(function(x){return x[0]===s})[0][1])}
function open(g){state.item={id:g.id||"",text:g.text,shape:g.shape,name:g.name||"",wash:g.wash||"",scan:!!g.scan};if(g.src)state.item.src=g.src;if(typeof g.pic==="string"&&gById(g.pic))state.item.pic=g.pic;state.result=read(g.text);state.shape=g.shape;go("result")}
function keep(){var i=state.saved.findIndex(function(g){return g.id===state.item.id});if(i>-1){state.saved[i]=state.item;store()}}
/* hilo-19: Likes and History. Both stay only in this browser (localStorage). Nothing is sent anywhere.
   A like keeps only what is needed to show the product or fabric again. History keeps the words Cotla read and
   the result it showed, never the label photo, and only the last 100. */
var LIKES=[],PAST=[],MAXH=100,HEART={},pastN=0;
function str(s,n){return typeof s==="string"&&s.length>0&&s.length<=(n||200)}
function likeKey(x){return x.k==="f"?"f:"+x.id:"p:"+(x.t==="b"?"b:":"")+x.shop+"|"+x.name}
function goodLike(x){return!!x&&(x.k==="f"&&!!fabricById(x.id)||x.k==="p"&&str(x.name)&&str(x.shop)&&str(x.comp,400)&&(!x.link||web(x.link))&&(!x.shape||str(x.shape,20))&&(!x.t||x.t==="b")&&(!x.photo||(x.t==="b"?bpic(x.photo):own(x.photo))))}
function okPast(h){return!!h&&typeof h.t==="number"&&isFinite(h.t)&&str(h.id,40)&&(/^(scan|typed)$/.test(h.k)&&str(h.text,600)&&Array.isArray(h.parts)||/^(fabrics|shops)$/.test(h.k)&&str(h.q,60))}
function likesKeep(){try{localStorage.setItem("hilo-likes",JSON.stringify(LIKES));return true}catch(e){return false}}
function pastKeep(){try{localStorage.setItem("hilo-history",JSON.stringify(PAST));return true}catch(e){return false}}
try{LIKES=JSON.parse(localStorage.getItem("hilo-likes")||"[]").filter(goodLike)}catch(e){LIKES=[]}
try{PAST=JSON.parse(localStorage.getItem("hilo-history")||"[]").filter(okPast).slice(0,MAXH)}catch(e){PAST=[]}
function liked(k){return LIKES.some(function(x){return likeKey(x)===k})}
/* The heart. aria-pressed tells a screen reader whether it is on. hilo-40 (founder): a plain heart, outline, filled when liked. */
var HEARTSVG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.2l-1.3-1.2C6 14.8 3 12.1 3 8.7 3 6 5.1 3.9 7.8 3.9c1.6 0 3.1.8 4.2 2 1.1-1.2 2.6-2 4.2-2C18.9 3.9 21 6 21 8.7c0 3.4-3 6.1-7.7 10.3z"/></svg>';
/* The heart in the header is filled when anything is liked. */
function topHeart(){var t=document.querySelector&&document.querySelector(".liketop");if(t&&t.classList)t.classList.toggle("on",LIKES.length>0)}
function heart(x,label){var k=likeKey(x);HEART[k]=x;return'<button type="button" class="heart" data-like="'+esc(k)+'" aria-pressed="'+liked(k)+'" aria-label="'+esc(T("Like: {0}",label))+'">'+HEARTSVG+'</button>'}
function like(k){
  var i=LIKES.findIndex(function(x){return likeKey(x)===k}),x=HEART[k],ok;
  if(i>-1)LIKES.splice(i,1);else if(x&&goodLike(x))LIKES.unshift(x);else return;
  ok=likesKeep();topHeart();document.querySelectorAll("[data-like]").forEach(function(b){if(b.dataset.like===k)b.setAttribute("aria-pressed",i<0)});
  /* hilo-46: a new like makes the heart pop once, with an ecru ring. Not with "reduce motion". */
  if(i<0&&!calm())document.querySelectorAll("[data-like]").forEach(function(b){if(b.dataset.like!==k)return;b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")});
  /* On the Liked screen an item that is no longer liked goes away at once. Focus moves to the next heart, or to the title. */
  if(i>-1&&now==="saved")document.querySelectorAll("[data-like]").forEach(function(b){if(b.dataset.like!==k)return;var row=b.closest(".frow,.liked > div");if(!row)return;
    var all=[].slice.call(document.querySelectorAll("main [data-like]")),n=all[all.indexOf(b)+1]||all[all.indexOf(b)-1],sec=row.parentNode.closest("section");row.remove();
    if(sec&&!sec.querySelector("[data-like]"))sec.remove();(n&&document.contains(n)?n:$("h1")).focus()});
  toast(T(!ok?"Liked until you close Cotla. This browser does not let us keep it.":i<0?"Saved to Liked":"Removed from Liked"));
}
/* One history item. The same search or label twice in a row is kept once, with the newest date. */
function addPast(h){h.t=Date.now();h.id=h.t.toString(36)+"-"+(pastN++).toString(36);var top=PAST[0];if(top&&top.k===h.k&&(top.text||top.q)===(h.text||h.q))PAST.shift();PAST.unshift(h);if(PAST.length>MAXH)PAST.length=MAXH;return pastKeep()}
/* The result as it was shown: every part, every fibre with its %, and "not known". Kept as fibre names, not as a photo. */
function snapshot(r){return[r].concat(r.others||[]).map(function(p){return{n:p.part||"",l:p.list.map(function(x){return[x.p,x.f?x.f.id:"",String(x.name).slice(0,40),x.extra?String(x.extra).slice(0,40):""]})}}).concat((r.missing||[]).map(function(n){return{n:n,l:[],m:1}}))}
function shown(h){return h.parts.map(function(p){var f,t=p.m?T("not stated by the shop"):(p.l||[]).map(function(y){f=fabricById(y[1]);return num(y[0])+"% "+fibre({p:y[0],f:f,name:y[2],extra:y[3]}).toLowerCase()+(!f||f.type==="unknown"?" ("+T("Not known").toLowerCase()+")":"")}).join(", ");return(p.n?part(p.n)+": ":"")+t}).join("\n")}
function coulds(r){var had={},o=[];[r].concat(r.others||[]).forEach(function(p){p.list.forEach(function(x){var g=guess(x),k=String(x.name).toLowerCase();if(g&&!had[k]){had[k]=1;o.push([String(x.name).slice(0,40),g.ids])}})});return o}

function kinds(r){var k={natural:0,regenerated:0,synthetic:0,unknown:0};r.list.forEach(function(x){k[x.type==="plant"||x.type==="animal"?"natural":x.type]+=x.p});return k}
function line(r){
  var k=kinds(r);
  if(k.unknown)return T(r.list.every(function(x){return x.f})?"The label does not tell what kind of fibre everything is.":"We do not know every name on this label.");
  if(!k.synthetic&&!k.regenerated)return T("Only natural fibres are listed.")+(r.missing&&r.missing.length?" "+T("Not every part is stated."):"")+" "+T("Small parts such as thread or elastic may not be on the label.");
  if(k.synthetic&&k.natural+k.regenerated===0)return T("Only synthetic fibres are listed.");
  if(k.synthetic)return T("{0}% is synthetic fibre.",num(k.synthetic));
  return T("{0}% is made from plants in a factory.",num(k.regenerated));
}

/* The garment is drawn in the stripe of its own label. */
var uid=0;
function garment(r,shape,still){
  var id="g"+(++uid),W=96,x=0,bands=r.list.map(function(f){var w=f.p/r.total*W,s='<rect x="'+x+'" width="'+(w+.3)+'" height="'+W+'" fill="'+f.c+'"/>';x+=w;return s}).join("");
  if(r.list.length>1){x=0;bands+=r.list.map(function(f){var s='<rect x="'+(x-.45)+'" width=".9" height="'+W+'" fill="#FAF9F6"/>';x+=f.p/r.total*W;return s}).join("")+'<rect x="'+(W-.45)+'" width=".9" height="'+W+'" fill="#FAF9F6"/>'}
  var pat=function(n,a,s){return'<pattern id="'+id+n+'" width="'+W+'" height="'+W+'" patternUnits="userSpaceOnUse" patternTransform="rotate('+a+') scale('+s+')">'+bands+'</pattern>'};
  var A="url(#"+id+"a)",B="url(#"+id+"b)",D="url(#"+id+"d)",S="url(#"+id+"s)",top=r.list[0].c;
  var P=function(d,f,e){return'<path d="'+d+'" fill="'+f+'" '+(e||"")+'/>'},L=function(d,o,w){return'<path d="'+d+'" fill="none" stroke="#0B1222" stroke-opacity="'+o+'" stroke-width="'+(w||1)+'" stroke-linecap="round"/>'};
  var rib=function(d){return P(d,top)+P(d,"url(#"+id+"r)")};
  var g="";
  if(shape==="trousers"){
    var l="M92 46 L88 110 C84 180 80 250 78 312 L136 314 L150 136 L150 46Z",rr="M208 46 L212 110 C216 180 220 250 222 312 L164 314 L150 136 L150 46Z";
    g=P(l,A)+P(rr,B)+P(l,S)+P(rr,S)+P("M92 28 H208 L209 47 H91Z",top)+L("M150 47 V136",.45)+L("M150 48 C164 66 162 96 151 108",.25)+L("M96 60 C98 78 94 88 89 96",.4)+L("M204 60 C202 78 206 88 211 96",.4)+L("M114 130 C112 190 108 250 107 306",.16)+L("M186 130 C188 190 192 250 193 306",.16)+'<circle cx="150" cy="37.5" r="3.4" fill="#FAF9F6"/>'+L("M78.500 303 L136.500 305",.3)+L("M221.500 303 L163.500 305",.3);
  }else{
    var body="M108 38 C122 56 178 56 192 38 L222 50 C226 90 226 130 226 160 L226 290 C200 297 100 297 74 290 L74 160 C74 130 74 90 78 50Z";
    var long=shape==="sweater";
    var sl=long?"M78 50 C56 60 46 80 41 108 L17 262 L54 270 L74 160 C74 130 76 90 78 50Z":"M78 50 C58 58 46 74 38 98 L18 148 L60 166 L74 138 C74 110 76 80 78 50Z";
    var sr=long?"M222 50 C244 60 254 80 259 108 L283 262 L246 270 L226 160 C226 130 224 90 222 50Z":"M222 50 C242 58 254 74 262 98 L282 148 L240 166 L226 138 C226 110 224 80 222 50Z";
    g=P(sl,D)+P(sr,B)+P(sl,S)+P(sr,S)+P(body,A)+P(body,S)+L("M78 50 C76 90 74 130 74 160",.45)+L("M222 50 C224 90 226 130 226 160",.45)+L("M88 176 C104 196 104 230 94 262",.13,3)+L("M210 170 C198 198 200 232 208 264",.13,3);
    g+=P("M112 33 C124 47 176 47 188 33 C176 27 124 27 112 33Z","#0E1729");
    if(long)g+=rib("M107 38 C122 60 178 60 193 38 L187 32 C174 49 126 49 113 32Z")+rib("M74 276 C100 283 200 283 226 276 L226 293 C200 300 100 300 74 293Z")+rib("M19.500 247 L57 254 L53.500 273 L16 265Z")+rib("M280.500 247 L243 254 L246.500 273 L284 265Z");
    else if(shape==="tee")g+=P("M107 38 C122 60 178 60 193 38 L188 33 C175 51 125 51 112 33Z",top)+L("M107 38 C122 60 178 60 193 38",.4)+L("M20 143 L62 161",.35)+L("M280 143 L238 161",.35)+L("M74 283 C100 290 200 290 226 283",.35);
    else g+=P("M141 52 H159 V116 H141Z",top)+L("M141 52 V116 H159 V52",.5)+'<circle cx="150" cy="74" r="2.600" fill="#FAF9F6"/><circle cx="150" cy="97" r="2.600" fill="#FAF9F6"/>'+P("M110 31 C120 46 140 52 150 54 L133 78 C118 70 104 56 99 42Z",top,'stroke="#FAF9F6" stroke-width="1"')+P("M190 31 C180 46 160 52 150 54 L167 78 C182 70 196 56 201 42Z",top,'stroke="#FAF9F6" stroke-width="1"')+rib("M22.500 138 L64.500 156 L60 168 L17 150Z")+rib("M277.500 138 L235.500 156 L240 168 L283 150Z")+L("M74 283 C100 290 200 290 226 283",.35);
    g+='<g><rect x="140" y="36" width="20" height="9" fill="#FAF9F6"/><path d="M142 37.500 V43.500 M158 37.500 V43.500" stroke="#A98545" stroke-width=".8"/></g>';
    if(shape==="polo")g=g.replace(/<g><rect[\s\S]*<\/g>$/,"");
  }
  return'<svg viewBox="0 12 300 306" role="img" aria-label="'+esc(T("Drawing: {0} striped in the proportions of its label: {1}",shapeName(shape).toLowerCase(),head(r)))+'"><defs>'+pat("a",45,.82)+pat("b",-38,.82)+pat("d",38,.82)+'<linearGradient id="'+id+'s" x1="0" x2="1"><stop offset="0" stop-color="#0B1222" stop-opacity=".26"/><stop offset=".22" stop-color="#fff" stop-opacity=".07"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0B1222" stop-opacity=".28"/></linearGradient><pattern id="'+id+'r" width="3.400" height="10" patternUnits="userSpaceOnUse"><rect width="1" height="10" fill="#0B1222" opacity=".32"/></pattern></defs><g'+(still?"":' class="cut"')+'>'+g+'</g></svg>';
}
function ribbon(r){return'<div class="ribbon" aria-hidden="true">'+r.list.map(function(x,i){return'<i style="width:'+(x.p/r.total*100)+'%;background:'+x.c+';animation-delay:'+i*.08+'s"></i>'}).join("")+'</div>'}
function cloth(r){var x=0;return"repeating-linear-gradient(135deg,"+r.list.map(function(f){var a=x;x+=f.p/r.total*52;return f.c+" "+a+"px "+x+"px"}).join(",")+")"}
/* hilo-24: the fabric up close. A drawing of how cloth of the main fibre often looks, never a photo of this garment.
   The label says the fibre, not how the cloth is made, so the text always says "often". */
function weaveOf(r,shape){var x=r.list[0],id=x.f?x.f.id:"",t=x.f?x.f.type:"";
  if(/^(wool|merino|cashmere|alpaca|llama|mohair|recycled-wool)$/.test(id))return"knit";
  if(/silk/.test(id))return"satin";
  if(/^(linen|hemp)$/.test(id))return"slub";
  if(t==="regenerated"||t==="synthetic")return"smooth";
  if(/cotton/.test(id)&&(shape==="tee"||shape==="sweater"))return"jersey";
  return"weave"}
function texture(c,kind){
  var hi='<linearGradient id="tuH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><linearGradient id="tuV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><linearGradient id="tuS" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".42"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/></linearGradient>';
  var R=function(x,y,w,h,g){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2.4" fill="'+c+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2.4" fill="url(#'+g+')"/>'};
  var dark='<rect width="200" height="200" fill="'+c+'"/><rect width="200" height="200" fill="#000" opacity=".28"/>',p="",top="";
  if(kind==="weave"||kind==="slub")p='<pattern id="tuP" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">'+R(.3,.8,5.4,4.4,"tuH")+R(6.8,.3,4.4,5.4,"tuV")+R(.8,6.3,4.4,5.4,"tuV")+R(6.3,6.8,5.4,4.4,"tuH")+'</pattern>';
  if(kind==="slub")[[30,22,40],[120,58,52],[60,104,34],[140,146,46],[18,176,30]].forEach(function(s){top+='<g opacity=".75"><rect x="'+s[0]+'" y="'+s[1]+'" width="'+s[2]+'" height="5" rx="2.5" fill="'+c+'"/><rect x="'+s[0]+'" y="'+s[1]+'" width="'+s[2]+'" height="5" rx="2.5" fill="url(#tuH)"/></g>'});
  if(kind==="jersey"||kind==="knit"){var k=kind==="knit"?1.7:1;p='<pattern id="tuP" width="'+12*k+'" height="'+14*k+'" patternUnits="userSpaceOnUse"><g transform="scale('+k+')"><ellipse cx="3.6" cy="7" rx="2.7" ry="6.4" transform="rotate(-24 3.6 7)" fill="'+c+'"/><ellipse cx="3.6" cy="7" rx="2.7" ry="6.4" transform="rotate(-24 3.6 7)" fill="url(#tuV)"/><ellipse cx="8.4" cy="7" rx="2.7" ry="6.4" transform="rotate(24 8.4 7)" fill="'+c+'"/><ellipse cx="8.4" cy="7" rx="2.7" ry="6.4" transform="rotate(24 8.4 7)" fill="url(#tuV)"/></g></pattern>';
    if(kind==="knit")for(var i=0;i<26;i++){var x=(i*47)%200,y=(i*71)%200;top+='<path d="M'+x+" "+y+" q4 -3 8 1"+'" stroke="#fff" stroke-opacity=".22" fill="none" stroke-width=".7"/>'}}
  if(kind==="satin"||kind==="smooth"){p='<pattern id="tuP" width="'+(kind==="satin"?3:4)+'" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate('+(kind==="satin"?8:-45)+')"><rect width="4" height="4" fill="'+c+'"/><rect width=".7" height="4" fill="#000" opacity=".12"/></pattern>';dark='<rect width="200" height="200" fill="'+c+'"/>';top='<rect width="200" height="200" fill="url(#tuS)" opacity="'+(kind==="satin"?1:.45)+'"/>'}
  return'<defs>'+hi+p+'</defs>'+dark+'<rect width="200" height="200" fill="url(#tuP)"/>'+top;
}
var cuBack=null;
function closeup(shut){
  var old=$("#closeup"),app=$(".app");
  if(shut){if(!old)return;old.parentNode.removeChild(old);document.removeEventListener("keydown",cuKey);if(app){app.removeAttribute("inert");app.removeAttribute("aria-hidden")}var b=$('[data-act="closeup"]',main)||cuBack;if(b&&b.focus)b.focus({preventScroll:true});return}
  if(old||!state.result)return;
  var r=state.result,x=r.list[0],name=fibre(x).toLowerCase(),box=document.createElement("div");
  cuBack=document.activeElement;box.id="closeup";box.className="closeup";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","cuT");
  /* hilo-34 (founder): a real photo of this fibre's cloth up close when we have a free one (photos.js, use "closeup"); else the drawing. */
  /* hilo-47 (founder: no drawings anywhere): else a fabric photo of this fibre, else a real garment of the shape with "Example shape, not this fabric". */
  var rp=x.f&&pics("closeup").concat(pics("fabric")).filter(function(p){return p.fibre===x.f.id||p.fibre===FAM[x.f.id]})[0],sp=!rp&&gById(SHAPEPIC[state.shape]||"g-tee");
  box.innerHTML='<div class="cu-card"><div class="cu-art">'+(rp?'<img class="cu-photo" src="'+esc(rp.file)+'" width="'+rp.w+'" height="'+rp.h+'" alt="'+esc(words2(rp.alt))+'">':sp?'<img class="cu-photo" src="'+esc(sp.file)+'" width="'+sp.w+'" height="'+sp.h+'" alt="'+esc(words2(sp.alt))+'">':'')+'</div><h2 id="cuT">'+esc(cap(T("{0} up close",fibre(x))))+'</h2><p class="small">'+(rp?esc(T(rp.form==="yarn"?"A real photo of {0} yarn up close. It is not a photo of your garment.":"A real photo of {0} cloth up close. It is not a photo of your garment.",name))+'</p><p class="small credit">'+credit(rp):esc(T("Example shape, not this fabric"))+'. '+esc(T("It is not a photo of your garment."))+(sp?'</p><p class="small credit">'+credit(sp):''))+'</p>'+(x.f&&OR.texts[x.f.id]?'<button class="textlink" type="button" data-fabric="'+esc(x.f.id)+'" data-know="1">'+esc(T("Where {0} comes from",name))+'</button>':'')+'<button class="btn" type="button" data-act="closeup-x">'+T('Close')+'</button></div>';
  box.addEventListener("click",function(e){if(e.target===box)closeup(true)});
  document.body.appendChild(box);if(app){app.setAttribute("inert","");app.setAttribute("aria-hidden","true")}
  document.addEventListener("keydown",cuKey);$('[data-act="closeup-x"]',box).focus({preventScroll:true});
}
window.HILO_LOOK={weaveOf:weaveOf,texture:texture};
/* Escape closes the close-up. Tab stays inside it: from the last button back to the first, and the other way. */
function cuKey(e){if(e.key==="Escape"||e.key==="Esc"){closeup(true);return}
  if(e.key!=="Tab")return;var box=document.getElementById("closeup");if(!box)return;
  var l=[].slice.call(box.querySelectorAll('button,a[href],[tabindex]:not([tabindex="-1"])'));if(!l.length)return;
  var a=document.activeElement,first=l[0],last=l[l.length-1];
  if(e.shiftKey&&(a===first||!box.contains(a))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(a===last||!box.contains(a))){e.preventDefault();first.focus()}}
/* hilo-24: the sheep guide (guide.js) keeps one small note on this device: if it is hidden, and which screens it already showed. */
var GSCREENS=["home","result","fabrics","compare","shops","learn","scan"]; // hilo-46: "scan" = Cotla already opened once on the Scan screen
function gRead(){var o={};try{o=JSON.parse(localStorage.getItem("hilo-guide")||"{}")||{}}catch(e){}var s={};GSCREENS.forEach(function(v){if(o.seen&&o.seen[v]===1)s[v]=1});return{off:o.off===true,seen:s,note:o.note===1}}
function gWrite(o){var s={};GSCREENS.forEach(function(v){if(o.seen&&o.seen[v])s[v]=1});try{localStorage.setItem("hilo-guide",JSON.stringify(o.note?{off:!!o.off,seen:s,note:1}:{off:!!o.off,seen:s}))}catch(e){}}
window.HILO_GUIDE_STORE={read:gRead,write:gWrite,screens:GSCREENS};
function guideBox(){var off=gRead().off;return'<section class="section plain" id="guide"><h2>'+T('Sheep guide')+'</h2><p class="small" style="margin-top:8px">'+T('The first time you open a screen, a small sheep explains it in a few words. Tap her in the corner to ask a question.')+'</p><p class="small" id="guidesay" role="status" style="margin-top:8px">'+T(off?'The sheep is hidden.':'The sheep is on.')+'</p><div class="pair"><button class="btn line" type="button" data-act="sheep-again">'+T('Show the sheep again')+'</button><button class="btn line" type="button" data-act="sheep-toggle">'+T(off?'Show the sheep':'Hide the sheep')+'</button></div></section>'}
function stage(r,shape,still){return'<div class="stage" data-tilt><div class="garment">'+garment(r,shape,still)+'</div></div>'}

var DEMO=[["sweater","55% cotton, 30% wool, 15% polyamide"],["polo","95% cotton, 5% elastane"],["trousers","100% linen"],["sweater","70% wool, 30% silk"],["tee","60% cotton, 40% polyester"]];
/* Shops. The data is in shops.js. These rules decide what is shown.
   A real shop: only with the permission "yes", its date and where the proof is kept.
   Every garment, also an example: only natural fibres.
   A garment of a real shop: also a certificate that Cotla knows, and the page that states it. An example has no certificate, and says so. */
var SHOPS=window.HILO_SHOPS||[];
function filled(s){return typeof s==="string"&&s.trim().length>1&&!/^(no|none|unknown|asked|waiting|not stated|ninguno|todo)$/i.test(s.trim())}
/* Certificates about a garment or its fabric. "n/a", "none stated" or "organic" is no certificate, and B Corp is only about the company.
   Cotla shows a garment only when one of these names is there. The full name is needed: "OEKO-TEX", "bluesign" or "IVN" alone can also be about a company.
   This list checks the name only, not whether the certificate is real. Is a good one missing? Check it at its own website first, then add it. */
var KNOWN=/(^|[^a-z])(gots|global organic textile standard|oeko[ -]?tex[® ]*(standard 100|made in green|organic cotton)|standard 100 (by|de|von|van) oeko[ -]?tex|bluepass (consumer product|article)|bluesign[® ]*(product|approved (fabric|article|yarn|material))|organic content standard|ocs (100|blended)|rws|responsible wool standard|responsible mohair standard|responsible alpaca standard|materials matter standard|ivn([- ]?naturtextil)?[- ]*(zertifiziert |certified )?best|naturtextil[- ]*(ivn )?(zertifiziert |certified )?best|masters of linen|masters of flax fib(re|er)|european flax[™® ]*(certified|standard)|good cashmere standard|fairtrade cotton|regenerative organic certified|sfa certified|woolmark)([^a-z]|$)/,
/* "GOTS pending" or "no GOTS" is no certificate yet. "GOTS no. 123" is a number. */
NOTYET=/(^|[^a-z])(no|not|non|none|never|without|sin|nunca|todavia|aun|pending|pendiente|applied|applying|requested|solicitad[oa]|en tramite|tramite|expired|caducad[oa]|asked|waiting|soon|planned|unknown|desconocid[oa]|unclear|inspired|style|similar|equivalent|zonder|geen|niet|n\/a|tbd|will|maybe|quizas)([^a-z]|$)|\?/;
function certified(s){
  if(typeof s!=="string")return false;
  var n=s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/(^|[^a-z])n(o|r|um|umero|umber)?[.°º]? ?:? ?(?=[a-z.-]*\d)/g,"$1");
  return KNOWN.test(n)&&!NOTYET.test(n);
}
/* What the certificate is about. Only these four words count. With anything else Cotla says that the shop does not state it. */
function covers(g){var c=g.covers;return c==="garment"?T("The shop says the certificate covers the garment."):c==="fabric"?T("The shop says the certificate covers the fabric."):c==="yarn"?T("The shop says the certificate covers the yarn."):c==="fibre"?T("The shop says the certificate covers the fibre."):T("The shop does not state what the certificate covers.")}
function web(u){return typeof u==="string"&&/^https:\/\/[^\s"'<>]+$/.test(u)}
function ready(s){
  if(s.example===true)return!s.link&&!s.permission;
  return s.permission==="yes"&&/^\d{4}-\d\d-\d\d$/.test(s.date||"")&&Date.parse(s.date)<=Date.now()&&filled(s.proof)&&filled(s.name)&&web(s.link);
}
function words(g){return g.composition+(g.notStated||[]).map(function(n){return"\n"+n+": not stated by the shop"}).join("")}
/* Natural means: from a plant or an animal, in every part. Viscose, modal and lyocell are not natural here. */
function natural(r){return r.ok&&[r].concat(r.others).every(function(p){return!p.leaves&&p.list.every(function(x){return x.type==="plant"||x.type==="animal"})})}
function goods(s){return(s.garments||[]).filter(function(g){
  var r=HILO_LABEL.read(words(g));
  return!!g.name&&natural(r)&&(s.example===true||certified(g.certificate)&&web(g.source));
})}
/* A shop without a garment to show is not shown. */
function visible(s){return!!s&&ready(s)&&goods(s).length>0}
var CERTS=[
 ["GOTS","Organic textiles","At least 70% certified organic fibre. The grade that simply says \"organic\" needs 95%. It also covers making the product, up to the sale.","That the garment is 100% organic. Its social rules cover factories and trade; farms fall under other rules.","https://global-standards.org/our-standards/gots/key-features"],
 ["OEKO-TEX Standard 100","Tested for certain substances","Every part, including threads and buttons, was tested against a list of limits.","That the fibre is natural or organic. Polyester can carry this label too.","https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100/"],
 /* RWS: source to confirm before launch. The official PDF files were only read through search results. */
 ["RWS","Responsible Wool Standard","Rules for sheep welfare, land care and the people on the farm. All the new wool in the product must be certified.","That the garment is 100% wool: it can be a mix with other fibres. The Materials Matter Standard will replace it, so the name and logo will change.","https://textileexchange.org/responsible-wool-standard/"],
 ["B Corp","About the company","The whole company was assessed, for example on workers, environment and how it is run. The rules are changing, so the topics depend on when it was certified.","Anything about this garment or its fabric. The certificate is for the company.","https://www.bcorporation.net/en-us/certification/"]
];
var MYTHS=[
 ["Recycled polyester is no longer plastic","It is still a synthetic fibre. Recycling changes where the material came from, not what kind of fibre it is."],
 ["Tencel is a fabric","It is a brand name. There is Tencel lyocell and Tencel modal, so look for the word next to it."],
 ["Organic cotton is a different fibre","The fibre is cotton. \"Organic\" is a claim about how the plant was grown."],
 ["100% always means exactly 100","Not always. Decoration of up to 7% of the weight does not have to be counted."],
 ["Viscose is the same as cotton","Both start with a plant. Viscose is turned into a new fibre in a factory; cotton is already a fibre when it is picked."]
];

var V={};
V.home=function(){
  return'<section class="hero"><h1 tabindex="-1">'+T("What are you <em>really</em> wearing?")+'</h1><svg class="stitch" viewBox="0 0 240 18" aria-hidden="true" focusable="false"><path d="M2 9c30-10 50 10 80 0s50-10 80 0 50 10 76 0"/><path class="pull" d="M2 9c30-10 50 10 80 0s50-10 80 0 50 10 76 0"/></svg>'+hero()+'</section>'+
  '<div class="pad"><button class="btn" type="button" data-go="scan">'+T('Scan a label')+'</button><button class="btn line" type="button" data-go="type">'+T('Type it in')+'</button>'+(PAST.length?'<button class="textlink" type="button" data-go="history" style="display:block;margin:0 auto">'+T('Your history')+'</button>':'')+'</div>'+
  '<section class="section"><h2>'+T('How Cotla works')+'</h2><ol class="steps">'+[T('Scan the label, or type it in.'),T('Check every word and number.')+' '+T('You know your label best.'),T('See what your garment is made of, fibre by fibre.')].map(function(t){return'<li>'+t+'</li>'}).join("")+'</ol></section>'+
  cards()+
  '<section class="section"><h2>'+T('How to read the stripe')+'</h2><p class="lede">'+T('Each colour band is a kind of fibre. The wider the band, the more of it there is. The small photo shows where it comes from.')+'</p>'+legend()+'</section>'+
  '<section class="section band"><h2>'+T('Our promise')+'</h2><p class="lede">'+T('We say what we know, and what we do not. No brand can pay to change what you read here.')+'</p></section>';
};
/* hilo-43 (founder: "every clothes with real clothes"): no pictures made with AI any more.
   A garment that comes from a shop (shops-local) or a brand (brands-local) keeps its own real photo on every later screen:
   Result, Compare, the wardrobe and Liked, always with its name, "according to the shop/brand", the credit and the link.
   srcAt() builds that origin from the data on this computer; srcOk() checks one again before it is shown (it may come from storage).
   Only a photo saved in shops-local or brands-local/photos is shown (own, bpic). */
function srcAt(t,i,j){var o=t==="b"?BRANDS[i]:LOCAL[i],g=o&&(o.garments||[])[j];if(!g)return null;
  if(t==="b"?!(fine(g)&&bpic(g.photo)):!(own(g.photo)&&wares(o).indexOf(g)>-1))return null;
  return{t:t,photo:g.photo,name:String(g.name),owner:String(o.name),comp:String(g.composition),link:plainLink(g.link)||"",credit:filled(o.credit)?String(o.credit):"",price:t==="s"&&filled(g.price)?String(g.price):""}}
function srcOk(x){return!!x&&(x.t==="b"?bpic(x.photo):x.t==="s"&&own(x.photo))&&str(x.name)&&str(x.owner)&&str(x.comp,400)&&(!x.link||web(x.link))}
function srcCode(t,o,g){var i=(t==="b"?BRANDS:LOCAL).indexOf(o),j=(o.garments||[]).indexOf(g);return srcAt(t,i,j)?' data-src="'+t+":"+i+":"+j+'"':""}
function srcFrom(c){var m=/^([bs]):(\d+):(\d+)$/.exec(c||"");return m?srcAt(m[1],+m[2],+m[3]):null}
function srcCred(x){return filled(x.credit)?(x.t==="b"?bcredit(x.credit):esc(LANG==="fr"&&FRL.frCredit&&FRL.frCredit(x.credit)||x.credit)):""}
function srcSay(x){var b=x.t==="b";return T(b?'According to the brand: {0}':'According to the shop: {0}',esc(x.comp))+'<br>'+T(b?'Cotla is not linked to this brand.':'Cotla is not linked to this shop.')}
function srcGo(x){return x.link?away(x.link,T(x.t==="b"?'See it on the brand website':'See it at the shop')):""}
/* The garment's own photo with all its words. k: "A" or "B" in Compare. ex: true when it only stands as an example for a typed label. */
function srcPic(x,k,ex){var c=srcCred(x),g=srcGo(x);
  return'<figure class="pic expic srcpic"><div class="frame"><img src="'+esc(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async"></div><figcaption class="credit"><b>'+(k?k+CL():"")+(ex?T('Example picture'):esc(x.name))+'</b><br>'+(ex?esc(x.name)+'<br>':"")+esc(x.owner)+'. '+srcSay(x)+(g?'<br>'+g:"")+(c?'<br>'+c:"")+'</figcaption></figure>'}
/* All local garments with a photo: brands first, then shops. */
function pool(){var l=[];BRANDS.forEach(function(b,i){(b.garments||[]).forEach(function(g,j){l.push(srcAt("b",i,j))})});LOCAL.forEach(function(s,i){(s.garments||[]).forEach(function(g,j){l.push(srcAt("s",i,j))})});return l.filter(Boolean)}
function top(r){return r.list.filter(function(x){return x.f}).sort(function(p,q){return q.p-p.p})[0]}
/* Home: real garments of plant or animal fibres only, at most two per shop or brand. A 100% wool garment leads.
   Without the local folders (hilo-46): real example garments of natural fibres (garments.js), called "Example picture", with what the museum or photographer says. */
function slides(){var n={},l=pool().filter(function(x){var r=read(x.comp);return natural(r)&&!r.others.length});
  l=l.map(function(x,i){var t=top(read(x.comp));return{x:x,w:t&&t.f&&t.f.id==="wool"&&t.p===100?0:1,i:i}}).sort(function(a,b){return a.w-b.w||a.i-b.i}).map(function(o){return o.x}).filter(function(x){var k=x.t+x.owner;n[k]=(n[k]||0)+1;return n[k]<3}).slice(0,10);
  return l.length?l.map(function(x){return{x:x}}):["g-linen-shirt","g-wool-sweater","g-cotton-shirt","g-silk-shirt","g-hemp-shirt"].map(function(id){return{p:gById(id)}}).filter(function(o){return o.p})}
/* hilo-46: the home picture can also be swiped. A swipe to the left shows the next garment, to the right the one before.
   The new picture slides in from the side it came from. */
var slideFrom="",swx=null,swy=0,swiped=0;
document.addEventListener("pointerdown",function(e){var n=e.target.closest&&e.target.closest(".next");swx=n?e.clientX:null;swy=e.clientY},{passive:true});
document.addEventListener("pointercancel",function(){swx=null},{passive:true});
document.addEventListener("pointerup",function(e){if(swx===null)return;var dx=e.clientX-swx,dy=e.clientY-swy,n=slides().length;swx=null;
  if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.5||!n)return;swiped=Date.now();state.home=((state.home+(dx<0?1:-1))%n+n)%n;slideFrom=calm()?"":dx<0?"r":"l";draw();var nb=$(".next");if(nb)nb.focus({preventScroll:true})},{passive:true});
function hero(){
  var l=slides();if(!l.length)return"";var o=l[state.home%l.length],img,tag="",txt,x=o.x,say;
  if(o.p){var p=o.p;img='<img src="'+esc(p.file)+'" width="'+p.w+'" height="'+p.h+'" alt="'+esc(words2(p.alt))+'"'+(p.fit==="contain"?' class="fit"'+fbg(p):'')+' decoding="async">';txt='<b>'+T('Example picture')+'</b><span class="small">'+esc(words2(p.alt))+' '+T('Tap the picture for another.')+'<br>'+credit(p)+'</span>';say=T('Show another example garment')}
  else{var r=read(x.comp),c=srcCred(x);img='<img src="'+esc(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async">';tag=head(r);
    txt='<b>'+esc(x.name)+'</b><span class="small">'+(x.t==="s"?T('At {0}',esc(x.owner))+(x.price?', '+esc(x.price):''):esc(x.owner))+'<br>'+srcSay(x)+' '+T('Tap the picture for another.')+(c?'<br>'+c:'')+'</span>';
    /* hilo-32 (Manager): a shop or brand garment is not an example. Screen readers hear the garment, its owner and "according to". */
    say=x.t==="s"?T('{0} at {1}, according to the shop: {2}. Show the next picture.',x.name,x.owner,x.comp):x.name+', '+x.owner+'. '+T('According to the brand: {0}',x.comp)+'. '+T('Tap the picture for another.')}
  var g=x?srcGo(x):"";
  var from=slideFrom;slideFrom="";
  return'<button class="next" type="button" data-act="next" aria-label="'+esc(say)+'"><span class="hshot"><span class="hframe'+(from?" from-"+from:"")+'">'+img+'</span>'+(tag?'<span class="sewn" aria-hidden="true">'+esc(cap(tag))+'</span>':'')+'</span></button><p class="caption">'+txt+'</p>'+(g?'<p class="small hlink">'+g+'</p>':'');
}
/* hilo-13b: real photos with a free licence, saved in the app (photos.js). Each one shows who made it and its licence.
   A photo is shown as a fibre only when the museum or the photographer says what it is made of. */
var PICS=window.HILO_PHOTOS||[];
function pics(use){return PICS.filter(function(p){return p.use.indexOf(use)>-1})}
function fabricById(id){return C.fabrics.filter(function(f){return f.id===id})[0]}
function words2(o){return o[LANG]||o.en}
/* hilo-39: the brand photo credit is written in English in brands-local.js. In Spanish it is rebuilt from the same parts.
   A credit in any other form is shown as written. */
function bcredit(s){var m=/^Product (photos?): (.+), from (\S+), read on (\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\. Cotla cropped (?:it|them) so that no faces? shows?\.$/.exec(s);
  if(!m)return esc(s);return esc(T(m[1]==="photos"?"Product photos: {0}, from {1}, read on {2}. Cotla cropped them so that no faces show.":"Product photo: {0}, from {1}, read on {2}. Cotla cropped it so that no face shows.",m[2],m[3],T("{0} "+m[5]+" {1}",LANG==="fr"&&m[4]==="1"?"1er":m[4],m[6])))}
function credit(p){return T("Photo: {0}",esc(p.author||T("author not known")))+', '+away(p.licenceUrl||p.page,p.licence==="Public domain"?T('Public domain'):esc(p.site?T(p.licence):p.licence))+', '+away(p.page,p.site||"Wikimedia Commons")+(p.cropped?". "+T("Cropped and made smaller."):"")}
/* hilo-46 (founder: "everything has to be real clothes or look like real clothes"): real photos of real garments (garments.js)
   take the place of the drawings and of the three stand-ins. Each one is only an "Example picture", never the person's own garment.
   gpick() chooses one, the same way everywhere (result, Compare, wardrobe, Liked):
   1. The label's main fibre is at least 50%: a photo whose museum or photographer names that same fibre. The same kind of garment first.
   2. Else a photo of the kind of garment whose fibre is not known (the white T-shirt, the striped sweater). It then says that it only shows the kind.
   So "100% linen" shows a linen shirt, never a cotton one, and a polyester label never shows wool. */
var GARS=(window.HILO_GARMENTS||[]).filter(function(g){return g&&typeof g.file==="string"&&/^photos\/garments\/g-[a-z-]+\.webp$/.test(g.file)});
var FAM={"organic-cotton":"cotton","recycled-cotton":"cotton",merino:"wool","recycled-wool":"wool"};
var FITS={sweater:["sweater"],polo:["polo","shirt"],tee:["tee","shirt","dress"],trousers:["trousers"]},GEN={sweater:"g-sweater"};
function gById(id){return GARS.filter(function(g){return g.id===id})[0]}
/* hilo-69 (Tester LOW 6): strict (from look()) uses a same-fibre photo only when its kind fits the chosen shape, also for a T-shirt;
   else look() goes on to the cloth photo, then the shape photo. o.other: a fitting but different shape (a shirt for a polo). */
function gpick(r,shape,not,want,strict){
  var fit=[].concat(want||[],FITS[shape]||FITS.tee),t=r&&r.list?top(r):null,ok=function(g){return!!g&&g.file!==not},o=function(g){var i=fit.indexOf(g.kind);return i<0?9:i};
  if(t&&t.f&&t.p>=50){var id=FAM[t.f.id]||t.f.id,m=GARS.filter(function(g){return g.fibre===id&&ok(g)}).sort(function(a,b){return o(a)-o(b)});
    /* hilo-47 (Tester): for a chosen shape other than a top, a same-fibre photo of another kind (a polyester shirt for trousers) is not used. */
    if(m.length&&(!shape||shape==="tee"&&!strict||o(m[0])<9))return{g:m[0],f:fibre(t).toLowerCase().replace(/ \(.*/,""),other:!!shape&&m[0].kind!==shape};if(strict)return null}
  if(shape==="trousers")return null;
  var g=gById(GEN[shape]||"g-tee");if(!ok(g))g=GARS.filter(function(x){return!x.fibre&&ok(x)})[0];
  return g?{g:g,gen:true}:null}
/* What an example picture is, in plain words. */
function gsay(o){return o.plain?"":o.yarn?esc(T("A real photo of {0} yarn up close. It is not a photo of your garment.",o.f)):o.cloth?esc(T("A real photo of {0} cloth up close. It is not a photo of your garment.",o.f)):o.other?esc(T("Not your garment. A real garment of another shape with {0}, the main fibre on your label.",du(o.f))):o.shape?esc(T("Example shape, not this fabric")):esc(o.gen?T("Not your garment. It only shows the kind of garment: we do not know what it is made of."):T("Not your garment. A real garment with {0}, the main fibre on your label.",du(o.f)))}
/* hilo-70 (Manager): French needs the partitive after "avec": du coton, de la soie, de l'acrylique. Other languages keep the plain name. */
function du(n){if(LANG!=="fr"||!n)return n;return/^[aeiouéèêâîôûh]/i.test(n)?"de l'"+n:/^(laine|soie|viscose|ramie|vigogne|fibre|chlorofibre|plume|fourrure)/i.test(n)?"de la "+n:"du "+n}
/* hilo-46: a photo shown whole ("contain") gets the colour of its own backdrop around it, so no band shows. */
function fbg(g){return g&&g.fit==="contain"&&/^#[0-9a-f]{6}$/i.test(g.bg||"")?' style="background:'+g.bg+'"':''}
function gimg(g,lazy){return'<img src="'+esc(g.file)+'" width="'+g.w+'" height="'+g.h+'" alt="'+esc(words2(g.alt))+'"'+fbg(g)+(lazy?' loading="lazy"':'')+' decoding="async">'}
function gfig(o,k){var g=o.g,s=gsay(o);return'<figure class="pic expic" data-g="'+esc(g.id)+'"><div class="frame'+(g.fit==="contain"?" fit":"")+'">'+gimg(g)+'</div><figcaption class="credit"><b>'+(k?k+CL():"")+T('Example picture')+'</b><br>'+esc(words2(g.alt))+(s?'<br>'+s:'')+'<br>'+credit(g)+'</figcaption></figure>'}
/* A short credit without links, for inside a button (wardrobe and Liked tiles). The full credit with links is in Learn. */
function gcred(g){return T("Photo: {0}",esc(g.author))+", "+esc(g.licence==="Public domain"?T('Public domain'):g.licence)}
/* The photo on a small tile, with "Example picture" on it. */
/* hilo-69 (Tester LOW 7): one word for the tag on a tile and for its credit line, so they always match. */
function exTag(o){return T(o&&o.shape?'Example shape, not this fabric':'Example picture')}
function gtile(o){var g=o.g;return'<img src="'+esc(g.file)+'" alt="" loading="lazy" decoding="async"'+(g.fit==="contain"?' class="fit"'+fbg(g):'')+'><span class="extag">'+exTag(o)+'</span>'}
/* hilo-32 / hilo-43 (Manager): Compare shows a real garment photo for each label.
   1. A label that came from a shop or brand garment shows that garment's own photo (state.cmpSrc), as long as the words still match.
   2. Else, for a label of plant and animal fibres only, a real local garment (this computer) whose own composition has the same main fibre, with its own words.
   3. Else a real example garment (gpick). Never a picture made with AI, never the same photo for A and B. */
function same(x,r){return!!x&&full(read(x.comp))===full(r)}
function exFor(r,k,not){
  if(k==="A"&&srcOk(state.cmpSrc)&&same(state.cmpSrc,r))return{x:state.cmpSrc};
  var t=top(r);
  if(t&&t.p>=50&&natural(r)){var m=pool().filter(function(x){var u=top(read(x.comp));return x.photo!==not&&u&&u.f&&u.f.id===t.f.id&&u.p>=50});
    m.sort(function(a,b){return(same(b,r)?1:0)-(same(a,r)?1:0)});if(m.length)return{x:m[0],ex:true}}
  var o=gpick(r,"tee",not);return o?{p:o.g,o:o}:{};
}
function exPic(r,k,not){var o=exFor(r,k,not);if(o.x)return srcPic(o.x,k,o.ex);return o.o?gfig(o.o,k):""}
function exFile(r,k){var o=exFor(r,k);return o.x?o.x.photo:o.p&&o.p.file}
function pic(p,cls){return'<figure class="pic'+(cls?" "+cls:"")+'"><div class="frame" data-depth><img src="'+esc(p.file)+'" width="'+p.w+'" height="'+p.h+'" alt="'+esc(words2(p.alt))+'" loading="lazy" decoding="async"></div><figcaption class="credit">'+(p.general?T("General picture.")+" ":"")+credit(p)+'</figcaption></figure>'}
/* hilo-31: Home cards. A real photo of where four common fibres come from (origins.js). Tap one: that fibre opens with "Know more" open.
   The credit of each photo stays right under it. */
function cards(){var l=[["cotton","cotton-boll"],["linen","flax-field"],["wool","wool-sheep"],["silk","silkworms-leaves"]].filter(function(x){return OR.photos[x[1]]&&fabricById(x[0])});if(!l.length)return"";
  return'<section class="section"><h2>'+T('Where your fibres come from')+'</h2><p class="lede">'+T('Real photos of the plants and animals behind four common fibres. Tap one to know more.')+'</p><div class="cards">'+l.map(function(x){var f=fabricById(x[0]),p=OR.photos[x[1]];return'<figure class="ocard"><button class="lift" type="button" data-fabric="'+x[0]+'" data-know="1"><span class="frame"><img src="'+esc(p.file)+'" width="'+p.w+'" height="'+p.h+'" alt="" loading="lazy" decoding="async"></span><span class="glass"><b>'+esc(short(fact(f,"name")).replace(/^./,function(c){return c.toUpperCase()}))+'</b><span class="small">'+esc(words2(p.alt))+'</span></span></button><figcaption class="credit">'+credit(p)+'</figcaption></figure>'}).join("")+'</div></section>'}
/* hilo-31: where a fibre comes from, behind "Know more" (origins.js: the texts of content/fibre-origins.md, word for word,
   and real photos with a free licence). A photo that is not of the fibre itself says so. A fibre without a fitting photo shows no photo. */
var OR=window.HILO_ORIGINS||{texts:{},photos:{},use:{}};
/* hilo-39 (founder): a "Know more" photo shows only under the first fibre in the list that uses it, so no fibre repeats another's photo. */
var USEDBY=null;
function oneOwner(k,id){if(!USEDBY){USEDBY={};C.fabrics.forEach(function(g){(OR.use[g.id]||[]).forEach(function(u){if(!USEDBY[u[0]])USEDBY[u[0]]=g.id})})}return!USEDBY[k]||USEDBY[k]===id}
function knowMore(f,open){var t=OR.texts[f.id];if(!t)return"";var w=t[LANG]||t.en;
  /* hilo-46 (Tester audit): the photo in the row's round chip is not shown again here, when the fibre has another photo to show. */
  var us=(OR.use[f.id]||[]).filter(function(u){return OR.photos[u[0]]&&oneOwner(u[0],f.id)}),ck=picKey(f.id);
  if(us.length>1)us=us.filter(function(u){return u[0]!==ck});
  var ph=us.map(function(u){var p=OR.photos[u[0]];return'<figure class="pic opic"><div class="frame"><img src="'+esc(p.file)+'" width="'+p.w+'" height="'+p.h+'" alt="'+esc(words2(p.alt))+'" loading="lazy" decoding="async"></div><figcaption class="credit">'+(u[1]?'<span class="onote">'+esc(words2(u[1]))+'</span><br>':'')+credit(p)+'</figcaption></figure>'}).join("");
  var body=w.text?'<p>'+esc(w.text)+'</p>':[["where","Where it comes from"],["how","How it becomes yarn"],["good","Good to know"]].filter(function(k){return w[k[0]]}).map(function(k){return'<h4>'+T(k[1])+'</h4><p>'+esc(w[k[0]])+'</p>'}).join("");
  return'<details class="origin"'+(open?" open":"")+'><summary>'+T('Know more: where it comes from')+'</summary><div class="obody">'+ph+body+((t.src||[]).length?'<p class="small" style="margin-top:10px">'+T('Sources')+CL()+t.src.map(function(s){return away(s[1],esc(s[0]))}).join(" · ")+'</p>':'')+'</div></details>'}
function short(s){return s.replace(/ \(.*/,"").toLowerCase()}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* hilo-34 (founder): "I want it real". A small real photo instead of a flat colour square.
   The photo is the fibre's own origin photo (origins.js), else one photo for its kind.
   A thin ring keeps the stripe colour, so the colour key still works. Credits stay on the fibre page and in Learn. */
// hilo-35: tight crops so the small round photo shows the subject (focus x, focus y, zoom, which side of the photo).
var CROP={"cotton-boll":[.45,.5,1.08,""],"wool-sheep":[.61,.55,1.7,"100% 50%"],"merino":[.55,.52,3.6,""],"pulp-bales":[.5,.55,1.15,"100% 50%"],"plastic-pellets":[.5,.5,2.2,""]};
function cropStyle(k){var c=CROP[k];return c?' style="--fx:'+c[0]+';--fy:'+c[1]+';--z:'+c[2]+(c[3]?';--op:'+c[3]:"")+'"':""}
// The four kinds on Home ("How to read the stripe"). hilo-39: plant shows hemp, because the cotton photo is already in the cards above.
var TYPEPIC={plant:"hemp-field",animal:"merino",regenerated:"pulp-bales",synthetic:"plastic-pellets"};
// hilo-35: the wool-sheep photo is too dark at 40px. hilo-39: wool uses its own yarn photo, merino keeps the Merino sheep.
var THUMBPIC={"wool":"wool-yarn"};
/* hilo-39 (founder): "most fabrics should not repeat a photo". A photo is the small round photo of ONE fibre only:
   the first fibre in the list that uses it. Every other fibre gets the plain colour dot, never a copy of another fibre's photo. */
var OWNER=null;
/* hilo-46 (Tester audit): a fibre with no origin photo gets its own real cloth photo (photos.js, use "fabric") in the round chip,
   never a flat colour square. The key is "cloth:<photo id>"; phOf() finds the photo for both kinds of key. */
function clothKey(id){var p=pics("fabric").filter(function(p){return p.fibre===id})[0];return p?"cloth:"+p.id:""}
function phOf(k){if(!k)return null;if(OR.photos[k])return OR.photos[k];if(k.indexOf("cloth:")===0){var id=k.slice(6);return PICS.filter(function(p){return p.id===id})[0]||null}return null}
function ownKey(id){var u=OR.use[id],k=THUMBPIC[id]||(u&&u[0]&&u[0][0]);return k&&OR.photos[k]?k:clothKey(id)}
function picKey(id){if(!OWNER){OWNER={};C.fabrics.forEach(function(f){var k=ownKey(f.id);if(k&&!OWNER[k])OWNER[k]=f.id})}
  var k=ownKey(id);return k&&OWNER[k]===id?k:clothKey(id)}
function thumb(keys,c,cls){keys=[].concat(keys).filter(function(k){return phOf(k)});cls=cls?" "+cls:"";
  if(!keys.length)return'<span class="chip'+cls+'" style="background:'+c+'"></span>';
  return'<span class="chip ph'+(keys.length>1?" two":"")+cls+'" style="--ring:'+c+'">'+keys.map(function(k){return'<i class="pc"><img src="'+esc(phOf(k).file)+'" alt="" loading="lazy" decoding="async"'+cropStyle(k)+'></i>'}).join("")+'</span>'}
function fthumb(id,type,c,cls){return thumb(picKey(id,type),c,cls)}
/* The three kinds on a result. Natural is plant and animal, so it shows both. "Not known" has no photo. */
var KINDPIC={Natural:["cotton-boll","merino"],Regenerated:["pulp-bales"],Synthetic:["plastic-pellets"]};
// hilo-39: a kind row leaves out a photo that a fibre on the same screen already shows.
function kindRow(x,used){return thumb((KINDPIC[x[0]]||[]).filter(function(k){return(used||[]).indexOf(k)<0}),x[2],"sm")+'<span>'+T(x[0])+'</span>'}
function legend(){return'<div style="margin-top:16px">'+[["plant","Plant fibre","Cotton, linen, hemp"],["animal","Animal fibre","Wool, cashmere, silk"],["regenerated","Regenerated fibre","Viscose, modal, lyocell"],["synthetic","Synthetic fibre","Polyester, nylon, elastane"]].map(function(x){return'<div class="row">'+thumb(TYPEPIC[x[0]],COL[x[0]][0])+'<span><b style="font-weight:600">'+T(x[1])+'</b><br><span class="small">'+T(x[2])+'</span></span><span></span></div>'}).join("")+'<p class="small" style="margin-top:12px">'+T('Who took the small round photos?')+' <button class="textlink" type="button" data-go="learn">'+T('See Photo credits in Learn')+'</button></p></div>'}

/* hilo-31: free scans. 5 label scans a month are free. Cotla Pro (unlimited scans) is not for sale yet: "Coming soon".
   The count is kept only on this device ("hilo-scans": the month and the number) and starts again each month.
   Typing a label is always free and never counted. Nothing is sent anywhere. */
var FREE=5;
function month(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)}
function scansUsed(){var o=null;try{o=JSON.parse(localStorage.getItem("hilo-scans")||"null")}catch(e){}return o&&o.m===month()&&typeof o.n==="number"&&o.n>=0?Math.min(Math.floor(o.n),FREE):0}
function scansLeft(){return FREE-scansUsed()}
function countScan(){try{localStorage.setItem("hilo-scans",JSON.stringify({m:month(),n:scansUsed()+1}))}catch(e){}}
function counter(){return'<p class="count">'+T("Free scans left this month: {0} of {1}",String(scansLeft()),String(FREE))+'</p>'}
window.HILO_SCANS={used:scansUsed,left:scansLeft,count:countScan,FREE:FREE};
V.pro=function(){
  return'<div class="title"><h1 tabindex="-1">'+T('Cotla Pro')+'</h1><p class="lede">'+T('Unlimited label scans.')+'</p></div><div class="pad"><div class="plans">'+[["€2.99","a month, incl. VAT"],["€19.99","a year, incl. VAT"]].map(function(x){return'<div class="plan"><b>'+T(x[0])+'</b><span>'+T(x[1])+'</span></div>'}).join("")+'</div>'+
  '<p class="small" style="margin:0 0 12px">'+T('Planned prices. They may change before Pro is available.')+'</p><button class="btn" type="button" disabled aria-disabled="true">'+T('Coming soon')+'</button><p class="small" style="margin-top:12px">'+T('There is no payment in Cotla yet. Nothing is collected: no email, no card.')+'</p><p class="small" style="margin-top:10px">'+T('Everything else in Cotla stays free: typing a label, Fabrics, Compare, Shops and Learn.')+'</p>'+counter()+'<p class="small">'+T('The count is kept only on this device and starts again each month.')+'</p><button class="btn line" type="button" data-go="type">'+T('Type it in')+'</button></div>';
};
V.scan=function(){
  var p=state.photo,cam=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.isSecureContext;
  var file=function(t,line){return'<label class="btn'+(line?" line":"")+'">'+T(t)+'<input class="vh" id="photo" type="file" accept="image/*"></label>'};
  if(!state.reading&&HILO_PHOTO.can&&!scansLeft())return'<section class="house dark scan"><h1 tabindex="-1">'+T("Scan a label")+'</h1>'+counter()+'<p class="small" style="margin-top:10px">'+T("You have used your {0} free scans this month.",String(FREE))+' '+T("Typing a label stays free.")+'</p><button class="btn" type="button" data-go="pro">'+T('See Cotla Pro')+'</button><button class="btn line" type="button" data-go="type">'+T('Type it in')+'</button></section>';
  return'<section class="house dark scan"><h1 tabindex="-1">'+T(state.reading?"Reading your label":"Scan a label")+'</h1>'+(HILO_PHOTO.can&&!state.reading?counter():'')+'<p class="small" style="margin-top:10px">'+(state.reading?T("This can take a little longer the first time."):T("Look inside the collar or along the side seam.")+" "+T("Let the label fill the frame."))+'</p><div class="finder" id="finder">'+(p?'<img src="'+p+'" alt="'+T('The label photo you chose')+'">':'<div class="tag" aria-hidden="true">'+T('55% COTTON<br>30% WOOL<br>15% POLYAMIDE')+'</div>')+(p&&!state.reading?"":'<span class="beam"></span>')+'<b></b><b></b><b></b><b></b></div>'+
  (state.reading?'<div class="bar" role="progressbar" aria-label="'+T('Reading the label')+'" aria-valuemin="0" aria-valuemax="100"><i id="bar"></i></div><button class="btn line" type="button" data-act="stop">'+T('Type it in instead')+'</button>':
   (cam?'<button class="btn" type="button" data-act="camera" id="cam">'+T('Open the camera')+'</button>'+file("Choose a photo",1):file("Take or choose a photo"))+'<button class="btn line" type="button" data-go="type">'+T('Type it in')+'</button>')+
  '<p class="small" style="margin-top:18px">'+T(HILO_PHOTO.can?"Cotla reads the photo on this device. It is not sent or saved.":"Opened as a file, Cotla cannot read photos by itself. You can copy the words from your photo.")+'</p>'+(HILO_PHOTO.can&&!state.reading?'<button class="textlink" type="button" data-go="pro">'+T('See Cotla Pro')+'</button>':'')+'</section>';
};
/* "?% cotton": the percentage could not be read. The person types it. */
var OPEN=/\?\s*%/;
V.type=function(){
  var c=state.check,msg="";
  if(c)msg=c.found?'<p class="note">'+T(c.guess?"We are not sure about this one. The percentage may be about something else than the fabric. Look for the fabric on your label before you go on.":c.sure?"Please compare these words with your photo before you go on.":OPEN.test(c.text)?"We could read the fabric, but not every percentage. Look at your label and type the number in place of each ?.":c.whole?"We read this, but not clearly. Check every word and number with your photo.":"We could read only a part. Please fix what is missing.")+'</p>':'<p class="note">'+T('We could not read the fabrics in this photo. Copy the words here, or try again with more light and the label flat.')+'</p>';
  return'<div class="title"><h1 tabindex="-1">'+T(c&&c.found?"Is this right?":"What does it say?")+'</h1><p class="lede">'+T(c&&c.found?"You know your label best.":"Copy the fabrics from the label. Names in English, Dutch, Spanish, French, German and Italian work.")+'</p></div><form class="pad" id="typed" novalidate>'+(state.photo?'<img class="proof" src="'+state.photo+'" alt="'+T('The label photo you chose')+'">':"")+msg+
  '<label class="lab" for="words">'+T('Fabrics on the label')+'</label><textarea class="field" id="words" placeholder="'+T('60% cotton, 40% polyester')+'" autocapitalize="off" spellcheck="false">'+esc(state.draft)+'</textarea><div id="problem" role="alert"></div><p class="small" style="margin-top:12px">'+T('Is there a lining? Write it on a new line, such as Lining: 100% viscose.')+'</p>'+(c?'<div style="height:18px"></div>':'<p class="small" style="margin-top:14px">'+T('Or try an example')+'</p><div class="try">'+["100% linen","80% wool, 20% nylon"].map(local).concat(T("50% algodón, 50% viscosa")).map(function(t){return'<button class="textlink" type="button" data-fill="'+t+'">'+t+'</button>'}).join("")+'</div>')+'<button class="btn" type="submit">'+T('Show my garment')+'</button>'+(c?'<button class="btn line" type="button" data-act="again">'+T('Take another photo')+'</button>':"")+'</form>';
};
/* "Could be:" When Cotla does not know a word on the label, it still gives a careful guess: 1 to 3 likely fibres and why.
   A guess is never shown as the answer: it has no percentage, it never says natural or organic, and it never changes the
   stripe, the kinds or the shop lists. Those keep the word as "not known". */
var GUESS=[
 /* Leather look-alikes are a plastic coating. Never a natural fibre. */
 [/^(faux leather|vegan leather|imitation leather|synthetic leather|artificial leather|pu leather|pleather|kunstleder|kunstleer|simili ?cuir|similicuir|polipiel|ecopiel|eco ?leather|piel sint[eé]tica|piel vegana|piel artificial|cuero sint[eé]tico|cuero vegano|cuero artificial|couro sint[eé]tico|couro vegano|ecopelle|similpelle|sztuczna sk[oó]ra|ekosk[oó]ra|pu)( |$)/,["polyurethane"],"Leather look-alikes are a plastic coating, often polyurethane (PU), on a fabric.","Ask the shop what the coating and the fabric under it are made of.","a plastic coating, often polyurethane"],
 /* Brand names of fibres: the brand's own fibre. */
 [/^tencel/,["lyocell","modal"],"Tencel is a brand name. The brand makes lyocell and modal.","Look for the word lyocell or modal near it, or ask the shop."],
 [/^(ecovero|livaeco)/,["viscose"],"{0} is a brand name for viscose.","Look for the word viscose near it, or ask the shop."],
 [/^(coolmax|sorona|polartec|thermolite)/,["polyester"],"{0} is a brand name for a kind of polyester.","Look for the fibre name next to the brand name, or ask the shop."],
 [/^repreve/,["polyester","polyamide"],"Repreve is a brand name for recycled polyester and recycled polyamide.","Look for the fibre name next to the brand name, or ask the shop."],
 [/^econyl/,["polyamide"],"Econyl is a brand name for recycled polyamide (nylon).","Look for the fibre name next to the brand name, or ask the shop."],
 [/(^|\s)(bamboo|bamboe|bamb[uú]|bambus|bambusowe|bambou)(?![a-zà-ÿ])/,["viscose","lyocell"],"Most fabric sold as bamboo is viscose made from bamboo pulp. Some is lyocell.","Look for the word viscose or lyocell near it, or ask the shop."],
 [/^(rayon|ray[oó]n|rayonne)\b/,["viscose","modal","lyocell"],"Rayon is a group name for fibres remade in a factory from wood pulp.","Look for viscose, modal or lyocell on the label, or ask the shop."],
 /* hilo-25: plastic materials that are not a fibre name. They never point to cotton or another natural fibre. */
 [/^(faux fur|fake fur|imitation fur|artificial fur|synthetic fur|nepbont|kunstbont|imitatiebont|kunstpelz|webpelz|fausse fourrure|pelo sint[eé]tico|pelo artificial|piel de pelo sint|pelliccia ecologica|ecopelliccia)/,["modacrylic","acrylic","polyester"],"Faux fur is made from plastic fibres, most often modacrylic, acrylic or polyester.","Look for the fibre name near it, or ask the shop."],
 [/^(neoprene|neopreen|neopreno|neopren|n[eé]opr[eè]ne|chloroprene|polychloroprene|policloropreno)/,[],"Neoprene is a synthetic rubber. It is not a fibre from a plant or an animal.","Ask the shop what the neoprene and the fabric on it are made of.","a synthetic rubber, not a natural fibre"],
 [/^(silicone|siliconen|silicona|silikon)/,[],"Silicone is a synthetic material. It is not a fibre from a plant or an animal.","Ask the shop which fibres the fabric itself is made of.","a synthetic material, not a natural fibre"],
 [/^(su[eè]de (synth|sint|look|effect|imitation|artif|vegan)|faux suede|fake suede|vegan suede|imitation suede|micro ?suede|microsu[eè]de|suedette|ante sint[eé]tico|ante vegano|ante artificial|kunstsu[eè]de|daim synth[eé]tique|simili daim|velours synth[eé]tique)/,["polyester","polyamide"],"Faux suede is a plastic fabric with a brushed surface, most often polyester, sometimes polyamide.","Look for the fibre name near it, or ask the shop."],
 [/^(teflon|ptfe)( |$)/,[],"Teflon and PTFE are names for the same plastic. On clothes it is often a coating on the fabric.","Ask the shop which fibres the fabric itself is made of.","a plastic, not a natural fibre"],
 [/^(soft ?shell)/,["polyester","polyamide","elastane"],"Softshell is a kind of fabric, not a fibre. It is most often made of polyester or polyamide with some elastane.","Look for the fibre names on the label, or ask the shop."],
 [/^(poliuretano|polyurethan|polyuretaan|thermoplastic polyurethane|tpu)( |$)/,["polyurethane"],"{0} is a kind of polyurethane, a plastic.","Ask the shop which fibres the fabric itself is made of."],
 [/^(lurex|metal|metallic|metalizad|metallis|metaal|lam[eé])/,["polyester","polyamide"],"Shiny metallic yarn is often a thin plastic film with a metal layer.","Ask the shop which fibre the shiny yarn is made of."]];
/* Short codes that shops and factories write on labels, such as PES or CO. */
var CODES=[[/^(co|cot|ba)$/,["cotton"]],[/^(li|ln)$/,["linen"]],[/^(wo|wv|wl)$/,["wool"]],[/^(se|si|sk)$/,["silk"]],[/^(cv|vi|vis|vic)$/,["viscose"]],[/^(cmd|md)$/,["modal"]],
 [/^(cly|ly)$/,["lyocell"]],[/^(pes|pl|po|pol|poly|polye|polyes|rpo|rpes|rpl|rpet)$/,["polyester"]],[/^pe$/,["polyester","polyethylene"]],[/^(pa|pa6|pa66|ny|nyl)$/,["polyamide"]],
 [/^(pan|pc|ac|acr|acry)$/,["acrylic"]],[/^(el|ea|ela|elas|sp|spx|ep)$/,["elastane"]],[/^pp$/,["polypropylene"]]];
/* Words that are not a fibre at all (leather, down, "other fibres"): Cotla already explains them, so no guess. */
var NOGUESS=/^(su[eè]de$|ante$|nubuck|nob[uú]k|daim$|wildleder|pvc|policloreto|polyvinyl|inne|outros|pele|couro|skóra|piel|pieles|cuero|leather|leer|leder|cuir|fur|down|feathers?|plum|dons|duvet|other|otras|otros|andere|overige|diverse|sonstige|autres|altre|outras)/;
function far(a,b){if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j,c,d;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function cap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s}
function guess(x){
  if(x.f&&x.f.type!=="unknown")return null;var n=String(x.name||"").toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g," ").replace(/\s+/g," ").trim(),i,g,best=null,d;
  if(!n)return null;
  if(!NOGUESS.test(n)||/^(cuero|piel|couro|leather|su[eè]de|ante|daim) (sint|synth|vegan|artif)/.test(n)){if(x.f&&x.f.id==="metal")n="metal";for(i=0;i<GUESS.length;i++)if(GUESS[i][0].test(n))return{ids:GUESS[i][1],why:cap(T(GUESS[i][2],String(x.name).length<=4?String(x.name).toUpperCase():x.name)),check:T(GUESS[i][3]),say:GUESS[i][4]?T(GUESS[i][4]):""}}
  if(NOGUESS.test(n))return null;
  /* Real suede inside a longer phrase ("suede leather", "ante de piel", "daim de vachette") is leather too: no guess.
     Look-alikes ("suede look", "ante sintético") were already caught by the rows above. */
  /* But a suede phrase with a plastic or look-alike word ("polyester suede", "suede-like", "ante de microfibra") is faux suede. */
  if(/(^|\s)(su[eè]de|nubuck|nob[uú]k|daim)(\s|$)|wildleder/.test(n)||/^ante( |$)/.test(n)){
    if(/synth|sint[eé]t|poly|poli[eé]s|nylon|nailon|microfib|imitation|imitaci|like|look|effect|efecto|vegan|artif|faux|fake|simili|kunst/.test(n)){for(i=0;i<GUESS.length;i++)if(GUESS[i][0].test("faux suede"))return{ids:GUESS[i][1],why:T(GUESS[i][2]),check:T(GUESS[i][3])}}
    return null}
  /* Other brand and product names (HEATTECH, Primaloft…): Cotla does not know their fibre, so no guess. */
  if(/^(heattech|airism|puffertech|souffl|heat iq|buttery soft|flashdry|dryvent|windwall|pertex|heatseeker|heatgear|coldgear|climacool|cloudspun|warmcell|pwrmode|primaloft|netplus|yulex|capilene|lenzing|cordura|gore ?tex|goretex|windstopper|sympatex)/.test(n))return null;
  if(x.f&&x.f.id==="metal")n="metal";
  for(i=0;i<GUESS.length;i++)if(GUESS[i][0].test(n))return{ids:GUESS[i][1],why:cap(T(GUESS[i][2],String(x.name).length<=4?String(x.name).toUpperCase():x.name)),check:T(GUESS[i][3]),say:GUESS[i][4]?T(GUESS[i][4]):""};
  for(i=0;i<CODES.length;i++)if(CODES[i][0].test(n.replace(/ /g,"")))return{ids:CODES[i][1],why:T("{0} looks like a short code. Labels often use it for this fibre.",n.toUpperCase()),check:T("Look for the full fibre name on the label, often in another language.")};
  if(n.length>3)C.fabrics.forEach(function(f){HILO_LABEL.names(f.id).forEach(function(m){d=far(n,m.toLowerCase());if(d<=(n.length>6?2:1)&&(!best||d<best.d))best={d:d,id:f.id,m:m}})});
  if(best)return{ids:[best.id],why:T("The word looks like {0}. Maybe a letter is missing or different.",best.m.toLowerCase()),check:T("Look at the label again and type the word exactly as it is written.")};
  /* A word that sounds like plastic is never pointed to a natural fibre. */
  if(/poly|poli[eu]|nylon|nailon|acryl|acril|elast|spandex|lycra|vinyl|vinil|plast|synthet|sint[eé]t|microfib|fleece|uretan/.test(n))return{ids:["polyester","polyamide"],why:T("The word sounds like a synthetic fibre. Polyester and polyamide are the synthetic fibres found most often in clothes."),check:T("Look for the same word in another language on the label, or ask the shop.")};
  return{ids:["polyester","cotton"],why:T("Cotla does not know this word. Polyester and cotton are the fibres found most often in clothes, so they are the first to check."),check:T("Look for the same word in another language on the label, or ask the shop.")};
}
function guessNames(ids){var l=ids.map(function(id){var f=fabricById(id);return f?short(fact(f,"name")):id});return l.length===1?l[0]:T("{0} or {1}",l.slice(0,-1).join(", "),l[l.length-1])}
function couldBe(r){var seen={};return[r].concat(r.others||[]).map(function(p){return p.list.map(function(x){var g=guess(x),k=String(x.name).toLowerCase();if(!g||seen[k])return"";seen[k]=1;
  return'<div class="could" role="note"><p><b>'+T('Could be:')+'</b> '+esc(g.say||guessNames(g.ids))+' <span class="small">'+T('(a guess for {0}, not what the label says)',esc(x.name))+'</span></p><p class="small">'+esc(g.why)+'</p><details><summary>'+T('How to check')+'</summary><p class="small">'+esc(g.check)+'</p></details></div>'}).join("")}).join("")}
/* The total is not 100: say what could explain it, without a number for the guess. */
function couldTotal(t){return'<p class="could" role="note"><b>'+T('Could be:')+'</b> '+(t>101?T("two parts, such as outer fabric and lining, written on one line."):t>=90?T("a small share of a fibre that is not written, such as elastane for stretch, or a typing mistake in a number."):T("a fibre that is not written, or a typing mistake in a number."))+'</p>'}
/* "Outer fabric: only natural fibres" is true, but a collar or lining can still have plastic. That is always said. */
function elsewhere(r){var l=(r.others||[]).filter(function(o){return kinds(o).synthetic}).map(function(o){return part(o.part).toLowerCase()});return l.length?'<p class="note" style="text-align:center">'+T("Other parts have synthetic fibre: {0}.",esc(l.join(", ")))+'</p>':""}
/* For the automatic tests only: the guess can be checked without a screen. */
window.HILO_KEEP={heart:heart,like:like,likes:function(){return LIKES},past:function(){return PAST},addPast:addPast,snapshot:snapshot,shown:shown,goodLike:goodLike,okPast:okPast,screen:function(v){return V[v]()},MAX:MAXH};
window.HILO_COULD={guess:guess,couldBe:couldBe,couldTotal:couldTotal,elsewhere:elsewhere};
V.result=function(){
  var r=state.result,k=kinds(r),it=state.item,isSaved=state.saved.some(function(g){return g.id===it.id});
  var rows=[["Natural",k.natural,COL.plant[0]],["Regenerated",k.regenerated,COL.regenerated[0]],["Synthetic",k.synthetic,COL.synthetic[0]],["Not known",k.unknown,COL.unknown[0]]].filter(function(x){return x[1]||x[0]==="Natural"||x[0]==="Synthetic"});
  return'<div class="pick center" role="group" aria-label="'+T('Kind of garment')+'">'+SHAPES.map(function(s){return'<button type="button" data-shape="'+s[0]+'" aria-pressed="'+(s[0]===state.shape)+'">'+T(s[1])+'</button>'}).join("")+'</div>'+
  '<div class="pad" style="padding-top:26px">'+vitrine(r,it)+'<p class="vlabel" aria-hidden="true">'+r.list.map(function(x){return'<span>'+num(x.p)+'% '+esc(fibre(x))+'</span>'}).join('<i> · </i>')+'</p><button class="textlink vzoom" type="button" data-act="closeup">'+T('See the fabric up close')+'</button></div><p id="spot" class="small" role="status" style="text-align:center;min-height:3.1em;margin:8px 0 22px">'+T('Tap a point on the garment.')+'</p>'+
  '<h1 class="vh" tabindex="-1">'+T('Your label')+CL()+esc(full(r))+'</h1><div class="woven">'+(r.part?'<p class="small" style="margin-bottom:10px">'+part(r.part)+'</p>':"")+ribbon(r)+mix(r)+'<div class="kinds">'+rows.map(function(x){return kindRow(x,allFibres(r).map(function(y){return y.f&&picKey(y.f.id)}))+'<span>'+num(x[1])+'%</span>'}).join("")+'</div></div>'+r.others.map(function(o){return'<div class="woven" style="margin-top:12px"><p class="small" style="margin-bottom:10px">'+part(o.part)+'</p>'+ribbon(o)+mix(o)+'</div>'}).join("")+silent(r).map(function(t){return'<div class="woven" style="margin-top:12px"><p class="small">'+esc(t)+'</p></div>'}).join("")+shareBlock(r)+similar(r)+
  '<p style="font:400 1.45rem/1.25 Caslon,Georgia,serif;margin:24px 0 18px;text-align:center">'+(r.part?part(r.part)+CL():"")+line(r)+'</p>'+elsewhere(r)+couldBe(r)+
  rounding(r,"This label")+r.warn.map(function(w){return'<p class="note">'+esc(T(w))+'</p>'}).join("")+
  '<div class="pair"><button class="btn" type="button" data-act="save">'+T(isSaved?"Saved":"Save")+'</button><button class="btn line" type="button" data-act="tocompare">'+T('Compare')+'</button></div><button class="textlink" type="button" data-act="picture" style="display:block;margin:6px auto 0">'+T('Make a picture to share')+'</button></div>'+
  '<section class="section"><h2>'+T('Washing')+'</h2><p class="lede">'+T('Which symbol is in your garment?')+'</p><div class="wash" role="group" aria-label="'+T('Washing symbol')+'">'+WASH.map(function(w){return'<button type="button" data-wash="'+w[0]+'" aria-pressed="'+(it.wash===w[0])+'">'+T(w[1])+'</button>'}).join("")+'</div><p class="small" id="washsay" role="status" style="margin-top:12px">'+washSay(r,it.wash)+'</p></section>'+
  (isSaved?'<section class="section"><h2>'+T('In your wardrobe')+'</h2><label class="lab" for="name">'+T('Give it a name')+'</label><input class="field" id="name" maxlength="40" placeholder="'+T('Blue Sunday sweater')+'" value="'+esc(it.name)+'"></section>':"")+
  '<section class="section"><h2>'+T('Fibre by fibre')+'</h2><div style="margin-top:10px">'+allFibres(r).map(function(x,i){return fabricRow(x.f,x.c,r.others.length?"":num(x.p)+"%",fibre(x),i===0)}).join("")+'</div></section>'+
  '<section class="section"><h2>'+T('What the label does not say')+'</h2><ul style="padding-left:18px;margin:14px 0 0">'+C.ui.en.labelLimits.slice(0,4).map(function(t){return'<li style="margin-bottom:10px">'+esc(T(t))+'</li>'}).join("")+'</ul><button class="textlink" type="button" data-go="scan" data-act="fresh">'+T('Scan another label')+'</button></section>';
};
/* hilo-46 (founder: real clothes everywhere): the result shows a real photo, not a drawing.
   A shop or brand garment shows its own photo with its words. Any other label shows a real example garment (gfor), with what it is.
   The points to tap stay on the photo. */
/* hilo-47 (Manager, founder: no drawings anywhere): when no honest garment photo fits the shape, a real photo of the main fibre's cloth up close (photos.js);
   else a real garment of the same shape, called "Example shape, not this fabric". */
var SHAPEPIC={sweater:"g-sweater",polo:"g-cotton-polo",tee:"g-tee",trousers:"g-wool-trousers"};
function look(r,shape,want){var o=gpick(r,shape,null,want,true),t,p;if(o)return o;t=r&&r.list?top(r):null;
  p=t&&t.p>=50&&pics("closeup").concat(pics("fabric")).filter(function(x){return x.fibre===t.f.id||x.fibre===FAM[t.f.id]})[0];
  /* hilo-69 (Tester MED 2): a photo of yarn (photos.js form:"yarn") says yarn, not cloth. */
  if(p)return{g:p,cloth:true,yarn:p.form==="yarn",f:fibre(t).toLowerCase().replace(/ \(.*/,"")};
  p=gById(SHAPEPIC[shape]||"g-tee");return p?{g:p,shape:true}:null}
function gfor(it,r){var g=it&&it.pic&&gById(it.pic),t=top(r);if(g&&t&&t.p>=50&&(FAM[t.f.id]||t.f.id)===g.fibre)return{g:g,f:fibre(t).toLowerCase().replace(/ \(.*/,"")};return look(r,it&&it.shape||state.shape)}
function vitrine(r,it){
  if(srcOk(it.src)&&same(it.src,r)){var x=it.src,c=srcCred(x),g=srcGo(x);
    return'<div class="vitrine vphoto"><div class="vit-g"><div class="stage gstage"><img src="'+esc(x.photo)+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async"></div>'+spots()+'</div><p class="small credit vcred"><b>'+esc(x.name)+'</b><br>'+esc(x.owner)+'. '+srcSay(x)+(g?'<br>'+g:"")+(c?'<br>'+c:"")+'</p>'}
  var o=gfor(it,r);if(!o)return'<div class="vitrine"><div class="vit-g">'+spots()+'</div>';
  var s=gsay(o);return'<div class="vitrine vphoto"><div class="vit-g"><div class="stage gstage'+(o.g.fit==="contain"?" fit":"")+'" data-g="'+esc(o.g.id)+'">'+gimg(o.g)+'</div>'+spots()+'</div><p class="small credit vcred"><b>'+T('Example picture')+'</b> · '+esc(words2(o.g.alt))+(s?'<br>'+s:'')+'<br>'+credit(o.g)+'</p>'}
/* hilo-31: the "Natural fibre share" (score.js, every word by Legal). One plain bar in one neutral colour: no traffic-light colours,
   no ticks, no medals. Each fibre line opens that fibre with "Know more". Never a score. */
var SH=window.HILO_SHARE,SX=SH.TEXT;
function howLink(){return'<button class="textlink" type="button" data-go="howshare">'+T(SX.how)+'</button>'}
function shareBlock(r){var s=SH.share(r);
  var h='<section class="share" aria-labelledby="shT"><h2 id="shT">'+T(SX.name)+'</h2>';
  /* hilo-32 (Manager): "wasn't read clearly" only fits a scanned label. A typed label gets a neutral heading; the reason stays below. */
  if(!s.ok)return h+'<p class="lede">'+T(state.item&&state.item.scan?SX.none:SX.noneTyped)+'</p><p class="small" style="margin-top:8px">'+esc(s.why==="total"?T(SX.why.total,num(s.total)):T(SX.why[s.why]))+'</p><p class="small">'+T(SX.note)+'</p>'+howLink()+'</section>';
  return h+'<p class="shn"><b>'+num(s.p)+'%</b><span>'+T(s.band)+'</span></p><div class="shbar" aria-hidden="true"><i style="width:'+s.p+'%"></i></div><p class="shmain">'+T(SX.main,num(s.p))+'</p><ul class="shwhy">'+s.list.map(function(x){return'<li><button type="button" data-fabric="'+esc(x.f.id)+'" data-know="1">'+fthumb(x.f.id,x.type,THREAD[x.f.id]||COL[x.type][0],"sm")+'<span class="shw"><b>'+esc(fibre(x))+'</b><span class="small">'+T(SX.types[x.type])+'</span></span><span>'+num(x.p)+'%</span></button></li>'}).join("")+'</ul>'+s.others.filter(function(o){return o.ok}).map(function(o){return'<p class="small">'+T(SX.other,part(o.part),num(o.p))+'</p>'}).join("")+'<p class="small shnote">'+T(SX.note)+'</p>'+howLink()+'</section>'}
/* A shop or brand garment: one line, "according to the shop's product information". Nothing when there is no share. */
function shareLine(c){var s=SH.share(read(String(c||"")));return s.ok?'<br><span class="shl">'+T(SX.mainShop,num(s.p))+'</span>':""}
function shareNote(){return'<p class="small">'+T(SX.note)+' '+howLink()+'</p>'}
V.howshare=function(){return'<div class="title"><h1 tabindex="-1">'+T(SX.how)+'</h1><p class="lede">'+T(SX.name)+'</p></div><div class="pad"><p>'+T(SX.howText)+'</p><p class="small" style="margin-top:14px">'+T(SX.note)+'</p></div>'};
function rounding(r,who){return[r].concat(r.others).filter(function(p){return p.total!==100}).map(function(p){return'<p class="note">'+T("{0} adds up to {1}%. That can be rounding on the label. We did not change the numbers.",p.part?(who==="This label"?"":who+", ")+part(p.part):T(who),num(p.total))+'</p>'}).join("")}
function rest(r){return r.others.map(function(o){return part(o.part).toLowerCase()+" "+list(o)}).concat(silent(r).map(function(t){return t.charAt(0).toLowerCase()+t.slice(1)})).join("; ")}
function mix(r){return'<ul class="mix">'+r.list.map(function(x){return'<li><span class="n">'+esc(fibre(x))+'</span><span class="p">'+num(x.p)+'%</span></li>'}).join("")+'</ul>'}
function allFibres(r){var s=Object.create(null);return r.list.concat.apply(r.list,r.others.map(function(o){return o.list})).filter(function(x){var k=x.f?x.f.id:x.name;return s[k]?false:s[k]=1})}
function washSay(r,w){
  if(!w)return T("The symbol inside your garment always comes first. Your choice is kept when you save the garment.");
  var wool=allFibres(r).filter(function(x){return x.f&&/^(wool|merino|cashmere|silk|alpaca|llama|mohair|recycled-wool)$/.test(x.f.id)}).map(function(x){return fibre(x).toLowerCase()})[0];
  if(w==="no")return T("Keep it out of water. Look for the dry cleaning symbol, or ask a cleaner.");
  if(w==="hand")return T("Wash it by hand and do not wring it.")+(wool?" "+T("It contains {0}, so be gentle.",wool):"");
  return T("Wash at {0} degrees at most.",w)+" "+(wool?T("It contains {0}.",wool)+" ":"")+T("A line under the symbol means a gentler cycle.");
}
function spots(){var t=state.shape==="trousers",a=t?[[36,52,"fibre","Fabric"],[50,9,"care","Washing"],[67,78,"unknown","Not on the label"]]:[[44,52,"fibre","Fabric"],[50,t?9:8,"care","Washing"],[65,80,"unknown","Not on the label"]];return a.map(function(x){return'<button class="spot" type="button" aria-pressed="false" style="left:'+x[0]+'%;top:'+x[1]+'%" data-spot="'+x[2]+'" aria-label="'+T(x[3])+'"></button>'}).join("")}
function fabricRow(f,c,qty,name,open){
  if(!f)return'<details'+(open?" open":"")+'><summary><span class="chip" style="background:'+c+'"></span><span><b style="font-weight:600">'+esc(name)+'</b><br><span class="small">'+T('Not in our list')+'</span></span></summary><div class="body">'+(guess({name:name})?'<p>'+esc(T("This name is not in our list, so Cotla cannot say for sure what it is. Check the label again or ask the shop."))+'</p>':'<p>'+esc(T(C.ui.en.unknownMessage))+'</p>')+couldBe({list:[{name:name}],others:[]})+'</div></details>';
  return'<details'+(open?" open":"")+'><summary>'+fthumb(f.id,f.type,c)+'<span><b style="font-weight:600">'+(qty?qty+" ":"")+esc(fact(f,"name"))+'</b><br><span class="small">'+T(KIND[f.type])+'</span></span></summary><div class="body">'+heart({k:"f",id:f.id},fact(f,"name"))+pics("fabric").filter(function(p){return p.fibre===f.id}).slice(0,2).map(function(p){return pic(p)}).join("")+'<h3>'+T('What it is')+'</h3><p>'+esc(fact(f,"what"))+'</p><h3>'+T('Washing')+'</h3><p>'+esc(fact(f,"care"))+'</p><h3>'+T('Good to know')+'</h3><p>'+esc(fact(f,"goodToKnow"))+'</p>'+knowMore(f,open&&state.oopen===f.id)+'<p style="margin-top:12px">'+f.sources.map(function(u,i){return'<a aria-label="'+T("Source {0} about {1}",i+1,esc(short(fact(f,"name"))))+', '+esc(u.split("/")[2].replace(/^www\./,""))+'" href="'+esc(u)+'" target="_blank" rel="noopener">'+T("Source {0}",i+1)+'</a>'}).join(" &nbsp; ")+'</p></div></details>';
}
V.fabrics=function(){
  return'<div class="title"><h1 tabindex="-1">'+T('Fabrics')+'</h1><p class="lede">'+T("{0} fibres you can find on a label, each with its own thread.",C.fabrics.length)+'</p></div><div class="pad"><label class="vh" for="fq">'+T('Search fabrics')+'</label><input class="field" id="fq" type="search" placeholder="'+T('Search, such as lino or nylon')+'" value="'+esc(state.fq)+'"></div><div id="flist">'+fabricList()+'</div>';
};
function fabricList(){
  var q=norm(state.fq),hit=function(f){return!q||norm(fact(f,"name")).indexOf(q)>-1||HILO_LABEL.names(f.id).some(function(n){return norm(n).indexOf(q)>-1})};
  var h=[["plant","From plants"],["animal","From animals"],["regenerated","Plants, remade in a factory"],["synthetic","Synthetic"],["unknown","The name does not tell enough"]].map(function(t){var l=C.fabrics.filter(function(f){return f.type===t[0]&&hit(f)});return l.length?'<section class="pad" style="margin-top:38px"><h2>'+T(t[1])+'</h2><div style="margin-top:8px">'+l.map(function(f){return fabricRow(f,THREAD[f.id],"",fact(f,"name"),state.fopen===f.id)}).join("")+'</div></section>':""}).join("");
  return h||'<p class="pad" style="margin-top:24px">'+T('We do not have this name yet.')+'</p>';
}
/* What to ask when a label is not complete. */
function problem(r){
  var b=r.bad,p=b&&b.part?part(b.part):"",loose=b&&b.loose?fibre({name:b.loose,f:C.fabrics.filter(function(f){return short(f.names.en)===b.loose.toLowerCase()})[0]}):"";
  if(loose)return(p?T("{0} has no percentage in the part {1}. Please add it, such as {1}: 100% {2}.",loose,p,loose.toLowerCase()):T("{0} has no percentage. Please add it, such as 100% {1}.",loose,loose.toLowerCase()));
  if(p&&!b.list.length)return T("{0} has no fabric with a percentage. Please add it, such as {0}: 100% cotton, or remove that word.",p);
  if(b&&b.list.length)return T("{0} adds up to {1}%. A label should add up to 100%.",p||T("This"),num(b.total))+" "+T(b.total>101?"Is there more than one part? Write each part on its own line with its name, such as Outer: 100% wool and Lining: 100% viscose.":"Is a fabric missing?");
  return T("Write a percentage and a fabric, such as 60% cotton, 40% polyester.");
}
V.compare=function(){
  var a=read(state.cmp[0]),b=read(state.cmp[1]),ok=a.ok&&b.ok,ka=kinds(a),kb=kinds(b),say="";
  if(ok){var d=ka.natural-kb.natural;say=ka.unknown||kb.unknown?T("One label has a name we do not know."):d===0?T("Both list the same share of natural fibre."):T(Math.abs(d)===1?"{0} lists {1} point more natural fibre.":"{0} lists {1} points more natural fibre.",d>0?"A":"B",num(Math.abs(d)))}
  return'<div class="title"><h1 tabindex="-1">'+T('Compare')+'</h1><p class="lede">'+T('Two labels, side by side.')+'</p></div><div class="pad"><form id="cmp"><div class="two"><div><label class="lab" for="ca" style="margin-top:0">A</label><textarea class="field" id="ca" style="font-size:1rem">'+esc(state.cmp[0])+'</textarea></div><div><label class="lab" for="cb" style="margin-top:0">B</label><textarea class="field" id="cb" style="font-size:1rem">'+esc(state.cmp[1])+'</textarea></div></div><button class="btn line" type="submit" style="margin:12px 0 26px">'+T('Compare')+'</button></form>'+
  (ok?'<div class="two">'+exPic(a,"A")+exPic(b,"B",exFile(a,"A"))+'</div><p style="font:400 1.55rem/1.2 Caslon,Georgia,serif;text-align:center;margin:20px 0 4px" role="status">'+say+'</p><table class="table"><thead><tr><th scope="col">A</th><th scope="col"><span class="vh">'+T('Kind')+'</span></th><th scope="col">B</th></tr></thead><tbody>'+[["Natural","natural"],["Regenerated","regenerated"],["Synthetic","synthetic"],["Not known","unknown"]].filter(function(x){return x[1]!=="unknown"||ka.unknown||kb.unknown}).map(function(x){return'<tr><td>'+num(ka[x[1]])+'%</td><th scope="row"><span class="ckind">'+(KINDPIC[x[0]]?thumb(KINDPIC[x[0]],"var(--line)","sm"):"")+'<span>'+T(x[0])+'</span></span></th><td>'+num(kb[x[1]])+'%</td></tr>'}).join("")+'</tbody></table>'+meaning(a,b,ka,kb)+'<p class="small" style="margin-top:16px">'+T('This compares the labels only. It does not tell you which garment was made better.')+'</p>'+[[a,"A"],[b,"B"]].map(function(x){return(x[0].part?'<p class="note">'+x[1]+CL()+T("only the {0} is compared.",part(x[0].part).toLowerCase())+(rest(x[0])?' '+T("Also on the label: {0}.",esc(rest(x[0]))):'')+'</p>':'')+rounding(x[0],x[1])}).join(""):'<p class="note" role="alert">'+(a.ok?"B":"A")+CL()+esc(problem(a.ok?b:a))+'</p>')+'</div>';
};
/* What the kinds in the table mean, in plain words, and what Cotla knows about the biggest fibre of each label. */
var MEAN={natural:"Grown by a plant or an animal.",regenerated:"Made in a factory from plant cellulose, often from wood.",synthetic:"Made in a factory, usually from oil or natural gas.",unknown:"The name on the label does not tell which fibre it is."};
function meaning(a,b,ka,kb){
  var kinds=[["Natural","natural"],["Regenerated","regenerated"],["Synthetic","synthetic"],["Not known","unknown"]].filter(function(x){return ka[x[1]]||kb[x[1]]});
  var top=function(r){return r.list.filter(function(x){return x.f}).sort(function(p,q){return q.p-p.p})[0]};
  return'<section class="meaning" aria-labelledby="mean"><h3 id="mean">'+T('What this means for you')+'</h3><dl>'+kinds.map(function(x){return'<dt>'+T(x[0])+'</dt><dd>'+T(MEAN[x[1]])+'</dd>'}).join("")+'</dl>'+[[a,"A"],[b,"B"]].map(function(x){var t=top(x[0]);return t?'<p><b style="color:var(--navy)">'+x[1]+', '+esc(fact(t.f,"name"))+':</b> '+esc(fact(t.f,"goodToKnow"))+'</p>':""}).join("")+'</section>'}
V.shops=function(){
  /* hilo-46 (Manager): with real shops or brands on this computer, the made-up example shops are not shown. */
  var q=norm(state.q),all=SHOPS.filter(visible).filter(function(s){return!(s.example&&(LOCAL.length||BRANDS.length))}),l=all.filter(function(s){return!q||norm([s.name,T(s.name),s.sells||"",T(s.sells||"")].concat(goods(s).map(function(g){return[g.name,T(g.name),words(g),local(words(g)),g.certificate||""].join(" ")})).join(" ")).indexOf(q)>-1});
  if(!all.length)return'<div class="title"><h1 tabindex="-1">'+T('Shops')+'</h1><p class="lede">'+T('Garments with no plastic fibre, according to each shop or brand.')+'</p></div><div class="pad">'+finds()+stores()+brands()+'<p class="small" style="margin-top:16px">'+T('Real shops show only garments with no plastic fibre, according to the shop. Garments that also have fibres such as lyocell or viscose stand apart and are never called natural.')+'</p></div>';
  return'<div class="title"><h1 tabindex="-1">'+T('Shops')+'</h1><p class="lede">'+T('One square for each shop, with a real garment of the fibre it sells.')+'</p></div><div class="pad">'+finds()+stores()+brands()+(LOCAL.length?'<h2 class="exh">'+T('Example shops')+'</h2>':'')+pics("shops").slice(0,1).map(function(p){return pic(p,"wide")}).join("")+'<p class="note" style="margin-top:0">'+T(LOCAL.length||SHOPS.some(function(s){return!s.example&&visible(s)})?'Shops with the words "Example shop" are not real.':'These are examples. No real shop has joined yet.')+'</p><p class="small" style="margin-bottom:16px">'+T('Real shops show only garments with no plastic fibre, according to the shop. Garments that also have fibres such as lyocell or viscose stand apart and are never called natural.')+'</p><label class="vh" for="q">'+T('Search shops and fabrics')+'</label><input class="field" id="q" type="search" placeholder="'+T('Search shops or fabrics')+'" value="'+esc(state.q)+'"><div id="tiles" class="tiles" style="margin-top:18px">'+tiles(l)+'</div></div>';
};
/* The cloth of a shop. A real shop gets the cloth of its first garment. */
function weave(s){return cloth(read(s.example&&s.cloth||goods(s)[0].composition))}
/* hilo-34 (founder): a real photo on each shop tile: where the shop's main fibre comes from (origins.js), not a flat pattern.
   It is not a photo of the shop or its garments. Credits are in Learn. */
function mainPic(s){var r=read(s.example&&s.cloth||goods(s)[0].composition),x=r.list[0];return x&&x.f?picKey(x.f.id,x.f.type):""}
function tilePic(s){var eg=s.example&&gById(((s.garments||[])[0]||{}).pic);if(eg)return'<span class="tp"><img src="'+esc(eg.file)+'" alt="" loading="lazy" decoding="async"></span>';
  var k=mainPic(s),p=OR.photos[k];return p?'<span class="tp"><img src="'+esc(p.file)+'" alt="" loading="lazy" decoding="async"></span>':""}
function tiles(l){return l.length?l.map(function(s){var tp=tilePic(s);return'<button type="button" class="tile'+(tp?" ptile":"")+'" data-shop="'+SHOPS.indexOf(s)+'" style="--cloth:'+weave(s)+'">'+tp+'<span class="t">'+esc(T(s.name))+'</span><span class="s">'+T(s.example?'Example shop':'Shop')+'</span></button>'}).join(""):'<p style="grid-column:1/-1">'+T('Nothing matches. Try "linen" or "wool".')+'</p>'}
function away(u,t){return'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+t+'</a>'}
V.shop=function(){
  var s=SHOPS[state.shop],l=goods(s);
  return'<div class="title"><h1 tabindex="-1">'+esc(T(s.name))+'</h1><p class="lede">'+(s.example?T('Example shop. These garments are not real and not for sale.'):esc(T(s.sells||""))+'<br>'+away(s.link,T('Visit the website')))+'</p>'+(s.example?'':'<p class="small" style="margin-top:12px">'+T('The shop states these fabrics and certificates. Cotla did not check them.')+'</p>')+'</div><div class="pad goods">'+l.map(function(g){
    var r=read(words(g)),pic=!s.example&&/^shops\/[\w-]+\.(jpg|jpeg|png|webp)$/.test(g.photo||""),eg=s.example&&gById(g.pic);
    /* hilo-46: an example garment shows a real garment photo of the same fibre (garments.js), called "Example picture", with its credit. */
    var b='<button class="good" type="button" data-good="'+esc(words(g))+'" data-gshape="'+esc(g.shape)+'"'+(eg?' data-gpic="'+esc(eg.id)+'"':'')+'><span class="g ph">'+(pic?'<img src="'+g.photo+'" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover">':eg?gtile({g:eg}):(function(o){return o?gtile(o):""})(look(r,g.shape)))+'</span><b>'+esc(T(g.name))+'</b><span class="small" style="white-space:pre-line">'+esc(cap(full(r)))+'</span>'+(eg?'<span class="small credit tcred">'+esc(words2(eg.alt))+' '+gcred(eg)+'</span>':'')+'</button>';
    return s.example?'<div>'+b+'<p class="small" style="margin-top:8px">'+T('Example. A real shop must show its certificate here.')+'</p></div>':'<div>'+heart({k:"p",name:T(g.name),shop:T(s.name),comp:words(g),link:web(g.link)?g.link:"",shape:g.shape},T(g.name))+b+'<p class="small" style="margin-top:8px">'+(g.price?esc(g.price)+'<br>':'')+T('Certificate stated by the shop: {0}',esc(g.certificate))+'<br>'+covers(g)+'<br>'+away(g.source,T('Where the shop states this'))+(web(g.link)?'<br>'+away(g.link,T('See it at the shop')):'')+'</p></div>';
  }).join("")+'</div><section class="section"><h2>'+T('How Cotla earns money')+'</h2><p class="lede">'+T('When shops join, they pay Cotla a part of what you buy. It never changes the order or what we say about a garment.')+'</p></section>';
};
/* Shops from their own public website (hilo-16). The data is in shops-local/shops-local.js, on this computer only:
   the shops have not given written permission yet, so that folder never goes online (it has its own .gitignore).
   Cotla copies the shop's words, its public price and its product page, and checks none of it. So every composition says "according to the shop".
   A garment stands under "Plant and animal fibres" only when the shop puts it there AND Cotla reads only plant or animal fibres in it.
   Lyocell, viscose or modal (no plastic) stand apart, under "Mixed with other fibres". Plastic fibres are not listed at all (see noPlastic). */
var LOCAL=[];
function locals(){LOCAL=(window.HILO_LOCAL_SHOPS||[]).filter(function(s){return!!s&&filled(s.name)&&!s.example})}
locals();
try{(function(){var s=document.createElement("script");s.src="shops-local/shops-local.js";s.onload=function(){locals();if(/^(shops|store|home|compare|saved|result)$/.test(now))draw()};(document.head||document.body).appendChild(s)})()}catch(e){}
/* Only a photo or logo that is saved in the folder shops-local. Never a picture from the shop's website itself. */
function own(p){return typeof p==="string"&&/^shops-local\/[\w\/-]+\.(webp|jpg|png)$/.test(p)&&p.indexOf("..")<0}
/* The product page, without the bits that only count clicks (utm_, gclid, ref …). Cotla earns nothing from it. */
function plainLink(u){if(!web(u))return"";var a=u.split("#")[0].split("?"),q=(a[1]||"").split("&").filter(function(x){return x&&!/^(utm_[a-z]+|gclid|fbclid|msclkid|mc_[a-z]+|ref|ref_|aff[a-z_]*|affiliate|partner|campaign|source|srsltid)=/i.test(x)});return a[0]+(q.length?"?"+q.join("&"):"")}
/* The kinds of garment, in this order. The shop's own word decides the kind; with no match it goes under "Other". */
var KINDS=[["T-shirts",/t-?shirt|\btee|camiseta|shirtje/i,"tee"],["Shirts and blouses",/shirt|blouse|overhemd|hemd|camisa|blusa/i,"polo"],["Sweaters and cardigans",/sweat|jumper|cardigan|knit|trui|vest\b|jersey|hood|sudadera|chaqueta de punto|pullover/i,"sweater"],
 ["Trousers and shorts",/trouser|pant|broek|pantal|jean|legging|short|jogger/i,"trousers"],["Dresses and skirts",/dress|jurk|vestido|skirt|\brok\b|falda/i,"tee"],["Pyjamas",/pyjama|pajama|pijama|night|sleep|slaap|nacht/i,"tee"],
 ["Underwear",/under|bra\b|brief|boxer|slip|ondergoed|lingerie|ropa interior|bragas|calzonc/i,"tee"],["Socks",/sock|sok|calcet|tights|panty/i,"trousers"],["Baby",/baby|bebé|bebe|newborn|romper|body\b/i,"tee"],
 ["Accessories",/scarf|hat|beanie|glove|sjaal|muts|accessor|bufanda|gorro|guante|bag|tas\b/i,"tee"],["Home",/towel|sheet|bed|blanket|pillow|home|hogar|toalla|s[aá]bana|manta|handdoek|deken/i,"tee"]];
function kind(g){var c=String(g.category||"")+" "+String(g.name||""),i;for(i=0;i<KINDS.length;i++)if(KINDS[i][1].test(String(g.category||"")))return KINDS[i];for(i=0;i<KINDS.length;i++)if(KINDS[i][1].test(c))return KINDS[i];return["Other",/$^/,"tee"]}
function kindName(k){return k==="T-shirts"?T('T-shirts'):k==="Shirts and blouses"?T('Shirts and blouses'):k==="Sweaters and cardigans"?T('Sweaters and cardigans'):k==="Trousers and shorts"?T('Trousers and shorts'):k==="Dresses and skirts"?T('Dresses and skirts'):k==="Pyjamas"?T('Pyjamas'):k==="Underwear"?T('Underwear'):k==="Socks"?T('Socks'):k==="Baby"?T('Baby'):k==="Accessories"?T('Accessories'):k==="Home"?T('Home'):T('Other')}
/* Plant and animal fibres only: the shop says so, and Cotla reads it so too. */
function pure(g){return/^natural$/i.test(String(g.section||"").trim())&&natural(read(String(g.composition||"")))}
/* Founder's rule (15 Dec): a garment with plastic fibre in any amount is not listed at all: polyester, polyamide, elastane, acrylic, lurex …
   Also not listed: a composition that Cotla cannot read completely, and a row the data marks "removed". The scanner still reads every label.
   hilo-22: a fibre Cotla does not know is allowed only in the separate block, only with a note in English and Spanish that says
   what is not known, and only when its name is a plant or wood (eucalyptus, banana, bamboo …). Some plastic names (lurex, EVA, PU)
   are also unknown to Cotla, so an unknown name alone is never enough. */
var PLANTISH=/^(?!.*(poly|lurex|eva\b|pu\b|elast|spandex|lycra|nylon|acryl|vinyl|pvc|plastic|metal|rubber|micro|leather|leder|cuero|pelle|cuir|piel)).*(eucalyptus|banana|bamboo|beech|wood|pineapple|nettle|cactus)/i;
function noted(g){return!!g.note&&filled(g.note.en)&&filled(g.note.es)}
/* hilo-24 (Tester): a row that only gives the lining or a pocket says nothing about the outer fabric, so it is left out. */
var INNER=/\b(voering|lining|forro|bolsillo|pocket|zak|futter|doublure|fodera)\b/i,OUTER=/\b(exterior|outer|outside|buitenstof|buitenkant|shell|main|principal|cuerpo|body|tejido)\b/i;
function onlyInner(c){c=String(c||"");return INNER.test(c)&&!OUTER.test(c)}
function noPlastic(g){if(onlyInner(g.composition))return false;var r=read(String(g.composition||"")),apart=/^separate$/i.test(String(g.section||"").trim())&&noted(g);return r.ok&&[r].concat(r.others).every(function(p){return!p.leaves&&p.list.every(function(x){return!!x.f&&(x.type==="plant"||x.type==="animal"||x.type==="regenerated")||apart&&x.type==="unknown"&&PLANTISH.test(String(x.name||""))})})}
function note(g){return(noted(g)?'<br><span class="gnote">'+esc(LANG==="fr"&&FRL.notes[g.note.en]||g.note[LANG]||g.note.en)+'</span>':"")+(g.elastic===true?'<br><span class="gnote">'+T('Waistband elastic: material not stated by the shop')+'</span>':"")}
function wares(s){return(s.garments||[]).filter(function(g){return filled(g.name)&&filled(g.composition)&&!/removed/i.test(String(g.section||""))&&noPlastic(g)&&showable(g)})}
/* The row on the Shops screen: plant and animal fibres only (never mixed ones, founder's rule). "Best sellers" only when the
   shop data marks some; otherwise the row is just "From this shop". */
function flagged(s){return wares(s).filter(pure).filter(function(g){return g.best===true||/^(yes|true|1|ja|s[ií])$/i.test(String(g.best||""))})}
function best(s){var b=flagged(s);return(b.length?b:wares(s).filter(pure)).slice(0,6)}
function logo(s,big){return'<span class="mark'+(big?' big':'')+'">'+(own(s.logo)?'<img src="'+esc(s.logo)+'" alt="'+esc(s.name)+'">':'<span>'+esc(s.name)+'</span>')+'</span>'}
/* hilo-34: a shop or brand garment with no photo we may show stays a drawing. No other photo goes next to it:
   a fibre photo there could look like a photo of that garment or of where it came from. */
function face(g){var k=kind(g),o;if(own(g.photo))return'<img src="'+esc(g.photo)+'" alt="" loading="lazy" decoding="async">';o=look(read(String(g.composition)),k[2],KWANT[k[0]]);return o?gtile(o):""}
/* hilo-46: the kind of garment photo that fits a shop's own word. Accessories and home goods have no fitting photo:
   without their own photo they are not shown at all (wares), so a beanie never looks like a T-shirt. */
var KWANT={"T-shirts":"tee","Shirts and blouses":"shirt","Sweaters and cardigans":"sweater","Trousers and shorts":"trousers","Dresses and skirts":"dress","Socks":"socks"};
function showable(g){return own(g.photo)||!/^(Accessories|Home)$/.test(kind(g)[0])}
function stores(){
  if(!LOCAL.length)return"";
  return'<section class="stores" aria-labelledby="st"><h2 id="st">'+T('Shops on their own website')+'</h2><p class="small">'+T('Garments, compositions and prices according to each shop. Cotla did not check them.')+' '+T('Cotla is not linked to these shops.')+'</p>'+LOCAL.map(function(s,i){
    var l=best(s);
    return'<article class="store"><button type="button" class="logo" data-store="'+i+'" aria-label="'+esc(T('Open the shop {0}',s.name))+'">'+logo(s)+'<span class="go">'+(wares(s).length?T('See everything ({0})',String(wares(s).length)):T('Garments coming soon'))+' →</span></button>'
     +'<h3 class="kicker">'+(flagged(s).length?T('Best sellers'):T('From this shop'))+'</h3><div class="strip">'+(l.length?l.map(function(g){return'<button type="button" class="pick" data-store="'+i+'" data-at="'+wares(s).indexOf(g)+'"><span class="ph">'+face(g)+'</span><b>'+esc(g.name)+'</b>'+(filled(g.price)?'<span class="pr">'+esc(g.price)+'</span>':'')+'</button>'}).join(""):[0,1,2].map(function(){return'<span class="pick wait" aria-hidden="true"><span class="ph"></span><b></b></span>'}).join(""))+'</div></article>';
  }).join("")+'</section>';
}
V.store=function(){
  var s=LOCAL[state.store]||LOCAL[0];if(!s)return V.shops();
  var bar=chipBar(wares(s)),l=wares(s).filter(chipOk),groups=[[T('Plant and animal fibres'),T('According to the shop, and Cotla reads only fibres from plants or animals in them.'),l.filter(pure),"a"],[T('Mixed with other fibres'),T('Kept apart: according to the shop these also have fibres such as lyocell, viscose or modal, or the shop lists them apart.'),l.filter(function(g){return!pure(g)}),"b"]];
  var used=[];KINDS.concat([["Other"]]).forEach(function(k){if(l.some(function(g){return kind(g)[0]===k[0]}))used.push(k[0])});
  return(own(s.logo)?'<div class="storehead">'+logo(s,true)+'</div>':'')+'<div class="title"><h1 tabindex="-1">'+esc(s.name)+'</h1><p class="lede">'+(web(s.link)?away(plainLink(s.link),T('Visit the website')):'')+'</p><p class="small" style="margin-top:12px">'+T('Compositions and prices according to the public website of the shop{0}. Cotla did not check them, and earns nothing when you buy.',/^\d{4}-\d\d-\d\d$/.test(s.copied||"")?" ("+esc(s.copied)+")":"")+' '+T('Cotla is not linked to this shop.')+'</p></div>'
   +bar+(l.length?'<nav class="kinds pad" aria-label="'+esc(T('Kinds of garment'))+'">'+used.map(function(k){return'<button type="button" data-jump="k-'+esc(k.replace(/\W+/g,"-"))+'">'+kindName(k)+'</button>'}).join("")+'</nav>':(wares(s).length?'<p class="pad">'+T('No garment matches both choices.')+'</p>'+clearChips():'<p class="pad">'+T('Garments coming soon')+'</p>'))
   +groups.filter(function(x){return x[2].length}).map(function(x){return'<section class="section block-'+x[3]+'"><h2>'+x[0]+'</h2><p class="small">'+x[1]+'</p>'+shareNote()+used.map(function(k){
      var m=x[2].filter(function(g){return kind(g)[0]===k});if(!m.length)return"";
      return'<h3 class="kind" id="k-'+esc(k.replace(/\W+/g,"-"))+'-'+x[3]+'">'+kindName(k)+'</h3><div class="goods wares">'+m.map(function(g){var i=l.indexOf(g),u=plainLink(g.link);
        return'<div id="w'+i+'">'+heart({k:"p",name:g.name,shop:s.name,comp:g.composition,link:u||"",shape:kind(g)[2],photo:own(g.photo)?g.photo:""},g.name)+'<button class="good" type="button" data-good="'+esc(g.composition)+'" data-gshape="'+esc(kind(g)[2])+'"'+srcCode("s",s,g)+'><span class="g ph">'+face(g)+'</span><b>'+esc(g.name)+'</b></button><p class="small">'+(filled(g.price)?'<span class="pr">'+esc(g.price)+'</span><br>':'')+T('According to the shop: {0}',esc(g.composition))+shareLine(g.composition)+note(g)+(u?'<br>'+away(u,T('Buy at the shop')):'')+'</p></div>'}).join("")+'</div>';
    }).join("")+'</section>'}).join("")
   +(filled(s.credit)?'<p class="small pad credit">'+esc(LANG==="fr"&&FRL.frCredit&&FRL.frCredit(s.credit)||s.credit)+'</p>':'')+takedown();
};
/* hilo-23: well-known brands, from their own public websites. The data is in brands-local/brands-local.js, on this computer only.
   A small selection per brand (never the whole range), the brand name as plain text (no logo), the composition exactly as
   the brand wrote it ("according to the brand"), a link to the brand's own page, and Cotla's own drawing.
   hilo-39 (founder): a garment may show the brand's own main product photo, saved in brands-local/photos (cropped, no face,
   no logo). Only a photo from that folder is shown (bpic); with no photo the garment keeps Cotla's drawing.
   The same plastic rule as the shops: noPlastic(). Kept apart from the shops above. */
function bpic(p){return typeof p==="string"&&/^brands-local\/photos\/[\w-]+\.webp$/.test(p)&&p.indexOf("..")<0}
var BRANDS=[];
function brandsIn(){BRANDS=(window.HILO_LOCAL_BRANDS||[]).filter(function(b){return!!b&&filled(b.name)&&(b.garments||[]).some(fine)})}
function fine(g){return filled(g.name)&&filled(g.composition)&&web(g.link)&&noPlastic(g)}
brandsIn();
try{(function(){var s=document.createElement("script");s.src="brands-local/brands-local.js";s.onload=function(){brandsIn();if(/^(shops|brand|home|compare|saved|result)$/.test(now))draw()};(document.head||document.body).appendChild(s)})()}catch(e){}
/* hilo-47: the date the brand pages were read comes with the data (read:"2026-12-29"); older data without it keeps 2026-12-15. */
function bread(b){return b&&/^\d{4}-\d\d-\d\d$/.test(b.read)?b.read:"2026-12-15"}
function brands(){
  if(!BRANDS.length)return"";
  return'<section class="stores brands" aria-labelledby="br"><h2 id="br">'+T('Well-known brands')+'</h2><p class="small">'+T('A few garments from each brand, not the whole range. Compositions according to the public website of each brand ({0}). Cotla did not check them.',BRANDS.map(bread).sort().pop())+' '+T('Cotla is not linked to these brands.')+'</p><ul class="blist">'+BRANDS.map(function(b,i){
    return'<li><button type="button" data-brand="'+i+'"><b>'+esc(b.name)+'</b><span class="small">'+(b.garments.filter(fine).length===1?T('1 garment'):T('{0} garments',String(b.garments.filter(fine).length)))+' →</span></button></li>'}).join("")+'</ul></section>';
}
V.brand=function(){
  var b=BRANDS[state.brand]||BRANDS[0];if(!b)return V.shops();
  var bar=chipBar(b.garments.filter(fine)),l=b.garments.filter(fine).filter(chipOk),groups=[[T('Plant and animal fibres'),T('According to the brand, and Cotla reads only fibres from plants or animals in them.'),l.filter(function(g){return natural(read(String(g.composition)))}),"a"],[T('Mixed with other fibres'),T('Kept apart: according to the brand these also have fibres such as lyocell, viscose or modal.'),l.filter(function(g){return!natural(read(String(g.composition)))}),"b"]];
  /* hilo-47 (Manager): the page is headed "Brand: name", in plain text, never a logo or wordmark. */
  return'<div class="title"><h1 tabindex="-1">'+T('Brand: {0}',esc(b.name))+'</h1><p class="small" style="margin-top:12px">'+T('A few garments from this brand, not the whole range. Compositions according to the public website of the brand ({0}). Cotla did not check them, and earns nothing when you buy.',bread(b))+' '+T('Cotla is not linked to this brand.')+'</p></div>'
   +bar+(l.length?'':'<p class="pad">'+T('No garment matches both choices.')+'</p>'+clearChips())+groups.filter(function(x){return x[2].length}).map(function(x){return'<section class="section block-'+x[3]+'"><h2>'+x[0]+'</h2><p class="small">'+x[1]+'</p>'+shareNote()+'<div class="goods wares">'+x[2].map(function(g){var u=plainLink(g.link),sh=kind(g)[2];
      return'<div>'+heart({k:"p",t:"b",name:String(g.name),shop:String(b.name),comp:String(g.composition),link:u||"",shape:sh,photo:bpic(g.photo)?g.photo:""},String(g.name))+'<button class="good" type="button" data-good="'+esc(g.composition)+'" data-gshape="'+esc(sh)+'"'+srcCode("b",b,g)+'><span class="g ph">'+(bpic(g.photo)?'<img src="'+esc(g.photo)+'" alt="" loading="lazy" decoding="async">':face({composition:g.composition,category:g.category,name:g.name}))+'</span><b>'+esc(g.name)+'</b></button><p class="small">'+T('According to the brand: {0}',esc(g.composition))+shareLine(g.composition)+(u?'<br>'+away(u,T('See it on the brand website')):'')+'</p></div>'}).join("")+'</div></section>'}).join("")
   +(l.some(function(g){return bpic(g.photo)})&&filled(b.credit)?'<p class="small pad credit">'+bcredit(b.credit)+' '+T('Photos were cropped and made smaller for the app.')+'</p>':'')+takedown()
   +(l.some(function(g){return!bpic(g.photo)})?'<p class="small pad credit">'+T('Garments without their own photo show an example picture of a real garment, not the brand’s garment. Credits are in Learn.')+'</p>':'');
};
/* hilo-46 (Manager, patterns from similar apps).
   1. Filter chips on Shops, a shop page and a brand page: one kind of garment and one fibre at a time. Only chips that have garments are shown.
   2. "Similar garments in natural fibres" on a result with a low natural fibre share: up to 3 real garments of the same kind
      from the shops and brands on this computer, made only of plant or animal fibres according to the shop or brand,
      each with its own real photo and a link to its own page. No health or eco words. Hidden without the local folders. */
var KIDS=/\b(kids?|child|children|baby|toddler|junior|ni[ñn][oa]s?|infantil|b[eé]b[eé]|enfants?|kinder)\b/i;
var CHT=[["Tops",function(g){return kind(g)[0]==="T-shirts"}],["Shirts",function(g){return kind(g)[0]==="Shirts and blouses"}],["Knitwear",function(g){return kind(g)[0]==="Sweaters and cardigans"}],["Trousers",function(g){return kind(g)[0]==="Trousers and shorts"}],["Dresses",function(g){return kind(g)[0]==="Dresses and skirts"}],["Kids",function(g){return kind(g)[0]==="Baby"||KIDS.test(String(g.category||"")+" "+String(g.name||""))}],["Accessories",function(g){return kind(g)[0]==="Accessories"}]];
var CHF=[["Cotton","cotton"],["Linen","linen"],["Wool","wool"],["Silk","silk"],["Hemp","hemp"]];
function hasF(g,id){var r=read(String(g.composition||""));return[r].concat(r.others).some(function(p){return p.list.some(function(x){return!!x.f&&(x.f.id===id||FAM[x.f.id]===id)})})}
/* hilo-47 (Tester): when no garment matches the chosen chips, one button clears them. */
function clearChips(np){return'<p style="margin-top:12px"'+(np?'':' class="pad"')+'><button type="button" class="btn line" data-act="clearchips">'+T('Clear filters')+'</button></p>'}
function chipOk(g){var t=CHT.filter(function(x){return x[0]===state.ct})[0];return(!t||t[1](g))&&(!state.cf||hasF(g,state.cf))}
function chipBar(l){
  var ts=CHT.filter(function(t){return l.some(t[1])}),fs=CHF.filter(function(f){return l.some(function(g){return hasF(g,f[1])})});
  if(state.ct&&!ts.some(function(t){return t[0]===state.ct}))state.ct="";if(state.cf&&!fs.some(function(f){return f[1]===state.cf}))state.cf="";
  if(ts.length+fs.length<2)return"";
  var b=function(k,v,t,on){return'<button type="button" class="fchip" data-'+k+'="'+v+'" aria-pressed="'+on+'">'+T(t)+'</button>'};
  return'<div class="fchips pad" role="group" aria-label="'+esc(T('Filter garments'))+'">'+ts.map(function(t){return b("ct",t[0],t[0],state.ct===t[0])}).join("")+(ts.length&&fs.length?'<i aria-hidden="true"></i>':'')+fs.map(function(f){return b("cf",f[1],f[0],state.cf===f[1])}).join("")+'</div>';
}
/* All real garments with their own photo: shops (plant and animal fibres only, as on the Shops screen) and brands. */
function realOnes(){var o=[];
  LOCAL.forEach(function(s){wares(s).filter(pure).forEach(function(g){if(own(g.photo))o.push({t:"s",o:s,g:g})})});
  BRANDS.forEach(function(b){b.garments.filter(fine).forEach(function(g){if(bpic(g.photo))o.push({t:"b",o:b,g:g})})});
  return o}
function realCard(x){var g=x.g,u=plainLink(g.link),b=x.t==="b";
  return'<div><button class="good" type="button" data-good="'+esc(g.composition)+'" data-gshape="'+esc(kind(g)[2])+'"'+srcCode(x.t,x.o,g)+'><span class="g ph"><img src="'+esc(g.photo)+'" alt="" loading="lazy" decoding="async"></span><b>'+esc(g.name)+'</b></button><p class="small">'+esc(x.o.name)+'<br>'+T(b?'According to the brand: {0}':'According to the shop: {0}',esc(g.composition))+(u?'<br>'+away(u,T(b?'See it on the brand website':'See it at the shop')):'')+'</p></div>'}
function realCredits(l){var seen=[];return l.filter(function(x){if(seen.indexOf(x.o)>-1||!filled(x.o.credit))return false;seen.push(x.o);return true}).map(function(x){return'<p class="small credit">'+(x.t==="b"?bcredit(x.o.credit):esc(LANG==="fr"&&FRL.frCredit&&FRL.frCredit(x.o.credit)||x.o.credit))+'</p>'}).join("")}
/* Shops screen: with a chip chosen, the garments that match, from every shop and brand on this computer. */
function finds(){if(!LOCAL.length&&!BRANDS.length)return"";var all=realOnes(),bar=chipBar(all.map(function(x){return x.g}));if(!bar)return"";
  var l=(state.ct||state.cf)?all.filter(function(x){return chipOk(x.g)}):[];
  return'<section class="finds" aria-labelledby="fdT"><h2 id="fdT" class="exh">'+T('Find a garment')+'</h2>'+bar.replace(' pad"','"')+(state.ct||state.cf?'<p class="small" role="status">'+(l.length===1?T('1 garment'):T('{0} garments',String(l.length)))+'. '+T('Compositions according to each shop or brand. Cotla did not check them.')+' '+T('Cotla is not linked to these shops or brands.')+(l.length?'':' '+T('No garment matches both choices.'))+'</p>'+(l.length?'':clearChips(true))+'<div class="goods wares">'+l.map(realCard).join("")+'</div>'+realCredits(l):'')+'</section>'}
var WANT={tee:"T-shirts",polo:"Shirts and blouses",sweater:"Sweaters and cardigans",trousers:"Trousers and shorts"};
function similar(r){
  if(!LOCAL.length&&!BRANDS.length)return"";var s=SH.share(r);if(!s.ok||s.p>=50)return"";
  var it=state.item||{},k=it.src&&it.src.name?kind({category:"",name:it.src.name})[0]:"";if(!k||k==="Other")k=WANT[it.shape||state.shape]||"";
  var pool=realOnes().filter(function(x){return kind(x.g)[0]===k&&natural(read(String(x.g.composition)))&&!(it.src&&it.src.name===String(x.g.name)&&it.src.owner===String(x.o.name))}),pick=[],used=[];
  /* one garment per shop or brand first, then more */
  pool.forEach(function(x){if(pick.length<3&&used.indexOf(x.o)<0){pick.push(x);used.push(x.o)}});
  pool.forEach(function(x){if(pick.length<3&&pick.indexOf(x)<0)pick.push(x)});
  if(!pick.length)return"";
  return'<section class="similar" aria-labelledby="smT"><h2 id="smT">'+T('Similar garments in natural fibres')+'</h2><p class="small">'+T('The same kind of garment, made only of plant or animal fibres according to the shop or brand. Cotla did not check them, and earns nothing when you buy.')+' '+T('Cotla is not linked to these shops or brands.')+'</p><div class="goods wares">'+pick.map(realCard).join("")+'</div>'+realCredits(pick)+'</section>'}
V.learn=function(){
  return'<div class="title"><h1 tabindex="-1">'+T('Learn')+'</h1><p class="lede">'+T('What the words and logos on a label really promise.')+'</p></div><section class="pad plain"><h2>'+T('Certificates')+'</h2><div style="margin-top:8px">'+CERTS.map(function(c){return'<details><summary><span><b style="font-weight:600">'+c[0]+'</b><br><span class="small">'+T(c[1])+'</span></span></summary><div class="body"><h3>'+T('It covers')+'</h3><p>'+T(c[2])+'</p><h3>'+T('It does not promise')+'</h3><p>'+T(c[3])+'</p><p style="margin-top:12px"><a href="'+c[4]+'" target="_blank" rel="noopener">'+T('Read it at the source')+'</a></p></div></details>'}).join("")+'</div></section><section class="section plain faq"><h2>'+T('Often said, not quite true')+'</h2><div style="margin-top:8px">'+MYTHS.map(function(m){return'<details><summary><span>'+T(m[0])+'</span></summary><div class="body"><p>'+T(m[1])+'</p></div></details>'}).join("")+'</div></section><section class="section plain"><h2>'+T('Washing symbols')+'</h2><div style="margin-top:8px">'+C.symbols.map(function(s){return'<details><summary><span>'+esc(fact(s,"name"))+'</span></summary><div class="body"><p>'+esc(fact(s,"meaning"))+'</p></div></details>'}).join("")+'</div></section>'+guideBox()+('<section class="section plain" id="privacy"><h2>'+T('Privacy')+'</h2>'+['What Cotla keeps on this device: your language, the garments you save, your likes and your history, how many free scans you used this month, and which screens the sheep guide has shown. It stays in this browser and you can delete it at any time: in History (Clear all), with the remove buttons, with Clear all my data below, or by clearing this site\'s data in your browser.','Cotla sends nothing. A label photo is read on this device and is never kept or uploaded.','Every file of Cotla, also the label reader, comes from the same website. Like every website, its host may keep the IP addresses of visitors in its logs.'].map(function(t){return'<p class="small" style="margin-top:10px">'+T(t)+'</p>'}).join("")+cookies()+privMore()+'</section>'+aboutRes()+'<section class="section plain"><h2>'+T('Photo credits')+'</h2><p class="lede">'+T('All photos are saved in the app, so they work without internet. Each has a free licence.')+'</p><p class="small" style="margin-top:10px">'+T('Photos were cropped and made smaller for the app.')+'</p><ul style="padding-left:18px;margin:14px 0 0">'+PICS.concat(GARS,Object.keys(OR.photos).map(function(k){return OR.photos[k]})).filter(function(p,i,a){for(var j=0;j<i;j++)if(a[j].file===p.file)return false;return true}).map(function(p){return'<li class="small" style="margin-bottom:10px">'+esc(words2(p.alt)).replace(/\.?$/,". ")+credit(p)+'</li>'}).join("")+'</ul><p class="small" style="margin-top:12px">'+T('Fonts: Libre Caslon Display and Hanken Grotesk, under the SIL Open Font License 1.1. The licence texts are in the app, in the fonts folder.')+'</p></section>');
};
/* hilo-47 (Legal, plan/cookie-check.md): no cookie banner, because Cotla sets no cookies and has no trackers. What it keeps on the
   device is only there for what the person asked for. So: one block in Learn > Privacy, and one short line the first time,
   with "Privacy" and "OK" only (no Accept or Reject, nothing to tick). The line sits in the page, above the screen, so it never
   covers Scan; after OK or Privacy it does not come back on this device (kept in the guide's own note "hilo-guide", no new stored item).
   It does not move, so "reduce motion" is kept. */
var GHPRIV="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
function cookies(){return'<h3 style="margin-top:22px">'+T('Cookies and storage on your device')+'</h3>'+['Cotla uses no cookies, no analytics, no ads and no trackers.','To work, Cotla saves a few things in your browser\'s storage on this device only: your likes, history and wardrobe, your language, whether you have seen the intro, and a copy of the app so it works offline. Your label photo is read on your device and never uploaded.','This storage is needed for features you choose to use, so we do not ask for permission. Nobody else can read it, and we do not receive it.','To delete it: use "Clear all my data" here, or clear this site\'s data in your browser settings.'].map(function(t){return'<p class="small" style="margin-top:10px">'+T(t)+'</p>'}).join("")+wipeBox()
  +'<p class="small" style="margin-top:10px">'+T('Cotla is hosted on GitHub Pages. Like any web host, GitHub records technical data such as your IP address when the page loads.')+' '+away(GHPRIV,T('See GitHub\'s privacy statement.'))+'</p><p class="small" style="margin-top:10px">'+T('When you open a link to a shop or brand, you leave Cotla, and that site\'s own cookie rules apply.')+'</p>'}
/* hilo-47 (Legal, plan/legal-app-check-2026-12-30.md, items 1, 2 and 5; founder via Manager, 30 December 2026): the rest of the
   privacy notice (camera, who runs Cotla, rights and a complaint to the AEPD, why it is stored, date), the "About Cotla's results" text,
   and the takedown line on brand and shop pages. Who runs it: only "Cotla", never a person's name. Contact: the Cotla email, approved
   by the founder; shown as plain text (no mailto link, nothing opens by itself). No imprint or legal notice page (founder). */
var HCONTACT="healthyct0@gmail.com",PRIVDATE="2026-12-30";
function pdate(){var d=PRIVDATE.split("-"),n=+d[2],m=+d[1]-1;return LANG==="es"?n+" de "+["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][m]+" de "+d[0]:LANG==="fr"?n+" "+["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][m]+" "+d[0]:n+" "+["January","February","March","April","May","June","July","August","September","October","November","December"][m]+" "+d[0]}
function privMore(){return[['Camera.','If you allow it, Cotla uses your camera only while you scan a label. The picture is read on this device and then dropped.'],['Who runs Cotla.','Cotla. It is a test version and not yet a company. Questions, or a request about your data: {0}.'],['Your rights.','Cotla does not receive your data, so there is nothing for us to look up or delete: you control it on your device. You can still ask us anything, and you may complain to the Spanish data protection authority (AEPD, aepd.es) or the one in your country.'],['Why we store it.','Only to give you the features you use (GDPR art. 6.1.b and f). No profiling, no selling, no advertising.']].map(function(x){return'<p class="small" style="margin-top:10px"><b>'+T(x[0])+'</b> '+T(x[1],'<span class="mail">'+HCONTACT+'</span>')+'</p>'}).join("")+'<p class="small" style="margin-top:10px">'+T('Last updated: {0}.',pdate())+'</p>'}
function aboutRes(){return'<section class="section plain" id="about-results"><h2>'+T('About Cotla\'s results')+'</h2><p class="small" style="margin-top:10px">'+T('Cotla explains what a care label and its fibres usually mean. It is general information, not a test of the garment.')+'</p><ul class="small" style="padding-left:18px;margin:10px 0 0">'+['Cotla can misread a label. Always check the label itself.','A result is not a promise of quality, durability or how a garment will wash.','Shop and brand information is shown as they publish it ("according to the shop/brand"). Cotla did not check it.','Cotla is not linked to the shops and brands shown, unless a page says so. Names and brands belong to their owners.','Cotla is free to use, as it is, and may change or stop. Nothing here limits your rights as a consumer.'].map(function(t){return'<li style="margin-bottom:6px">'+T(t)+'</li>'}).join("")+'</ul></section>'}
function takedown(){return'<p class="small pad credit">'+T('Are you this brand or shop and want something changed or removed? Write to {0} and we will do it quickly.','<span class="mail">'+HCONTACT+'</span>')+'</p>'}
/* hilo-47 (Manager and Legal): one "Clear all my data" button. It asks first (in the page, no pop-up), then deletes everything Cotla
   keeps in this browser: local storage, IndexedDB, the offline copy (caches) and the offline helper, and reloads. */
function wipeBox(){return state.wipeAsk?'<div class="wipe" role="group" aria-labelledby="wipeQ"><p class="small" id="wipeQ"><b>'+T('Delete everything Cotla keeps on this device?')+'</b> '+T('Your likes, history, wardrobe, settings and the offline copy go. This cannot be undone.')+'</p><span><button type="button" class="btn" data-act="wipe-yes">'+T('Yes, delete all')+'</button><button type="button" class="btn line" data-act="wipe-no">'+T('Cancel')+'</button></span></div>':'<button type="button" class="btn line wipebtn" data-act="wipe">'+T('Clear all my data')+'</button>'}
function wipeAll(){var jobs=[];try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}
  try{if(window.indexedDB&&indexedDB.databases)jobs.push(indexedDB.databases().then(function(l){return Promise.all(l.map(function(d){return new Promise(function(ok){var r=indexedDB.deleteDatabase(d.name);r.onsuccess=r.onerror=r.onblocked=function(){ok()}})}))}).catch(function(){}))}catch(e){}
  try{if(window.caches)jobs.push(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n)}))}).catch(function(){}))}catch(e){}
  try{if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)jobs.push(navigator.serviceWorker.getRegistrations().then(function(l){return Promise.all(l.map(function(r){return r.unregister()}))}).catch(function(){}))}catch(e){}
  var done=function(){location.reload()};Promise.all(jobs).then(done,done)}
var noteOff=gRead().note;
function noteSeen(){noteOff=true;var o=gRead();o.note=true;gWrite(o)}
function cnote(){return noteOff?"":'<aside class="cnote" role="note"><p>'+T('Cotla saves your likes, history and settings only on this device. No cookies, no tracking.')+'</p><span><button type="button" class="textlink" data-act="cpriv">'+T('Privacy')+'</button><button type="button" class="btn line" data-act="cok">'+T('OK')+'</button></span></aside>'}
/* hilo-19: "Liked" (was "Saved"). Products and fabrics with a heart, then the garments saved from a label.
   Cotla sells nothing: a liked product only links to the shop's own page. */
function seg(on){return'<div class="seg pad" role="group" aria-label="'+T('Liked and history')+'"><button type="button" data-go="saved" aria-pressed="'+(on==="saved")+'">'+T('Liked')+'</button><button type="button" data-go="history" aria-pressed="'+(on==="history")+'">'+T('History')+'</button></div>'}
V.saved=function(){
  var p=LIKES.filter(function(x){return x.k==="p"}),f=LIKES.filter(function(x){return x.k==="f"});
  return'<div class="title"><h1 tabindex="-1">'+T('Liked')+'</h1><p class="lede">'+T('What you liked, and the garments you saved. Only on this device.')+'</p></div>'+seg("saved")+
  (LIKES.length?"":'<p class="pad small" style="margin-top:18px">'+T('Tap the heart on a product or a fabric to keep it here.')+'</p>')+
  (p.length?'<section class="section"><h2>'+T('Products')+'</h2><p class="small" style="margin-top:8px">'+T('You cannot buy in Cotla. Each product links to the shop.')+'</p><div class="goods liked" style="margin-top:18px">'+p.map(likedProduct).join("")+'</div></section>':"")+
  (f.length?'<section class="section"><h2>'+T('Fabrics')+'</h2><div style="margin-top:8px">'+f.map(likedFabric).join("")+'</div></section>':"")+
  wardrobe();
};
/* hilo-45 (Tester): a liked shop or brand garment shows its photo only with its credit, found again in the data on this computer.
   Without it (the folder is not there) the tile shows the drawing. Brand garments say "according to the brand" and link to the brand. */
function ownerOf(t,n){return(t==="b"?BRANDS:LOCAL).filter(function(o){return o&&String(o.name)===n})[0]}
function shortCred(t,c,owner){var m=/, from ([\w.-]+\.[a-z]{2,}), read on /i.exec(c||"");
  return m?T("Photo: {0}",esc(owner)+", "+esc(m[1])):(t==="b"?bcredit(c):esc(LANG==="fr"&&FRL.frCredit&&FRL.frCredit(c)||c))}
function likedProduct(x){var r=read(x.comp),sh=SHAPES.some(function(s){return s[0]===x.shape})?x.shape:"sweater",b=x.t==="b",o=ownerOf(x.t,x.shop),c=o&&filled(o.credit)?String(o.credit):"",ph=c&&(b?bpic(x.photo):own(x.photo));
  var eg=!ph&&r.ok&&look(r,sh);
  return'<div>'+heart(x,x.name)+'<span class="g ph">'+(ph?'<img src="'+esc(x.photo)+'" alt="" loading="lazy" decoding="async">':eg?gtile(eg):"")+'</span><b class="gname">'+esc(x.name)+'</b><p class="small">'+esc(x.shop)+'<br>'+T(b?'According to the brand: {0}':'According to the shop: {0}',esc(x.comp))+(b?'<br>'+T('Cotla is not linked to this brand.'):'')+(x.link?'<br>'+away(plainLink(x.link)||x.link,T(b?'See it on the brand website':'See it at the shop')):'')+'</p>'+(ph?'<p class="small credit tcred">'+shortCred(x.t,c,x.shop)+'</p>':eg?'<p class="small credit tcred">'+exTag(eg)+'. '+gcred(eg.g)+'</p>':'')+'</div>'}
function likedFabric(x){var f=fabricById(x.id),n=fact(f,"name");
  return'<div class="frow"><button type="button" class="fgo" data-fabric="'+esc(f.id)+'">'+fthumb(f.id,f.type,THREAD[f.id]||COL[f.type][0])+'<span><b style="font-weight:600">'+esc(n)+'</b><br><span class="small">'+T(KIND[f.type])+'</span></span></button>'+heart(x,n)+'</div>'}
/* hilo-19: History. Label scans, typed labels and searches, newest first. Tap one to open it again. */
V.history=function(){
  return'<div class="title"><h1 tabindex="-1">'+T('History')+'</h1><p class="lede">'+T('Your label scans and searches, newest first.')+'</p></div>'+seg("history")+
  '<div class="pad"><p class="small" style="margin-top:18px">'+T('Kept only on this device and never sent. Cotla keeps the words, never the photo, and only the last {0}.',String(MAXH))+'</p>'+
  (PAST.length?'<ol class="past">'+PAST.map(pastRow).join("")+'</ol><button class="textlink" type="button" data-act="clearpast">'+T('Clear all')+'</button>':pics("history").slice(0,1).map(function(p){return pic(p,"hpic")}).join("")+'<p class="lede" style="margin:18px 0 22px">'+T('Nothing here yet. Scan a label or search, and it shows up here.')+'</p><button class="btn" type="button" data-go="scan">'+T('Scan a label')+'</button>')+'</div>';
};
function when(t){var d=new Date(t);try{var s=d.toLocaleString(({es:"es-ES",fr:"fr-FR"})[LANG]||"en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});return LANG==="fr"&&d.getDate()===1?s.replace(/^1(?!\d)/,"1er"):s}catch(e){return d.toISOString().slice(0,16).replace("T"," ")}}
function pastRow(h,i){
  var w=h.q?"“"+h.q+"”":cap(shown(h)),k=h.k==="scan"?T('Scanned label'):h.k==="typed"?T('Typed label'):h.k==="fabrics"?T('Search in Fabrics'):T('Search in Shops');
  return'<li><button type="button" class="open" data-past="'+esc(h.id)+'"><span class="small"><b>'+k+'</b> · <time datetime="'+new Date(h.t).toISOString()+'">'+esc(when(h.t))+'</time></span><span class="what">'+esc(w)+'</span>'+
  (h.unsure?'<span class="small">'+T('Cotla was not sure when it read this photo. You checked the words.')+'</span>':'')+
  (Array.isArray(h.could)?h.could.filter(function(c){return Array.isArray(c)&&str(c[0],40)&&Array.isArray(c[1])}).map(function(c){return'<span class="small">'+T('Could be:')+' '+esc(guessNames(c[1]))+' '+T('(a guess for {0}, not what the label says)',esc(c[0]))+'</span>'}).join(""):'')+
  '</button><button type="button" class="del" data-unpast="'+esc(h.id)+'" aria-label="'+esc(T('Delete: {0}, {1} ({2} of {3})',w.split("\n")[0],when(h.t),String(i+1),String(PAST.length)))+'">'+T('Delete')+'</button></li>'}
function wardrobe(){
  var l=state.saved,used=WASH.filter(function(w){return l.some(function(g){return g.wash===w[0]})});
  if(state.group&&!used.some(function(w){return w[0]===state.group}))state.group="";
  if(!l.length)return'<section class="section"><h2>'+T('Your wardrobe')+'</h2><p class="lede">'+T('Nothing here yet. Scan a label and save the garment.')+'</p><div class="empty" style="margin-top:18px">'+[gById("g-linen-shirt")].filter(Boolean).map(function(g){return gfig({g:g,plain:true})}).join("")+'<button class="btn" type="button" data-go="scan">'+T('Scan a label')+'</button></div></section>';
  var sum={},n=0;l.forEach(function(g){var r=read(g.text);n++;r.list.forEach(function(x){var k=x.f?x.f.id:"?";sum[k]=sum[k]||{p:0,c:x.c,type:x.type,f:x.f,name:x.name};sum[k].p+=x.p/r.total*100})});
  var all={list:Object.keys(sum).map(function(k){sum[k].p/=n;return sum[k]}).sort(function(a,b){return b.p-a.p}),total:100},k=kinds(all);
  var show=state.group?l.filter(function(g){return g.wash===state.group}):l;
  return'<section class="section"><h2>'+T('Your wardrobe')+'</h2><p class="lede">'+T(l.length===1?"{0} saved garment.":"{0} saved garments.",l.length)+'</p><div class="woven" style="margin:22px 0 26px">'+ribbon(all)+'<div class="kinds" style="border:0;padding-top:0">'+[["Natural",k.natural,COL.plant[0]],["Regenerated",k.regenerated,COL.regenerated[0]],["Synthetic",k.synthetic,COL.synthetic[0]],["Not known",k.unknown,COL.unknown[0]]].filter(function(x){return x[1]||x[0]!=="Not known"}).map(function(x){return kindRow(x)+'<span>'+Math.round(x[1])+'%</span>'}).join("")+'</div><p class="small" style="margin-top:12px">'+T("The average of your labels. Every garment counts the same. Linings and other extra parts are not included.")+''+(l.some(mine)?"":" "+T("These garments are examples."))+'</p></div>'+
  (used.length?'<h2>'+T('Wash together')+'</h2><div class="wash" role="group" aria-label="'+T('Show garments by washing symbol')+'" style="margin-bottom:8px"><button type="button" data-group="" aria-pressed="'+!state.group+'">'+T('All')+'</button>'+used.map(function(w){return'<button type="button" data-group="'+w[0]+'" aria-pressed="'+(state.group===w[0])+'">'+T(w[1])+'</button>'}).join("")+'</div><p class="small" style="margin-bottom:22px">'+T(state.group==="no"?"These stay out of the machine.":"Still keep dark and light colours apart.")+'</p>':"")+
  '<div class="goods">'+show.map(function(g){var r=read(g.text),eg=!srcOk(g.src)&&gfor(g,r);return'<button class="good" type="button" data-id="'+esc(g.id)+'"><span class="g ph">'+(srcOk(g.src)?'<img src="'+esc(g.src.photo)+'" alt="" loading="lazy" decoding="async">':eg?gtile(eg):"")+'</span><b>'+esc(g.name||(srcOk(g.src)?g.src.name:shapeName(g.shape)))+'</b>'+(srcOk(g.src)&&g.name&&g.name!==g.src.name?'<span class="small gname">'+esc(g.src.name)+'</span>':'')+'<span class="small">'+esc(cap(head(r)))+(rest(r)?'<br>'+esc(cap(rest(r))):'')+'</span>'+(srcOk(g.src)&&filled(g.src.credit)?'<span class="small credit tcred">'+shortCred(g.src.t,g.src.credit,g.src.owner)+'</span>':eg?'<span class="small credit tcred">'+exTag(eg)+'. '+gcred(eg.g)+'</span>':'')+'</button>'}).join("")+'</div><p class="small" style="margin-top:30px">'+T('Your garments are kept only in this browser. Clearing the browser removes them.')+'</p><button class="textlink" type="button" data-act="wipe">'+T('Delete all garments')+'</button></section>';
};

/* The camera inside the app. The picture is cut to the frame on the screen. */
var stream=null;
function stopCamera(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}}
function camera(){
  navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"environment",width:{ideal:1920},height:{ideal:1440}}}).then(function(s){
    if(now!=="scan"){s.getTracks().forEach(function(t){t.stop()});return}
    stream=s;var f=$("#finder"),v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.srcObject=s;
    f.querySelectorAll(".tag,img").forEach(function(x){x.remove()});f.insertBefore(v,f.firstChild);v.play();
    var b=$("#cam");b.dataset.act="snap";b.textContent=T("Read this label");
  }).catch(function(){toast(T("The camera did not open. Choose a photo instead."))});
}
function snap(){
  var v=$("#finder video");if(!v||!v.videoWidth)return;
  var b=$("#finder").getBoundingClientRect(),k=Math.max(b.width/v.videoWidth,b.height/v.videoHeight),w=b.width/k,h=b.height/k,c=document.createElement("canvas");
  c.width=w;c.height=h;c.getContext("2d").drawImage(v,(v.videoWidth-w)/2,(v.videoHeight-h)/2,w,h,0,0,w,h);stopCamera();
  c.toBlob(function(x){take(URL.createObjectURL(x))},"image/jpeg",.92);
}
var job=0;
function take(url){
  var i=new Image();
  i.onerror=function(){URL.revokeObjectURL(url);toast(T("This photo could not be opened. Try another one."))};
  i.onload=function(){
    if(state.photo)URL.revokeObjectURL(state.photo);
    state.photo=url;state.draft="";state.check=null;
    if(!HILO_PHOTO.can)return go("type");
    if(!scansLeft()){state.photo=null;URL.revokeObjectURL(url);return go("scan")}
    /* hilo-32 (Manager): a scan is counted later, only when the label was read and the person confirms the words.
       A failed or blurry photo never uses a free scan. */
    var me=++job;state.reading=true;now="scan";draw(true);
    HILO_PHOTO.read(i,function(p){var b=$("#bar");if(b&&me===job){b.style.width=Math.round(p*100)+"%";b.parentNode.setAttribute("aria-valuenow",Math.round(p*100))}}).catch(function(){return{text:"",found:0,sure:false}}).then(function(c){
      if(me!==job)return;state.reading=false;state.check=c;state.draft=proposal(c.text);go("type");
    });
  };
  i.src=url;
}

/* A picture of the garment, to keep or share. */
function picture(){
  var r=state.result,c=document.createElement("canvas"),x=c.getContext("2d"),ph=$(".vitrine .stage img"),i=new Image();
  /* hilo-47 (founder: no drawings anywhere): the picture uses the real photo shown on the result, fitted inside its box. */
  /* hilo-69 (Tester MED 1): the caption and the photo credit under the photo on screen go on the picture too, line by line, in the chosen language.
     A line that is only a link ("See it at the shop") is left out. */
  var cap2=[],vc=$(".vitrine .vcred");
  if(vc)vc.innerHTML.split(/<br\s*\/?>/i).forEach(function(h,n){if(/^\s*<a [^>]*>[^<]*<\/a>\s*$/.test(h))return;var d=document.createElement("div");d.innerHTML=h;var s=d.textContent.replace(/\s+/g," ").trim();if(s)cap2.push([s,n===0])});
  if(!ph)return;c.width=1080;c.height=1350;
  i.onload=function(){
    var cl=[],lh=32;x.font="25px 'Hanken Grotesk', Arial, sans-serif";
    cap2.forEach(function(p){var w="",b=p[1];p[0].split(" ").forEach(function(v){if(w&&x.measureText(w+" "+v).width>940){cl.push([w,b]);w=v}else w=w?w+" "+v:v});if(w)cl.push([w,b])});
    cl=cl.slice(0,7);var bh=Math.max(420,775-cl.length*lh-14);
    x.fillStyle="#FAF9F6";x.fillRect(0,0,1080,1350);x.fillStyle="#14203A";x.fillRect(0,0,1080,150);x.fillStyle="#A98545";x.fillRect(0,150,1080,3);
    x.textAlign="center";x.fillStyle="#fff";x.font="64px Caslon, Georgia, serif";x.fillText("C  O  T  L  A",540,97);
    var k=Math.min(760/i.naturalWidth,bh/i.naturalHeight),dw=i.naturalWidth*k,dh=i.naturalHeight*k;x.drawImage(i,160+(760-dw)/2,190+(bh-dh)/2,dw,dh);
    x.fillStyle="#3C3530";cl.forEach(function(l,n){x.font=(l[1]?"600 ":"")+"25px 'Hanken Grotesk', Arial, sans-serif";x.fillText(l[0],540,190+bh+14+24+n*lh,1000)});
    var at=90;r.list.forEach(function(f){var w=f.p/r.total*900;x.fillStyle=f.c;x.fillRect(at,1030,w+1,34);at+=w});
    x.fillStyle="#14203A";x.font="54px Caslon, Georgia, serif";
    /* Every part of the label is on the picture. The letters get smaller until all of it fits. */
    var lines,size=56;
    do{size-=2;x.font=size+"px Caslon, Georgia, serif";lines=[];full(r).split("\n").forEach(function(p){lines.push("");cap(p).replace(/, /g,",\n").split("\n").forEach(function(w){if(lines[lines.length-1]&&x.measureText(lines[lines.length-1]+w).width>940)lines.push("");lines[lines.length-1]+=w+" "})})}while(size>16&&(lines.length*size*1.18>230||lines.some(function(l){return x.measureText(l.trim()).width>1000})));
    lines.forEach(function(l,n){x.fillText(l.trim(),540,1084+size+n*size*1.18,1000)});
    c.toBlob(function(b){
      var f;try{f=new File([b],"cotla-garment.png",{type:"image/png"})}catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})&&navigator.maxTouchPoints)return navigator.share({files:[f]}).catch(function(){});
      var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="cotla-garment.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},5000);toast(T("Picture saved to your downloads"));
    },"image/png");
  };
  i.src=ph.currentSrc||ph.src;
}

var TAB={home:"home",scan:"home",type:"home",result:"home",fabrics:"fabrics",compare:"compare",shops:"shops",shop:"shops",store:"shops",brand:"shops",learn:"learn",pro:"home",howshare:"home",saved:"",history:""},now="home";
function draw(focus){
  if(now==="shop"&&!visible(SHOPS[state.shop]))now="shops";
  main.innerHTML=cnote()+V[now]();
  document.querySelectorAll(".tabs button").forEach(function(b){if(b.dataset.go===TAB[now])b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  $("#back").hidden=!state.depth;$("#lang").hidden=!!state.depth;remember();tabLine();
  if(focus){window.scrollTo(0,0);var h=$("h1",main);if(h)h.focus({preventScroll:true})}
  /* A best seller was tapped: the shop page opens at that garment. */
  if(window.HILO_AFTER)try{window.HILO_AFTER(now)}catch(e){}
  if(state.toPriv&&now==="learn"){state.toPriv=0;var pv=$("#privacy",main);if(pv&&pv.scrollIntoView)pv.scrollIntoView({block:"start"})}
  if(now==="store"&&state.at>=0){var w=$("#w"+state.at,main);state.at=-1;if(w&&w.scrollIntoView)w.scrollIntoView({block:"center"})}
}
window.HILO_NOW=function(){return now};
function go(v,root){stopCamera();if($("#closeup"))closeup(true);if(v!=="scan"&&state.reading){job++;state.reading=false}if(v!==now){remember();state.depth=root?0:state.depth+1;now=v;try{history.pushState(shot(),"")}catch(e){}}swap(function(){draw(true)})}
/* A calm change between screens: the old screen fades and the new one rises a little.
   Only where the browser can do this, and never when the person asked for less motion. */
/* True when the phone or computer asks for less motion ("reduce motion"). Asked fresh each time, so a change counts at once. */
function calm(){return!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}
/* hilo-46: when a garment with a photo was tapped, that photo grows from its tile into the big photo of the next screen.
   Both get the same name for the change only, so the browser moves one picture. Without the feature, or with "reduce motion", nothing moves. */
var fly=null;
function flyTo(){var l=main.querySelectorAll(".gstage img,.pic .frame img,.hpic img"),h=window.innerHeight;for(var i=0;i<l.length;i++){var r=l[i].getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<h)return l[i]}return null}
function swap(f){var still=calm(),src=fly&&document.contains(fly)?fly:null,dst=null;fly=null;
  if(document.startViewTransition&&!still){if(src)src.style.viewTransitionName="hilo-fly";
    var v=document.startViewTransition(function(){f();if(src){dst=flyTo();if(dst)dst.style.viewTransitionName="hilo-fly"}});
    if(v){[v.ready,v.finished,v.updateCallbackDone].forEach(function(p){if(p&&p.catch)p.catch(function(){})});if(v.finished&&v.finished.then)v.finished.then(clean,clean)}}
  else f();
  function clean(){if(dst)dst.style.viewTransitionName="";if(src)src.style.viewTransitionName=""}}
/* hilo-46: one line under the bottom menu slides to the screen you are on. */
function tabLine(){var t=$(".tabs"),c=t&&t.querySelector("[aria-current]");if(!t)return;if(!c){t.style.setProperty("--tw","0px");return}
  t.style.setProperty("--tx",Math.round(c.offsetLeft+c.offsetWidth*.2)+"px");t.style.setProperty("--tw",Math.round(c.offsetWidth*.6)+"px");
  if(!t.classList.contains("slide"))requestAnimationFrame(function(){t.classList.add("slide")})}
window.addEventListener("resize",function(){tabLine()});
/* Each screen is one step in the browser, so its own Back button and a reload work too. */
function shot(){return{hilo:1,v:now,depth:state.depth,item:state.item,shape:state.shape,shop:state.shop,store:state.store,brand:state.brand,cmp:state.cmp,cmpSrc:state.cmpSrc||null,draft:state.draft,y:window.scrollY}}
function remember(){try{history.replaceState(shot(),"")}catch(e){}}
function has(v){return typeof v==="string"&&Object.prototype.hasOwnProperty.call(V,v)}
function restore(s){
  if(!s||!s.hilo||!has(s.v))return false;
  now=s.v;state.depth=s.depth||0;state.shape=s.shape;state.shop=s.shop||0;state.store=s.store||0;state.brand=s.brand||0;state.cmp=s.cmp.map(local);state.cmpSrc=s.cmpSrc||null;state.draft=s.draft||"";
  state.item=s.item;var g=state.saved.filter(function(x){return x.id===s.item.id})[0];if(g)state.item=g;else state.item.id="";
  state.result=state.item.text?read(state.item.text):null;if(now==="result"&&!(state.result&&state.result.ok))now="home";
  return true;
}
if("scrollRestoration"in history)history.scrollRestoration="manual";
window.addEventListener("popstate",function(e){
  stopCamera();job++;state.reading=false;var h=location.hash.slice(1);
  if(!restore(e.state)){now=has(h)&&(h!=="result"||state.result)?h:"home";state.depth=0}
  var y=e.state&&e.state.y||0;draw(true);window.scrollTo(0,y);remember();
});
window.addEventListener("pagehide",remember);
var tt;function toast(s){$("#toast").textContent=s;clearTimeout(tt);tt=setTimeout(function(){$("#toast").textContent=""},2200)}

document.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;var d=b.dataset;
  /* hilo-46: the photo of a tapped garment grows into the next screen (see swap). */
  fly=(d.good||d.id||d.src)&&!calm()?b.querySelector("img"):null;
  if(b.id==="back")return history.back();
  if(d.lang){setLang(d.lang);try{localStorage.setItem("hilo-lang",LANG)}catch(x){}state.cmp=state.cmp.map(local);state.draft=state.draft&&local(state.draft);draw();return fit()}
  if(d.act==="fresh"||d.go==="scan"||(d.go==="type"&&now!=="scan")){state.photo=null;state.draft="";state.check=null}
  if(d.act==="again"){state.photo=null;state.draft="";state.check=null;return go("scan")}
  if(d.act==="stop"){job++;state.reading=false;state.check=null;return go("type")}
  if(d.act==="wipe"||d.act==="wipe-no"){var y0=window.scrollY;state.wipeAsk=d.act==="wipe"?1:0;draw();window.scrollTo(0,y0);var wf=$(d.act==="wipe"?'[data-act="wipe-no"]':'[data-act="wipe"]',main);if(wf)wf.focus({preventScroll:true});return}
  if(d.act==="wipe-yes"){b.disabled=true;wipeAll();return}
  if(d.act==="cok"){noteSeen();draw();var h1=$("h1",main);if(h1)h1.focus({preventScroll:true});return}
  if(d.act==="cpriv"){noteSeen();state.toPriv=1;return go("learn",true)}
  if(d.act==="camera")return camera();
  if(d.act==="snap")return snap();
  if(d.act==="picture")return picture();
  if(d.act==="closeup")return closeup();
  if(d.act==="closeup-x")return closeup(true);
  if(d.act==="sheep-again"){gWrite({off:false,seen:{},note:gRead().note});if(window.HILO_GUIDE)window.HILO_GUIDE.stop();return go("home",true)}
  if(d.act==="sheep-toggle"){var go2=gRead();go2.off=!go2.off;gWrite(go2);if(go2.off&&window.HILO_GUIDE)window.HILO_GUIDE.stop();draw();var tg=$('[data-act="sheep-toggle"]',main);if(tg)tg.focus({preventScroll:true});return}
  if(d.like)return like(d.like);
  if(d.past){var ph=PAST.filter(function(x){return x.id===d.past})[0];if(!ph)return;if(ph.q){if(ph.k==="fabrics"){state.fq=ph.q;state.fopen=""}else state.q=ph.q;return go(ph.k)}return open({text:ph.text,shape:ph.shape})}
  if(d.unpast){PAST=PAST.filter(function(x){return x.id!==d.unpast});pastKeep();draw();var nx=$("[data-past]",main)||$("h1",main);if(nx)nx.focus({preventScroll:true});return toast(T("Deleted from your history"))}
  if(d.act==="clearpast"){if(confirm(T(PAST.length===1?"Delete this one item from your history?":"Delete all {0} items from your history?",PAST.length))){PAST=[];pastKeep();draw(true)}return}
  if(d.act==="wipe"){if(confirm(T("Delete all {0} garments from this device?",state.saved.length))){state.saved=[];store();draw(true)}return}
  if(d.wash){state.item.wash=state.item.wash===d.wash?"":d.wash;keep();document.querySelectorAll("[data-wash]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.wash===state.item.wash)});$("#washsay").textContent=washSay(state.result,state.item.wash);remember()}
  if("group"in d){state.group=d.group;draw();$('[data-group="'+d.group+'"]').focus({preventScroll:true})}
  if(d.id)return open(state.saved.filter(function(g){return g.id===d.id})[0]);
  if(d.fabric){var ff=fabricById(d.fabric);state.fq=ff?fact(ff,"name"):"";state.fopen=d.fabric;state.oopen=d.know?d.fabric:"";return go("fabrics")}
  if(d.go)return go(d.go,!!b.closest(".tabs")||b.className==="wordmark");
  if(d.act==="next"){if(Date.now()-swiped<600)return;slideFrom=calm()?"":"r";state.home++;draw();var nb=$(".next");if(nb)nb.focus({preventScroll:true})}
  if(d.fill){$("#words").value=d.fill;$("#problem").innerHTML=""}
  if(d.shape){state.shape=state.item.shape=d.shape;keep();draw();$('[data-shape="'+d.shape+'"]').focus({preventScroll:true})}
  if(d.spot){document.querySelectorAll(".spot").forEach(function(x){x.setAttribute("aria-pressed",x===b)});var r=state.result;$("#spot").textContent=d.spot==="fibre"?(r.part?T("{0}: mostly {1}.",part(r.part),fibre(r.list[0]).toLowerCase()):T("Mostly {0}.",fibre(r.list[0]).toLowerCase()))+" "+line(r):d.spot==="care"?T("The washing symbols inside your garment always come first."):T("Dyes and finishes are usually not on the label.")}
  if(d.act==="save"){if(e.detail>1)return;
    var i=state.saved.findIndex(function(g){return g.id===state.item.id}),ok;
    if(i<0){state.item.id=Date.now().toString(36);state.saved.unshift(state.item)}
    else{state.saved.splice(i,1);state.item.id=""}
    ok=store();draw();$('[data-act="save"]').focus({preventScroll:true});
    toast(T(!ok?"Saved until you close Cotla. This browser does not let us keep it.":i<0?"Saved to your wardrobe":"Removed from your wardrobe"));
  }
  if(d.act==="tocompare"){var t=full(state.result);state.cmpSrc=state.item.src||null;state.cmp=[t,state.cmp[1]===t?local("100% linen"):state.cmp[1]];go("compare")}
  if(d.shop){state.shop=+d.shop;go("shop")}
  if(d.act==="clearchips"){state.ct="";state.cf="";draw();var fc=$(".fchip",main);if(fc)fc.focus({preventScroll:true});return}
  if(d.ct!==undefined||d.cf!==undefined){var ck=d.ct!==undefined?"ct":"cf",cv=d[ck];state[ck]=state[ck]===cv?"":cv;draw();var fb=$('[data-'+ck+'="'+cv+'"]');if(fb)fb.focus({preventScroll:true});return}
  if(d.brand){state.brand=+d.brand;go("brand")}
  if(d.store){state.store=+d.store;state.at=d.at?+d.at:-1;go("store")}
  if(d.jump){var j=$("#"+d.jump+"-a",main)||$("#"+d.jump+"-b",main);if(j)j.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})}
  if(d.good)open({text:d.good,shape:d.gshape,src:srcFrom(d.src),pic:d.gpic})
});
document.addEventListener("submit",function(e){
  e.preventDefault();
  if(e.target.id==="cmp"){state.cmp=[$("#ca").value,$("#cb").value];return draw()}
  if(e.target.id==="typed"){state.draft=$("#words").value;var r=read(state.draft),c=state.check,sc=!!(c&&c.found);if(r.ok){if(sc&&!c.counted){c.counted=true;countScan()}addPast({k:sc?"scan":"typed",text:r.text,shape:state.shape,parts:snapshot(r),unsure:sc&&!!(c.guess||!c.sure),could:coulds(r)});return open({text:r.text,shape:state.shape,scan:sc})}
    $("#problem").innerHTML='<p class="note">'+esc(OPEN.test(state.draft)?T("Look at your label and type the number in place of each ?. Cotla does not guess it."):problem(r))+'</p>'+(!OPEN.test(state.draft)&&r.bad&&r.bad.list.length&&!r.bad.loose&&r.bad.total!==100?couldTotal(r.bad.total):"");$("#words").focus()}
});
document.addEventListener("input",function(e){if(e.target.id==="words")state.draft=e.target.value;if(e.target.id==="ca")state.cmp[0]=e.target.value;if(e.target.id==="cb")state.cmp[1]=e.target.value;if(e.target.id==="name"){state.item.name=e.target.value.trim();keep()}if(e.target.id==="fq"){state.fq=e.target.value;state.fopen="";$("#flist").innerHTML=fabricList()}if(e.target.id==="q"){state.q=e.target.value;var h=document.createElement("div");h.innerHTML=V.shops();$("#tiles").innerHTML=$("#tiles",h).innerHTML}});
document.addEventListener("change",function(e){if(e.target.id==="fq"||e.target.id==="q"){var q=e.target.value.trim();if(q.length>1)addPast({k:e.target.id==="fq"?"fabrics":"shops",q:q.slice(0,60)})}if(e.target.id==="photo"&&e.target.files[0]){stopCamera();take(URL.createObjectURL(e.target.files[0]))}});
/* The bottom bar grows with the text size. Nothing that has the focus may hide behind it. */
var bar=$(".tabs");
function fit(){document.documentElement.style.setProperty("--bar",bar.offsetHeight+"px")}
fit();window.addEventListener("resize",fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(bar);
document.addEventListener("focusin",function(e){
  if(!main.contains(e.target)||e.target===main||/^H/.test(e.target.tagName))return;
  var r=e.target.getBoundingClientRect(),over=r.bottom+14-(innerHeight-bar.offsetHeight);if(over>0&&r.height<innerHeight/2)window.scrollBy(0,over);
});
/* the garment turns a little towards your finger */
/* The big garment turns a little with the finger or mouse. Not with "reduce motion": then it stands still. */
document.addEventListener("pointermove",function(e){var s=e.target.closest&&e.target.closest("[data-tilt]");if(calm())s=null;document.querySelectorAll("[data-tilt] .garment").forEach(function(g){if(!s||!s.contains(g))g.style.transform=""});if(!s)return;var r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$(".garment",s).style.transform="rotateY("+x*22+"deg) rotateX("+-y*14+"deg)"});
/* all-screens.html opens each screen by its name, such as index.html#compare */
var start=location.hash.slice(1);
/* hilo-33 (founder, via Manager): a full page load or reload always starts fresh at Home, after the sheep intro.
   The last screen, the typed label and the Compare texts are not brought back. Saved choices stay:
   likes, history, saved garments, language, the free-scan count and "Hide the sheep" (all in localStorage).
   Back and forward inside the app still work (popstate below). A reload keeps the #name in the address,
   so after a reload we drop it too; a fresh link such as index.html#compare (all-screens.html) still opens that screen.
   A brand-new page load never has a saved history.state in a real browser; only the test pages give one.
   Older Safari has no navigation entry, so performance.navigation (1 = reload, 2 = back/forward) is the fallback. */
var nav="";try{var ne=performance.getEntriesByType("navigation")[0];nav=ne&&ne.type||({1:"reload",2:"back_forward"})[performance.navigation.type]||""}catch(e){}
var fresh=nav==="reload"||nav==="back_forward",old=fresh?null:history.state;
if(fresh)start="";
try{history.replaceState(null,"",location.pathname+location.search+(start?"#"+start:""))}catch(e){}
var kept="en";try{kept=localStorage.getItem("hilo-lang")||"en"}catch(e){}
var ql=/[?&]lang=(es|fr)\b/.exec(location.search);if(ql)kept=ql[1];
setLang(kept);state.cmp=state.cmp.map(local);
/* hilo-46 (Manager): Scan is the obvious first action. The very first time Cotla opens on a device it starts on the Scan screen
   (the camera opens only when you tap). Every later open starts at Home, as before. Remembered in the sheep guide's own note
   on this device (no new stored item). */
var firstOpen=false;try{firstOpen=localStorage.getItem("hilo-guide")===null}catch(e){}
if(firstOpen){var g0=gRead();g0.seen.scan=1;gWrite(g0)}
if(restore(old)){}
else if(has(start)){now=start;state.item={id:"",text:"55% cotton, 30% wool, 15% polyamide",shape:"sweater",name:"",wash:""};state.result=read(state.item.text);state.shop=1;if(start==="saved"&&!state.saved.length)state.saved=DEMO.slice(0,4).map(function(d,i){return{id:"demo"+i,text:d[1],shape:d[0],name:"",wash:["30","40","30","hand"][i]}})}
else if(firstOpen&&!start)now="scan";
draw();
if("serviceWorker"in navigator&&/^https?:$/.test(location.protocol))(function(){
  var waits=[1500,6000,20000],sw=navigator.serviceWorker,had=!!sw.controller;
  /* hilo-77 (Tester LOW 3): Home has just been drawn (draw() above), so the offline copy is started now and asked
     to keep the photos as soon as it is ready (was: after the page load event plus 4 s). */
  function warm(){sw.ready.then(function(r){if(r.active)r.active.postMessage("warm")}).catch(function(){})}
  function keepCopy(){sw.register("sw.js").then(warm).catch(function(e){if(waits.length)setTimeout(keepCopy,waits.shift());else console.warn("Cotla will not open offline here.",e)})}
  /* hilo-77 (Tester LOW 1): when a new version takes over this page (not the first install), reload once so the
     person sees it after one reload. Guards, so it can never loop and never interrupts someone using the app:
     at most once per page, only in its first 15 s or while it is hidden, and after that reload the new version
     already controls the page from the start, so no second change comes. Nothing is stored for this. */
  var swapped=false;
  sw.addEventListener("controllerchange",function(){if(!had){had=true;return}if(swapped)return;if(performance.now()<15000||document.hidden){swapped=true;location.reload()}});
  keepCopy();
})();
})();

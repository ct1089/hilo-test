/* Reads the words of a clothing label. No screen code here, so it is easy to test.
   HILO_LABEL.read(text)  : for words a person typed or checked. Never guesses.
   HILO_LABEL.clean(text) : for words from a photo. Makes a proposal that the person must check. */
(function(root){
"use strict";
var C=root.VEZELWIJS_CONTENT,NAMES=Object.create(null),BY=Object.create(null),EXACT=Object.create(null);
/* The same fibre names in other languages that often share a label. */
var MORE={"organic-cotton":"bio-baumwolle|biobaumwolle|bio baumwolle|baumwolle (bio)|cotton (organic)|katoen (biologisch)|algodón (orgánico)",yak:"yakwol|yakwolle|yak-wol",metal:"metallisiertes garn|metallic yarn|metal yarn|metallised yarn|metallized yarn|fio metálico|fio metalizado|hilo metalizado|fil métallisé|filato metallizzato|metaalgaren|metaaldraad|metallic garen|metaalvezel|metallgarn",polyethylene:"polyethyleen|polyetheen",merino:"merinoschurwolle|merino-schurwolle|merinowolle|merinovilla|merino villa|merino wol",cotton:"coton peigné|coton peigne|cotone pettinato|algodón peinado|algodão penteado|gekämmte baumwolle|combed cotton|coton|baumwolle|cotone|algodão|algodao|bomuld|bomull|bawełna|puuvilla|pamut|bavlna","recycled-cotton":"cotton recycled|algodón reciclada","recycled-wool":"wool recycled|lana reciclado|recycled virgin wool","natural-rubber":"rubber natural|latex natural","banana":"banane|banaan|platanera",alpaca:"lana de alpaca bebé|alpakka|alpacka|alpagas",linen:"lin|leinen|lino|linho|flax|hør|len|pellava",wool:"wełna jagnięca|wełna owcza|lambswool|lamb's wool|lambs wool|sheep's wool|sheeps wool|sheep wool|schapenwol|laine|wolle|schurwolle|lana|lã|uld|ull|wełna|villa|laine vierge|lana vergine|lana de esquilado",silk:"soie|seide|seta|silke|jedwab|silkki",
viscose:"viskose|viscosa|wiskoza|viskoosi",polyester:"poliestere|poliester|poliéster|polyesteri",polyamide:"poliamida-nylon|poliamida nylon|polyamide-nylon|polyamid-nylon|nylon-poliamida|poliammide-nylon|polyamid|poliammide|poliamide|poliamida|poliamid|polyamidi|nylon",elastane:"elasthan|élasthanne|elasthanne|elastano|elastan|elastam|elastaani|spandex|licra",acrylic:"polyacrylique|poliacrilico|poliacrílico|poliakryl|acrílico reciclado|acrilico reciclado|acrylique|polyacryl|acrilico|acrílico|akryl|akryyli",
cashmere:"caxemira|kaszmir|caxemir|cachemira reciclada|cachemire|kaschmir|kasjmir|kaszmir",hemp:"chanvre|hanf|canapa|cânhamo",polyurethane:"poliuretan|poliuretano|polyuréthane|polyurethan",rubber:"borracha",polypropylene:"polypropylène|polypropylen|polipropileno|polipropilene"};
/* JavaScript sees letters such as "å" as the end of a word, so each name ends at "no letter". */
var PARTS=[["Lining",/^(lining|binnenmateriaal|binnenstof|voering|forro|doublure|futter|fodera|foder|fôr|fór|vuori|pierwsza podszewka|druga podszewka|podszewka)(?![a-zà-ÿł])/],["Outer fabric",/^(outer fabric|buitenmateriaal|outer|outside|shell|main fabric|main|buitenstof|bovenstof|buitenkant|stof|exterior|tela principal|tejido principal|tela exterior|tejido exterior|parte exterior|capa exterior|cara exterior|tissu extérieur|tessuto esterno|tessuto principale|tecido principal|materiał pierwszy|materiał główny|materiał zasadniczy|wierzch|obermaterial|hauptmaterial|extérieur|tissu principal|oberstoff|esterno|yttertyg|ytterstoff|yderstof|päällinen|päämateriaali|päällikangas)(?![a-zà-ÿł])/],["Filling",/^(filling|padding|fill|vulling|relleno|garnissage|füllung|imbottitura|fyllning|vaddering|stoppning|fyld|fyll|toppaus|täyte|wattierung|pierwsza wyściółka|wyściółka|wypełnienie)(?![a-zà-ÿł])/],["Rib",/^(rib|ribbing|canalé|canale)(?![a-zà-ÿł])/],["Trim",/^(trim|ribete|cuffs?|collar|boord|kraag|manchet|puños?|kragen|manschetten?|bündchen|polsini|colletto|col)\b/],["Waistband",/^(waist ?band|elastic waist|elasticated waist|waist|cinturilla|cintura elástica|cintura|tailleband|taille|ceinture|bund|cintura elastica)\b/],["Other part",/^(other part|otra parte)\b/],["Sleeves",/^(sleeves?|mouwen|mouw|mangas?|manica|maniche|manches?|ärmel|rękawy?)\b/],
["Pocket",/^(pocketing|pockets?|zakvoering|zakken|zak|bolsillos?|poches?|taschenbeutel|taschenfutter|taschen?|tasche|tasca|tasche)\b/],["Body",/^(body|cuerpo|corps|corpo)\b/],["Hood",/^(hood|capuchon|capucha|capuche|kapuze|cappuccio|capuz|kaptur)\b/],["Front",/^(front|voorkant|delantero|devant|vorderteil)\b/],["Back",/^(back|achterkant|espalda|rückenteil|dietro|costas)\b/],["Sequins",/^(sequins?|pailletten|paillettes?|lentejuelas?|lentejuela)\b/]];
var SAY={rayon:"Rayon is a group name. It can be viscose, modal or another fibre, so Cotla shows it as not known. Does the label also say viscose or modal? Then type that word instead.",
tencel:"Tencel is a brand name. There is Tencel lyocell and Tencel modal, so Cotla shows it as not known. Does the label also say lyocell or modal? Then type that word instead.",
recycled:"The label says recycled. That is about where the material came from. It does not change the kind of fibre.",
except:"The label leaves out a part, such as the trim. It does not say here what that part is made of."};
/* Words that are no fibre, or a claim that Cotla cannot check. Cotla never guesses a fibre for them. */
SAY.claim="The label names a certificate or a claim, such as RWS. Cotla cannot check it, so it is shown as written and is not a checked certificate.";
SAY.other="Other fibres are small amounts that the label does not name. Cotla cannot say what they are.";
SAY.down="Down and feathers are a filling from birds, not a fibre in Cotla's list. Cotla shows them as not known.";
SAY.leather="Leather and fur are not textile fibres. Cotla shows them as not known.";
SAY.lace="Lace is a way of making fabric, not a fibre. Look for the fibre names of the lace.";
SAY.coating="This is a leather look-alike: a plastic coating, often polyurethane (PU), on a fabric. It is not real leather, and Cotla shows it as not known.";
SAY.pvc="PVC is a plastic (polyvinyl chloride). It is not in Cotla's list of fibres, so Cotla shows it as not known.";
SAY.crystal="Crystal is a decoration, not a textile fibre.";
SAY.trade="This looks like a brand or product name, not a fibre name. Look for the fibre name next to it.";
/* Extra words next to a fibre name that do not change the fibre: where it grew, a claim, or a brand name.
   "algodón egipcio" is cotton, and "egipcio" stays visible. "RWS" stays visible too, but it is never a checked certificate. */
var ORIGIN="egipci[oa]s?|egyptian|pima|supima|morera|mulberry",
CLAIMS="in-conversie|in-conversion|en-conversi[oó]n|in-umstellung|omschakeling|certificad[oa]s?|certified|certificaci[oó]n|certification|(?:pre|post?)-?consum(?:o|er)|rws|rcs|grs|ocs|sfa|rds|gots|regenerativ[oa]s?|regenerative",
TRADES="heattech|airism|puffertech|souffl[eé]|heat-iq|buttery-soft|thermolite|flashdry(?:-xd)?|dryvent|windwall|pertex|heatseeker|heatgear|coldgear|climacool|cloudspun|warmcell|pwrmode|polartec|primaloft|repreve|econyl|netplus|yulex|capilene|lurex|ecovero|livaeco|lenzing",
/* Words about how fine the yarn is, and "organic" words. They stay visible next to the fibre. "In conversion" means: not yet organic. */
SOFTW="ultrafine|ultra-fine|extrafine|extra-fine|extra|fine|superfine|super-fine|organic|bio|luomu|biologisch|biologische|org[aá]nic[oa]s?|in-conversie|in-conversion|en-conversi[oó]n|in-umstellung|omschakeling",
EXTRA=new RegExp("^("+ORIGIN+"|"+CLAIMS+"|"+TRADES+"|"+SOFTW+")$"),CLAIM=new RegExp("^("+CLAIMS+")$"),TRADE=new RegExp("^("+TRADES+")$"),RECYC=/^(reciclad[oa]s?|recycled|gerecycled[e]?|gerecycleerde?|recycelte[rs]?|recycelt|recycl[ée]e?s?)$/,LINK=/^(con|de|del|with|by|por|según)$/;
/* Names on a label that are no fibre at all. They stay "not known", with a short note. */
/* Leather look-alikes: "faux leather", "polipiel", "cuero sintético", "PU". They are a plastic coating, never real leather. */
var COATED=/^(faux leather|vegan leather|imitation leather|synthetic leather|artificial leather|pu leather|pleather|kunstleder|kunstleer|simili ?cuir|similicuir|polipiel|ecopiel|eco ?leather|piel sint[eé]tica|piel vegana|piel artificial|cuero sint[eé]tico|cuero vegano|cuero artificial|couro sint[eé]tico|couro vegano|ecopelle|similpelle|sztuczna sk[oó]ra|ekosk[oó]ra|pu)(?![a-zà-ÿ])/;
var NOT=[[/^(otras fibras|other fib(?:re|er)s|autres fibres|andere vezels|overige vezels|overige|diverse vezels|sonstige fasern|altre fibre|outras fibras|outros materiais|outras matérias|inne|inne włókna|pozostałe|other materials|autres matières|andere materialien|sonstige)$/,"other"],[/^(pvc|policloreto de vinila|policloruro de vinilo|cloruro de polivinilo|polyvinyl chloride|polyvinylchlorid|polychlorure de vinyle|polivinilcloruro|polichlorek winylu)$/,"pvc"],[/^(plum[oó]n|plumas?|down|feathers?|duvet|plumes?)(?![a-zà-ÿ])/,"down"],[/^(piel|pieles|cuero|leather|leer|leder|cuir|fur|pele|couro|skóra|pelle)(?![a-zà-ÿ])(?!\s+(?:sint[eé]tic|synthetic|vegan|artificial|ecol))/,"leather"],[COATED,"coating"],[/^(encaje|lace|dentelle|spitze|pizzo)$/,"lace"],[/^(cristal|cristales|crystals?|strass)$/,"crystal"]];
/* Brand names of two words count as one word. */
function bits(n){return n.replace(/\bheat iq\b/g,"heat-iq").replace(/\bbuttery soft\b/g,"buttery-soft").split(" ")}
function big(s){return s.replace(/\b(heat|buttery)-(iq|soft)\b/g,"$1 $2").replace(/\b(rws|rcs|grs|ocs|sfa|rds|gots)\b/g,function(x){return x.toUpperCase()}).replace(/\s+/g," ").trim()}
/* A fibre name with extra words, or null. "seda (morera)": the words in brackets. "nailon reciclado": recycled is kept apart, see SAY.recycled.
   Only when the words that are left are exactly a fibre name. */
function qual(n){
  var m=/^(.+?)\s*\(([^()\d%]{1,40})\)$/.exec(n),w,f,pass,keep,drop,rec,i,x,y;
  if(m&&(f=NAMES[m[1]]||same(m[1])))return RECYC.test(m[2])?{f:f,extra:"",rec:m[2]}:{f:f,extra:big(m[2]),rec:""};
  /* "(gerecycled) polyester": the brackets only hold the word apart. "luomusilkki" is "luomu silkki" (organic silk). */
  w=bits(n.replace(/[()]/g," ").replace(/^luomu(?=[a-z])/,"luomu ").replace(/\s+/g," ").trim());
  for(pass=0;pass<2;pass++){
    keep=[];drop=[];rec="";
    for(i=0;i<w.length;i++){x=w[i];y=w[i+1]||"";
      if(EXTRA.test(x))drop.push(x);
      else if(pass&&RECYC.test(x))rec=x;
      else if(i&&LINK.test(x)&&EXTRA.test(y))drop.push(x);
      else if(!(i&&pass&&LINK.test(x)&&RECYC.test(y)))keep.push(x);
    }
    f=keep.length&&keep.length<w.length?NAMES[keep.join(" ")]||same(keep.join(" ")):null;
    if(f)return{f:f,extra:big(drop.join(" ")),rec:rec};
  }
  return null;
}
/* Words before a colon that do not name a part of the garment. */
var PLAIN=/^(.{1,3}|compositions?|composición del material|composicion del material|composição do material|composition du matériau|composition du tissu|material composition|composición|composicion|composizione|composição|materials?|material exterior|materiales|fabrics?|fabric content|content|contents|fib(?:re|er)s?(?: content)?|tejidos?|telas?|label|etiqueta|samenstelling|materiaalsamenstelling|materiaal|zusammensetzung|made of|hecho de|english|español|français|deutsch|nederlands|italiano|spanish|french|german|dutch|italian|care|wash|lavado|lavar|size|talla|maat)$/;
/* "100% cotton except trim": what comes after is no fibre name. */
var LEAVES=/\s+((?:except|excluding|exclusive of|not including|excepto|excluyendo|sin incluir|salvo|sauf|behalve|uitgezonderd|ausgenommen)(?![a-zà-ÿ]).*)$/i,CARE=/[.\s]+(?:(?:machine |hand )?wash|lavar|lavado|wassen|waschen|laver|planchar|no lavar|do not|dry clean)(?![a-zà-ÿ]).*$/i;
/* "Silk touch", "linen look", "wool blend", "tacto seda": the garment only resembles the fibre, or there is more in it.
   So the name next to such a word is never read as that fibre. LIKE stands after the name, SEEMS before it. */
var LIKE=/^(touch|look|looks|looking|feel|feels|feeling|blends?|blended|mix|mixed|mixture|like|effect|aspect|handfeel|handle|alternative|substitute|replacement|imitation|rich|free|style|type|finish|optik|griff|mischung|mischgewebe|gevoel|mezcla|efecto|imitaci[oó]n)$/,
SEEMS=/^(tacto|aspecto|efecto|estilo|tipo|imitaci[oó]n|mezclas?|sensaci[oó]n|acabado|similar|s[ií]mil|imitation|imitatie|blend|mix|mixture|toucher|aspect|effet|fa[cç]on|simili|m[eé]lange|mischung|optik|misto|effetto|parecid[oa])$/,
/* On a new line these words are often about something else, such as "STYLE 1234". */
ALSO=/^(style|type|finish|free|rich|mix|aspect|optik|tipo|estilo|acabado|blend|look|looks|like|handle|mezcla)$/;
function norm(s){return String(s).toLowerCase().replace(/[®™*"“”]/g,"").replace(/\s+/g," ").trim()}
C.fabrics.forEach(function(f){BY[f.id]=f;f.labelNames.concat(f.names.en,f.names.es||[]).forEach(function(n){NAMES[norm(n)]=f;if(f.exact)EXACT[norm(n)]=1})});
Object.keys(MORE).forEach(function(id){if(BY[id])MORE[id].split("|").forEach(function(n){if(!NAMES[n])NAMES[n]=BY[id]})});

/* "acetato de etileno y vinilo" (EVA) and "tereftalato de polietileno" (PET) are plastics with a fibre name inside.
   A photo can break them over two lines. They become one short word that is no fibre, so "acetato" alone is never read. */
function plastic(s){return String(s).replace(/acetat[oe]\s+(?:de\s+)?(?:etileno|ethylene)\s*(?:(?:y|and|e|-)\s*)?(?:vinil[o0]?|vinyl)/gi,"EVA").replace(/(?:etileno|ethylene)[\s-]*(?:(?:y|and)\s+)?(?:vinil[o0]?|vinyl)[\s-]*(?:de\s+)?acetat[oe]/gi,"EVA").replace(/(?:tereftalato|terephthalate)\s+(?:de\s+)?(?:polietileno|polyethylene)/gi,"PET").replace(/(?:polyethylene|polietileno)\s+(?:terephthalate|tereftalato)/gi,"PET")}
/* Words before the number that are only a claim, such as "certificado GOTS 100% algodón". Cotla keeps them, but cannot check them. */
function claimy(s){var w=bits(norm(s).replace(/[^a-zà-ÿł\- ]+/g," ").replace(/\s+/g," ").trim());return!!w[0]&&w.some(function(x){return CLAIM.test(x)})&&w.every(function(x){return CLAIM.test(x)||LINK.test(x)||/^(organic|org[aá]nic[oa]s?|bio|biol[oó]gic[oa]s?)$/.test(x)})}function num(n){return String(Math.round(n*100)/100)}
function short(n){return n.replace(/ \(.*/,"")}
/* Is this the start of a new part, such as Lining? Gives its name and the words after it. */
function part(l){
  var s=String(l).toLowerCase().replace(/^[^a-zà-ÿ]+/,""),i,m,name="",more=true;if(/^[^a-zà-ÿ]*\d/i.test(l))return null;
  /* "FODERA MANICA" (lining of the sleeves): the role and the place are both kept, as "Lining (Sleeves)". Small words such as "da" may stand between. */
  var role="",place="",PLACE=/^(Sleeves|Body|Hood|Front|Back|Pocket)$/;
  while(more){more=false;for(i=0;i<PARTS.length;i++){var s2=name?s.replace(/^(?:(?:da|do|de|del|della|dello|des|du|of|the|der|das|dos|delle|degli)\s+)?(?:(?:la|las|los|el|le|les|il|i|gli)\s+)?/,""):s;if(m=PARTS[i][1].exec(s2)){name=PARTS[i][0];if(PLACE.test(name))place=place||name;else role=role||name;s=s2.slice(m[0].length).replace(/^[^a-zà-ÿ\d%:]+/,"");more=true;break}}}
  if(!name)return null;name=role&&place?role+" ("+place+")":role||place;
  m=/^([^:%\d]*):/.exec(s);if(m&&!known(m[1]))s=s.slice(m[0].length);
  s=s.replace(/^(van|de|del|of|aus|di|en)\s+(?=\d)/,"");/* "lining van 100% polyester" */
  return{name:name,rest:s};
}
/* "Yoke: 100% cotton": a part that Cotla does not know keeps the name that is written there. */
function other(l){
  var m=/^\s*([a-zà-ÿł][a-zà-ÿłąćęńóśźż '\/()-]*?)\s*:\s*(?:([a-zà-ÿł][a-zà-ÿłąćęńóśźż '()-]{0,30}?)\s*:\s*)?(?=\d+(?:[.,]\d+)?\s*%\s*[a-zà-ÿł]|$)/i.exec(l);if(!m||m[1].length>40||known(m[1])||m[2]&&known(m[2]))return null;
  var plain=PLAIN.test(norm(m[1]));
  /* "Composición: Forro: 100% …": the first word says nothing, so the second name is the part. */
  if(plain&&m[2]){var h=part(m[2]+":");return{name:h?h.name:title(m[2]),rest:l.slice(m[0].length)}}
  /* "Hombro: Lado Exterior": the outer side of the shoulder, a sub-part. It is never the outer fabric of the garment. */
  var name=title(m[1])+(m[2]?" ("+m[2].toLowerCase()+")":"");
  return{name:plain?"":name.replace(/\(\s+/g,"(").replace(/\s+\)/g,")").replace(/\s+/g," "),rest:l.slice(m[0].length),plain:plain};
}
function title(s){s=s.replace(/\s+/g," ").trim().toLowerCase();return s.charAt(0).toUpperCase()+s.slice(1)}
function heading(s){var h=part(s);return h?h.name:""}
/* A fibre name somewhere in these words, or null. */
function known(s){
  var w=norm(s).replace(/[^a-zà-ÿł\- ]/g," ").split(/\s+/).filter(Boolean),n,i,k;
  for(n=3;n>0;n--)for(i=0;i+n<=w.length;i++){k=w.slice(i,i+n).join(" ");if(NAMES[k])return NAMES[k]}
  return null;
}
/* "COTTON KATOEN" on one line: every word is the same fibre, so it is one fibre. */
function same(n){
  var w=n.split(" "),f=null,i=0,k;if(w.length<2)return null;
  while(i<w.length){for(k=Math.min(3,w.length-i);k>0;k--){var g=NAMES[w.slice(i,i+k).join(" ")];if(g)break}
    if(!k||f&&family(f)!==family(g))return null;if(!f||family(g)===g.id)f=g;i+=k}
  return f;
}
var FAMILY={merino:"wool","recycled-wool":"wool","organic-cotton":"cotton","recycled-cotton":"cotton"};
function family(f){return FAMILY[f.id]||f.id}

/* "Leather 100%" with "Cotton" on the next line: the number belongs to leather. Then the line is turned into "100% Leather".
   "100% silk" with "touch" on the next line is one name. */
function turned(t){
  var l=String(t).split(/\n/);
  if(/[a-zà-ÿł]/i.test(t.slice(t.lastIndexOf("%")+1)))l=l.map(function(x,i){
    var m=/^\s*([a-zà-ÿł][^\d%:,;]*?)\s*[:\-]?\s*(\d+(?:[.,]\d+)?)\s*%\s*$/i.exec(x),n=l.slice(i+1).filter(function(y){return/\S/.test(y)})[0]||"";
    return m&&/^[^\d%]*[a-zà-ÿł]/i.test(n)&&(known(m[1])||owner(m[1]))?m[2]+"% "+m[1]:x;
  });
  return l.join("\n").replace(/([a-zà-ÿł]{3,})[ \t]*\n\s*(touch|look|feel|blend|like|effect|mix)(?=\s*(?:\n|$))/gi,function(a,w,x,at,all){
    /* The name can have more words: "lana de esquilado", "lana virgen". */
    var n=norm(all.slice(0,at).split("\n").pop()+w).replace(/[^a-zà-ÿł ]/g," ").trim().split(/\s+/);
    return known(w)||NAMES[n.slice(-2).join(" ")]||NAMES[n.slice(-3).join(" ")]?w+" "+x:a});
}
/* One part of a garment: a list of fibres and the total. */
function one(text){
  var out=[],warn=[],leaves="",runs=[],sum=100,m,t=" "+turned(text).replace(/(\d),(\d)/g,"$1.$2").replace(/\(([^()%\d\n]*)\)/g,function(a){return a.replace(/,/g," ")})+" ",rest="",at=0;
  var after=/(\d+(?:\.\d+)?)\s*%\s*([^\d%,;\n\/+]+)/g,before=/([a-zà-ÿ][^\d%,;\n\/+]*?)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*%/gi;
  var flip=!/[a-zà-ÿ]/i.test(t.slice(t.lastIndexOf("%")+1))&&/^[^\d%]*[a-zà-ÿ]/i.test(t),re=flip?before:after;
  /* "13% acryl | polyacryl", "11% lurex | metallic garen": the second name is another name for the same fibre.
     When the first is a fibre too, it stays. When it is not known, the second one is used and the first stays visible. */
  t=t.replace(/(\d\s*%\s*)([^\d%|,;\n]+?)\s*\|\s*([a-zà-ÿ][a-zà-ÿ \-]{2,30}?)\s*(?=\||\n|$)/gi,function(a,p,x,y){var g=NAMES[norm(y)],h=NAMES[norm(x)]||same(norm(x));return!g?a:!h?p+y+" ("+x.trim()+")":family(h)===family(g)?p+x:a});
  /* "Cotton - Organic", "Polyester - Recycled": the word after the dash belongs to the fibre, as in "cotton (organic)". */
  t=t.replace(/([a-zà-ÿ]{3,})\s+[-–]\s+(?:fibras?\s+|fib(?:re|er)s?\s+)?(organic|reciclada|orgánica|recycled|bio|biologisch|gerecycled|orgánico|reciclado)(?![a-zà-ÿ])/gi,"$1 ($2)");
  /* Dashes, dots, bars and "&" only separate fabrics. They are never part of a name. */
  t=flip?t.replace(/%\s*[-–—&|•·∙●]+/g,"%,").replace(/\s*[-–—]\s*(?=\d)/g," "):t.replace(/%\s*[-–—:]+\s*(?=[a-zà-ÿ])/gi,"% ");
  t=t.replace(/\s*[–—&|•·∙●]\s*|\s+-\s*|\s*-\s+|-(?=\d)/g,", ");
  while((m=re.exec(t))){
    var p=+(flip?m[2]:m[1]),raw=(flip?m[1]:m[2]).trim(),n=norm(raw).replace(/^(of|and|y|en|et|und)\s+/,"").replace(/\s+(and|y|e|en|et|und)$/,"").replace(/[.:\s]+$/,"");
    /* "elastaan. Dit artikel kan …": a new sentence after a whole fibre name is no part of the name. */
    var cut=/^([^.]+)\.\s+\S/.exec(n);if(cut&&(NAMES[cut[1]]||same(cut[1])))n=cut[1];
    n=n.replace(/^(samenstelling|materiaalsamenstelling|zusammensetzung|composition|composición|composicion|materiaal|material|materials|fabric)\s*:?\s+(?=[a-zà-ÿ])/,"");if(!n||!(p>0))continue;
    n=n.replace(LEAVES,function(a,b){leaves=leaves||b;return""}).replace(CARE,"");if(leaves)raw=raw.replace(LEAVES,"");
    var pre=flip?"":t.slice(at,m.index).split("\n").pop(),pc=claimy(pre)?big(norm(pre).replace(/[^a-zà-ÿł\- ]+/g," ")):"";
    rest+=(pc?"":t.slice(at,m.index))+"\n";at=re.lastIndex;
    var f=NAMES[n]||same(n),q=f?null:qual(n),extra=q?q.extra:"",name;if(q)f=q.f;name=f?short(f.names.en):raw;
    if(f&&pc)extra=(pc+" "+extra).trim();
    if(!f)NOT.forEach(function(x){if(x[0].test(n))warn.push(SAY[x[1]])});
    if(!f&&bits(n).every(function(w){return TRADE.test(w)}))warn.push(SAY.trade);
    if(bits(extra.toLowerCase()).some(function(w){return CLAIM.test(w)}))warn.push(SAY.claim);
    if(/^ray[oó]n$/.test(n))warn.push(SAY.rayon);
    if(/^tencel/.test(n)&&!f)warn.push(SAY.tencel);
    /* "Polyester (recycled)" is a known name too, but the word recycled is never dropped: it goes in the name or stays visible. */
    var rw=q&&q.rec||(f?bits(n.replace(/[()]/g," ").replace(/\s+/g," ").trim()).filter(function(w){return RECYC.test(w)})[0]||"":"");
    if(f&&rw){warn.push(SAY.recycled);var rg=NAMES["recycled "+name.toLowerCase()];if(rg&&rg!==f&&family(rg)===family(f)){f=rg;name=short(rg.names.en)}else if(rg===f)name="Recycled "+name.toLowerCase();else if(!q&&!/recycl/i.test(name))extra=(rw+" "+extra).trim()}
    if(q&&q.rec&&!/^Recycled /.test(name))extra=(q.rec+" "+extra).trim();
    if(sum>=99.99){runs.push([]);sum=0}sum+=p;runs[runs.length-1].push(p+"|"+(f?f.id+name+extra:n));
    var had=out.filter(function(x){return f?x.f===f&&x.name===name&&x.extra===extra:norm(x.name)===n})[0];
    if(had)had.p+=p;else out.push({p:p,f:f,name:name,extra:extra,type:f?f.type:"unknown"});
  }
  rest+=t.slice(at);
  /* The same label in several languages (100% cotton, 100% coton) counts once. */
  if(runs.length>1&&sum>=99.99&&runs.every(function(r){return r.slice().sort().join()===runs[0].slice().sort().join()}))out.forEach(function(x){x.p/=runs.length});
  out.sort(function(a,b){return b.p-a.p});
  var lo=LEAVES.exec(" "+rest.split("\n").join(" ").replace(/[,;.\s]+$/,""));if(!leaves&&lo&&lo[1].length<60)leaves=norm(lo[1]);if(leaves&&!/%/.test(leaves))warn.push(SAY.except);else leaves="";
  var total=Math.round(out.reduce(function(a,x){return a+x.p},0)*100)/100;
  /* A fibre that is named without a percentage is never dropped silently: the person gets a question. */
  var loose=null;plastic(rest).split(/[,;\n\/+%\d]/).forEach(function(s){if(/\b(wash|cycle|iron|programme|program|setting|lavar)\b/i.test(s)||LEAVES.test(" "+s))return;var f=known(s);if(f&&!out.some(function(x){return x.f&&family(x.f)===family(f)}))loose=loose||short(f.names.en)});
  return{list:out,total:total,loose:loose,ok:out.length>0&&!loose&&total>=99&&total<=101,warn:warn,text:out.map(function(x){return num(x.p)+"% "+x.name.toLowerCase()+(x.extra?" ("+x.extra+")":"")}).join(", ")+(leaves?", "+leaves:""),leaves:leaves,lead:lead(text)};
}
/* Words before the first percentage, such as "Yoke 100% cotton". */
function lead(t){var m=/^\s*([a-zà-ÿł][a-zà-ÿł '\/-]{1,28}?)\s+\d+(?:[.,]\d+)?\s*%\s*([^\d%,;\n\/+]+)/i.exec(t);return m&&!known(m[1])&&known(m[2])&&!PLAIN.test(norm(m[1]))&&!claimy(m[1])&&!/^(made|hecho|size|talla)\b/i.test(m[1])?title(m[1]):""}
/* "Waistband: not stated by the shop": the shop says nothing about that part. It is kept as words and never gets a percentage. */
var SILENT=/^\s*([a-zà-ÿł][a-zà-ÿł '\/-]{1,29}?)\s*:\s*(?:not stated by the shop|la tienda no lo indica)[.\s]*$/i;
var SMALL=[["Cuffs",/^(cuffs?|puños?)$/],["Sewing thread",/^(sewing thread|threads?|hilo de coser|hilos?)$/],["Buttons",/^(buttons?|botones|botón)$/],["Zip",/^(zip|zipper|cremallera)$/]];
function silent(l,out){
  var m=SILENT.exec(l),n,k;if(!m)return false;n=norm(m[1]);k=SMALL.filter(function(x){return x[1].test(n)})[0];
  n=k?k[0]:heading(n+":")||title(n);if(out.indexOf(n)<0)out.push(n);return true;
}
/* "ESTERNO 100%COTONE FODERA 100%POLIESTERE": no colon, but when the numbers reach 100% and more numbers follow,
   the words after the fibre name start a new part. The line is cut there. */
function cut(l){
  if(!/[a-zà-ÿ]/i.test(l.slice(l.lastIndexOf("%")+1)))return l;
  var re=/(\d+(?:[.,]\d+)?)\s*%\s*([^\d%\n]*)/g,m,sum=0,at=[],x,i;
  while((m=re.exec(l))){sum+=+m[1].replace(",",".");if(Math.abs(sum-100)<0.5&&/\d\s*%/.test(l.slice(re.lastIndex))){x=split(m[2]);if(x>0){at.push(re.lastIndex-m[2].length+x);sum=0}}}
  for(i=at.length-1;i>=0;i--)l=l.slice(0,at[i])+"\n\u0001"+l.slice(at[i]);/* \u0001: "a new part starts here" */
  return l;
}
/* Where a new part name starts in "COTONE FODERA ", or -1. First a known part name, then any words after a whole fibre name. */
function split(n){
  var w=[],re=/\S+/g,m,i;while((m=re.exec(n)))w.push({s:m.index,t:norm(m[0]).replace(/[^a-zà-ÿł\-]/g,"")});
  /* A cut never falls inside a longer name: "Pluma/ Hombro: Lado Exterior:" is cut before Hombro, not before Exterior.
     So the words before the cut have no "/", ":" or "(" in them. */
  function inside(i){return/[:(\/]/.test(n.slice(0,w[i].s).replace(/\([^()]*\)/g,"").replace(/[\s\/(:,]+$/,""))}
  for(i=1;i<w.length;i++)if(!inside(i)&&part(n.slice(w[i].s))&&!known(n.slice(w[i].s)))return w[i].s;
  /* The longest whole fibre name wins: "Pele bovina SOLA" is cut before SOLA. */
  for(i=w.length-1;i>0;i--){var a=n.slice(0,w[i].s),r=n.slice(w[i].s),t=w[i].t,x=norm(a.replace(/\([^()]*\)/g," ")).replace(/[^a-zà-ÿł\- ]/g," ").replace(/\s+/g," ").trim();
    if(!inside(i)&&(NAMES[x]||same(x)||NOT.some(function(y){return y[0].test(x)}))&&!known(r)&&/^[a-zà-ÿ]/i.test(r)&&t.length>2&&!SOFT.test(t)&&!CLAIM.test(t)&&!TRADE.test(t)&&!/^(organic|org[aá]nic[oa]s?|bio\w*|recycl\w*|reciclad\w*|gerecycl\w*|touch|look|blend|feel|mix|effect)$/.test(t))return w[i].s}
  return-1;
}
/* The written words before the first number, such as "SOLA" in "SOLA 80% Borracha", as a part name. */
function words(l){var m=/^\s*([a-zà-ÿł][^\d%:]{0,38}?)\s*\d/i.exec(l);return m&&!known(m[1])&&!PLAIN.test(norm(m[1]))?title(m[1]):""}
/* The whole label. Lining and other parts each have their own 100%. */
var INLINE=/([,;.|•·&]|\s[-–—])\s*(?=(?:lining|voering|forro|doublure|futter|fodera|shell|outer fabric|outer|filling|vulling|relleno|sleeves?|mouwen|pockets?|hood|trim|boord|kraag|manchetten|body|waistband|cinturilla|tailleband|exterior)\b)/gi;
function read(text){
  var parts=[],cur={name:"",t:""},missing=[];
  /* Shop pages: "&trade;" and "Ray&oacute;n" are signs written as code. "voering: volledig gevoerd" and "bh vulling: padded" say how the garment is made, not what of. */
  text=String(text).replace(/&(trade|reg|copy);/gi,"").replace(/&amp;/gi,"&").replace(/&([a-z])(acute|grave|uml|tilde|circ);/gi,function(a,l,k){return(l+{acute:"́",grave:"̀",uml:"̈",tilde:"̃",circ:"̂"}[k.toLowerCase()]).normalize("NFC")})
    .replace(/(?:^|\|)\s*(?:bh\s+)?(?:vulling|voering)\s*:\s*(?:non-padded|padded|ongevoerd|gedeeltelijk gevoerd|volledig gevoerd|gevoerd)\s*(?=\||$)/gim,"")
    /* "…;Kant;90% polyamide": a word alone between semicolons names the next part. */
    /* "Poliéster - Fibra Reciclada/ Interior:": "Fibra Reciclada" belongs to the fibre before it, not to the next part name. */
    .replace(/\s+[-–]\s+fibras?\s+(reciclad[ao]s?|org[aá]nic[ao]s?)(?![a-zà-ÿ])/gi," ($1)")
    .replace(/\[\s*(?:materiales incluidos|included materials|materials included)\s*:[^\]\n]*\]/gi,"")
    .replace(/(^|\n|\|)\s*([^|\n:\[\]]{2,40}?)\s*:\s*((?:\[[^\]\n]*\]\s*)+)/g,function(a,s,p,g){return s+g.replace(/\[\s*([^:\]]+?)\s*:\s*([^\]]*)\]\s*/g,function(b,n,t){return"\n"+p.trim()+" ("+n.trim()+"): "+t})+"\n"})
    .replace(/[\[\]]/g," ")
    .replace(/;\s*([a-zà-ÿ]{3,20})\s*;(?=\s*\d)/gi,function(a,w){return known(w)?a:"\n"+w+":\n"});
  text=text.split(/\n/).filter(function(l){return!silent(l,missing)}).join("\n")
    /* "Main material: Cotton | Shell fabric: 100% Cotton": the first words only repeat the main fibre without a number, so they are left out. */
    .replace(/(^|\n|\|)\s*(?:main material|hauptmaterial|material principal)\s*:\s*[^|%\d\n]*\|/gi,"$1")
    /* Sets: "PIERWSZY ARTYKUŁ" (first item) is left out. "DRUGI ARTYKUŁ" (second item) stays in the part name. */
    .replace(/pierwszy artyku[łl]\s*/gi,"")
    /* "composition_padding_1:" from a shop page means "padding:". */
    .replace(/composition_([a-z_]+?)(?:_\d+)?\s*:/gi,function(a,w){return w.replace(/_/g," ")+":"});
  /* "…2% elastaan Voering: 100% polyester": a part name with a colon starts a new part, also in the middle of a line.
     Not after "and" ("Exterior y forro: 100% algodón"): then both parts share the same fibres. */
  text.replace(INLINE,"\n").replace(/([.;])\s+(?=[a-zà-ÿ ]+:)/gi,"$1\n").replace(/(\S+)\s+(?=(?:voering|zakvoering|lining|forro|doublure|futter|fodera|buitenstof|bovenstof|vulling|filling|relleno|outer fabric|shell|sequins|pailletten|paillettes|lentejuelas)(?:\s*:\s*\d|\s+[a-zà-ÿ]+\s*\d+(?:[.,]\d+)?\s*%))/gi,function(a,w,at,all){var before=all.slice(all.lastIndexOf("\n",at)+1,at);return(/^(y|e|and|en|und|et|&|\+|\/|og|och|ja|i)$/i.test(w)||part(before+w))&&!/\d/.test(before+w)?a:w+"\n"}).replace(/(?:[,;|]|\s[-–—])\s*(?=([a-zà-ÿł][a-zà-ÿłąćęńóśźż0-9 '\/-]{1,39}):\s*\d+(?:[.,]\d+)?\s*%)/gi,function(a,w,at,all){
      /* "Forro Del Bolsillo – Superior: 100% Algodón": a dash with no number before it on the line is part of the name. */
      if(/[-–—]/.test(a)&&!/%/.test(all.slice(Math.max(all.lastIndexOf("\n",at),all.lastIndexOf("|",at))+1,at)))return a;
      return known(w)?a:"\n"}).split(/\n/).map(cut).join("\n").split(/\n/).forEach(function(l){
    var cutHere=l.charAt(0)==="\u0001";if(cutHere)l=l.slice(1);
    var h=part(l)||other(l)||(cutHere?{name:lead(l)||words(l)||"Other part",rest:l}:null);
    if(h&&h.plain&&!cutHere){cur.t+="\n"+h.rest;return}
    /* "…100% Poliéster/ Tejido: 100% Poliéster": the first part is full, so "Tejido" (fabric) starts another part. It is never the main one. */
    if(h&&h.plain)h={name:"Other part",rest:h.rest};
    if(h){parts.push(cur);cur={name:h.name,t:h.rest}}else cur.t+="\n"+l;
  });
  parts.push(cur);
  var seen=Object.create(null);
  parts=parts.filter(function(p){return p.name||/[a-zà-ÿ\d]/i.test(p.t)}).map(function(p){var r=one(p.t);r.part=p.name;return r}).filter(function(r){var k=r.part+"|"+r.text;if(r.ok&&seen[k])return false;seen[k]=1;return true});
  if(!parts.some(function(p){return p.list.length}))return{list:[],total:0,ok:false,warn:[],text:"",main:"",label:"",part:"",others:[],missing:missing,bad:parts[0]||null};
  var pick=function(test){return parts.findIndex(function(p){return p.list.length&&test.test(p.part)})},i=pick(/^(Outer fabric)?$/);
  if(i<0)i=pick(/^Body$/);if(i<0)i=pick(/^(Front|Back|Sleeves|Other part)$/);if(i<0)i=pick(/./);
  var bad=parts.filter(function(p){return!p.ok})[0]||null,main=parts.splice(i,1)[0];
  main.main=main.text;main.mainTotal=main.total;main.others=parts;main.bad=bad;main.ok=!bad;main.missing=missing;
  if((parts.length||missing.length)&&!main.part)main.part=main.lead||"Outer fabric";parts.forEach(function(p){if(!p.part)p.part=p.lead||"Other part"});
  /* label: the main part, and its name when that is not the whole garment */
  main.label=(main.part?main.part+": ":"")+main.main;
  main.text=[main.label].concat(parts.map(function(p){return p.part+": "+p.text}),missing.map(function(n){return n+": not stated by the shop"})).join("\n");
  main.warn=[main].concat(parts).reduce(function(a,p){return a.concat(p.warn)},[]).filter(function(w,n,a){return a.indexOf(w)===n});
  return main;
}

/* "100% CAMEL WOOL" is not plain wool. These animals are not in the list of Cotla, so their hair or wool stays "not known". */
var ANIMAL=/^(camels?|camellos?|chameau|kamel|kameel|cammello|dromedar[a-z]*|yaks?|yack|vicu[nñ]as?|vigogne|vikunja|vigogna|guanac[oa]s?|huarizo|angora|rabbits?|conejo|lapin|kaninchen|konijn|coniglio|hares?|liebre|goats?|cabra|ch[eè]vre|ziegen?|geit|geiten|capra|kashgora|cashgora|possum|opossum|qiviut|qiviuq|musk|muskox|ox|bison|bisonte|buffalo|b[uú]falo|minks?|vis[oó]n|beaver|castor|biber|otter|nutria|reindeer|deer|ciervo|horse|caballo|cow|vaca|dogs?|perro|rock|mineral|glass|steel|acero|vidrio|soy|soya|soja|vegan|vegana?|plant|cactus|milk|leche|corn|paper|pineapple|piña|bamboo|bamb[uú]|spider|sea)$/;
/* Words that may stand next to wool, silk or cotton without changing the fibre. */
var PLAINLY=/^(lambs?|lamm|sheeps?|oveja|cordero|agneau|shetland|lana|wool|wolle?|laine|cotton|katoen|coton|algod[oó]n|baumwolle|cotone|silk|seda|zijde|soie|seide|seta|extrafine|fine|percent|pct|only|solo|con|with|mit|avec|com|met|per|for|from|the|der|die|das|del|los|las)$/;
/* The word next to a plain fibre name: -1 when it names another animal or plant, 0 when Cotla does not know it, 1 when it is fine. */
function beside(w,i,n){
  var a=w[i-1]||"",b=w[i+n]||"",c=w[i+n+1]||"",o=1;
  function animal(x){return ANIMAL.test(x)||x.length>4&&["camel","vicuna","vicugna","guanaco","angora","rabbit","camello","conejo","chameau"].some(function(y){return diff(x,y)<2})}
  if(animal(a)||/^(d|de|di|of|from|von|van)$/.test(b)&&animal(c)||animal(b)&&!/^(rock|plant|glass|milk|sea|ox|musk|dog|horse)$/.test(b))return-1;
  if(a.length>2&&!SOFT.test(a)&&!PLAINLY.test(a)&&!NAMES[a]&&!["organic","recycled","virgin"].some(function(y){return diff(a,y)<3}))o=0;
  return o;
}
/* The damaged name of another animal fibre right next to wool, or null. */
function hair(w,i,n){
  var hit=null;[w[i-1],/^(de|di|of|d)$/.test(w[i+n])?w[i+n+1]:w[i+n]].forEach(function(x){if(x&&x.length>4&&x!=="llana")["alpaca","llama","mohair","merino","cashmere","banana"].forEach(function(y){if(diff(x,y)<2)hit=BY[y]})});
  return hit;
}
/* The families of all names in this text that stand next to a word such as "touch" or "look". */
function alike(t){
  var o=[],w=[];
  String(t).split(/\n/).forEach(function(l,row){(norm(l).replace(/0(?=[a-z])/g,"o").match(/[a-zà-ÿł]+|\d+/g)||[]).forEach(function(x){w.push({w:x,row:row})})});
  function is(re,x){return re.test(x)||x.length>4&&["touch","blend","tacto","aspecto","mezcla","effect","efecto"].some(function(y){return Math.abs(y.length-x.length)<2&&re.test(y)&&diff(x,y)<2})}
  function name(i){var x=w[i];if(!x)return null;if(NAMES[x.w])return x.w.length>2?NAMES[x.w]:null;return x.w.length>4?find(x.w):null}
  /* A name of two or three words that ends here, such as "lana virgen" or "lana de esquilado", gives its first word. */
  function start(i){for(var n=3;n>1;n--){var a=w.slice(Math.max(i-n+1,0),i+1);if(a.length===n&&NAMES[a.map(function(x){return x.w}).join(" ")]&&name(i-n+1))return i-n+1}return-1}
  function add(f){if(f&&o.indexOf(family(f))<0)o.push(family(f))}
  w.forEach(function(x,i){
    var b=w[i-1],n=w[i+1],k;
    /* "silk touch", "silk soft touch". A number after it means something else: "STYLE 1234". */
    if(b&&is(LIKE,x.w)&&!(n&&n.row===x.row&&/^\d/.test(n.w))){
      k=name(i-1)?i-1:w[i-2]&&w[i-2].row===b.row&&/^(soft|hand|super|suave|cool|fine)$/.test(b.w)?(name(i-2)?i-2:start(i-2)):start(i-1);
      if(k>=0&&(b.row===x.row||x.row-b.row===1&&!(ALSO.test(x.w)&&n&&n.row===x.row)))add(name(k));
    }
    /* "tacto seda", "mezcla de lana" */
    if(is(SEEMS,x.w)&&n&&n.row===x.row){k=/^(de|di|d|of|a|al|aan|von|van|en)$/.test(n.w)?i+2:i+1;if(w[k]&&w[k].row===x.row)add(name(k))}
  });
  return o;
}
/* How many letters differ between two words. Used only for photos. */
function diff(a,b){var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i]}for(j=0;j<=b.length;j++)d[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function find(seg){
  var w=norm(seg).replace(/0/g,"o").replace(/([a-z])1|1(?=[a-z])/g,"$1i").replace(/[^a-zà-ÿł\- ]/g," ").split(/\s+/).filter(Boolean),n,i,k;
  if(w.some(function(x){return/^(artificial|faux|imitation|fake)$/.test(x)}))return null;
  /* "acetato de etileno y vinilo" and "tereftalato de polietileno" are plastics with a fibre name inside. Never one of those fibres. */
  if(w.some(function(x){return/^(etileno|vinilo|termopl[aá]stico|thermoplastic|tereftalato|terephthalate|ethylene|vinyl)$/.test(x)}))return null;
  /* "ALPACO WOOL": a damaged animal name next to wool is never read as plain wool. */
  for(n=3;n>0;n--)for(i=0;i+n<=w.length;i++){k=w.slice(i,i+n).join(" ");if(NAMES[k]){
    if(!/^(wool|silk|cotton)$/.test(NAMES[k].id))return NAMES[k];
    return hair(w,i,n)||(NAMES[k].id!=="cotton"&&beside(w,i,n)<0?null:NAMES[k])}}
  var best=null,score=9;
  w.forEach(function(x){if(x.length<5)return;Object.keys(NAMES).forEach(function(nm){if(nm.length<5||nm.indexOf(" ")>-1||EXACT[nm])return;var d=diff(x,nm),max=nm.length>=8?2:1;if(d<=max&&d<score){best=NAMES[nm];score=d}})});
  return best;
}
/* "100% XYZ WOOL": Cotla does not know the word before wool, so this is never certain. */
function odd(seg){
  var w=norm(seg).replace(/0/g,"o").replace(/[^a-zà-ÿł\- ]/g," ").split(/\s+/).filter(Boolean),i=w.findIndex(function(x){return NAMES[x]});
  return i>0&&/^(wool|silk|cotton)$/.test(NAMES[w[i]].id)&&beside(w,i,1)<1;
}
/* A tag can say "COTTON CLUB" and "100% QUALITY". Then the percentage is not about the fabric.
   0: fine, 1: not sure, 2: not a fabric percentage. */
var ADVERT=/^(quality|qualité|qualite|qualität|calidad|kwaliteit|qualita|qualità|satisfaction|guaranteed?|garantie|garantía|garantia|off|sale|korting|descuento|discount|authentic|genuine|original|handmade|made|love|fun|style|recyclable|money|happy|safe)$/;
function advert(w){return ADVERT.test(w)||(w.length>5&&["quality","satisfaction","guarantee","authentic","original"].some(function(a){return diff(w,a)<2}))}
/* Words that may stand between the percentage and the fabric: "100% pure new wool". */
var SOFT=/^(pure|new|virgin|organic|recycled|combed|extra|fine|super|natural|certified|brushed|washed|mulberry|egyptian|pima|zuivere?|puur|nieuwe?|biologische?|gerecycled|pura|puro|pur|nueva|virgen|vierge|reine?|neue|of|and)$/;
/* Words before a percentage on the same line that name a material, such as "Leather". Not "Composition" or "Lining". */
function owner(s){
  var n=norm(s).replace(/[^a-zà-ÿł ]+/g," ").replace(/\s+/g," ").trim();
  return n.length>3&&!PLAIN.test(n)&&!heading(n)&&n.split(" ").some(function(w){return w.length>3&&!SOFT.test(w)&&!PLAIN.test(w)&&!/^(made|hecho|total|with|from|size)$/.test(w)});
}
function doubt(flip,before,after){
  var words=function(s){return norm(s).match(/[a-zà-ÿł]+/g)||[]},hard=function(s){return words(s).filter(function(w){return w.length>1&&!SOFT.test(w)})};
  var same=after.split(/\n/)[0],i;
  if(flip){
    var lines=before.split(/\n/),long=words(before).filter(function(w){return w.length>2}),own=hard(same).length>0&&!find(same);
    if(!find(long[long.length-1]||""))return words(after).length?2:1;
    /* "SILK" above "100% HAPPY": the percentage has its own word on its line. */
    if(own&&!find(lines[lines.length-1]))return hard(same).some(advert)?2:1;
    return own&&hard(same).some(function(w){return w!=="made"&&advert(w)})?1:0;
  }
  /* "LEATHER 100%" with "COTTON" on the next line: the percentage belongs to the word on its own line. */
  var mine=before.split(/\n/).pop(),first=words(after).length&&!words(same).length;
  if(first&&owner(mine)){var a=find(mine),b=find(after);if(!a||!b||family(a)!==family(b))return 1}
  var rows=after.split(/\n/).filter(function(l){return words(l).length});
  for(i=0;i<rows.length;i++){
    if(find(rows[i]))return hard(rows[i]).length&&advert(hard(rows[i])[0])?2:0;
    if(hard(rows[i]).length)return hard(rows[i]).some(advert)?2:1;
    if(!words(rows[i]).every(function(w){return SOFT.test(w)}))return 1;
  }
  return 0;
}
function word(x){var n=short(x.f.names.en).toLowerCase();return(x.r&&NAMES["recycled "+n]===x.f?"recycled "+n:n)+(x.q?" ("+x.q+")":"")}
/* The words "except ..." in a photo, until the end of the line. Not when a percentage follows: then the label does say what that part is. */
var GONE=/(^|[^A-Za-zÀ-ÿ])(exce[pb]t(?: for)?|excluding|exc[li]us[il]ve[ \t]+[o0][fr]|not including|excepto|excluyendo|sin incluir|salvo|sauf|behalve|uitgezonderd|ausgenommen)(?![A-Za-zÀ-ÿ])[ \t:]*(?:\n[ \t]*)?(?![^\n]*\d\s*%)([^\n%\d]+)/i;
function clean(text){
  var t=String(text).replace(/[°ºo0]\s?[\/]\s?[o0]\b/gi,"%").replace(/\b([1lIi|])([0Oo]{2})\s*(?=%)/g,"100").replace(/(\d)\s?[Oo](?=\s*%)/g,"$10").replace(/(\d),(\d)/g,"$1.$2")
    /* A woven % is often read as 2, 4, 7, X or Z: "1002 WOOL". Only when a fibre name follows. */
    .replace(/\b(100|[1-9]\d)\s?[247XZxz]\s?([A-Za-zÀ-ÿ]{4,})/g,function(a,p,w){return find(w)?p+"% "+w:a});
  t=plastic(t);
  /* "100°, COTTON" and "100 COTTON": only 100, because "40° COTTON" can be a washing temperature. Only with the exact name of a fabric after it. */
  t=t.replace(/(^|[^\d.])[1lI|][0oO]{2}[ \t]?[°º"”“'’`*,.;:_]{0,3}[ \t]*(?=([A-Za-zÀ-ÿ]{4,}))/gm,function(a,b,w){return NAMES[norm(w)]?b+"100% ":a});
  /* "EXCEPT TRIM": these words are taken out here, so they are no fibre and no part. "vote" puts them back in the proposal. */
  var gone=null;t=t.replace(GONE,function(a,b,w,s,at){
    /* "DO NOT BLEACH EXCEPT WHITES" is about washing. */
    if(/(bleach|wash|iron|dry|lavar|planchar|lej[ií]a)[^\n]*$/i.test(t.slice(0,at)))return a;
    s=norm(s.replace(/[^A-Za-zÀ-ÿ'\/ \-]+/g," ").replace(CARE,""));if(!s)return a;
    gone={text:norm(w)+" "+s.split(" ").slice(0,6).join(" "),part:heads(t.slice(0,at)).pop()||""};return b+"\n";
  });
  /* "106% COTTON" or "§00% COTTON": the number is damaged. It stays open. It is never corrected. */
  t=t.replace(/(^|\s)[a-z§$£€&]{1,2}[0oO]{0,2}\s?(?=%)/gim,"$10");
  var guess=false,other=false,tokens=[],m,re=/(\d+(?:\.\d+)?)\s*%/g,at=[],not=alike(t),words=exact(t).filter(function(x){return not.indexOf(x.id)<0});
  while((m=re.exec(t)))at.push({p:+m[1]>0&&+m[1]<=100?+m[1]:null,s:m.index,e:re.lastIndex});
  if(!at.length)return{text:"",found:0,sure:false,words:words,not:not,leaves:gone};
  var flip=!find(t.slice(at[at.length-1].e))&&!!find(t.slice(0,at[0].s));
  at.forEach(function(a,i){
    var gap=t.slice(i?at[i-1].e:0,a.s),seg=flip?gap:t.slice(a.e,i+1<at.length?at[i+1].s:t.length),h="";
    gap.split(/\n/).concat(gap.split(/\s{2,}/),gap.trim().split(/\s+/).slice(-1)).forEach(function(l){h=heading(l)||h});
    var unsure=doubt(flip,gap,t.slice(a.e,i+1<at.length?at[i+1].s:t.length)),fibre=unsure===2?null:find(seg);if(unsure)guess=true;if(unsure===2)other=true;
    if(fibre&&not.indexOf(family(fibre))>=0){fibre=null;guess=true}
    /* "100% cotton mix", then another name: the number may belong to the mix, so this is not certain. */
    var first=exact(seg)[0];if(fibre&&first&&first.id!==family(fibre)&&not.indexOf(first.id)>=0)guess=true;
    /* "100% ALGODÓN EGIPCIO": the extra words on the same line stay in the proposal. "regenerado" can mean more than one thing, so it is not certain. */
    var pre=flip?"":gap.split("\n").pop(),pc=claimy(pre)?norm(pre).replace(/[^a-zà-ÿł\- ]+/g," ").replace(/\s+/g," ").trim():"",more=[];
    if(!flip)seg.split("\n").slice(1).some(function(l){l=norm(l).replace(/[^a-zà-ÿł\- ]+/g," ").replace(/\s+/g," ").trim();if(!l)return false;if(claimy(l))more.push(l);return true});
    var line=norm(flip?seg.split("\n").pop():seg.split("\n")[0]).replace(/[^a-zà-ÿł\- ]+/g," ").replace(/\s+/g," ").trim();if(fibre&&/(^|[^a-zà-ÿ])regenerad[oa]s?([^a-zà-ÿ]|$)/.test(line))guess=true;
    tokens.push({p:a.p,f:fibre,h:h,near:!unsure,o:odd(seg),r:/recycl|reciclad/i.test(seg),q:big([pc].concat(bits(line).filter(function(x){return EXTRA.test(x)}),more).join(" "))});
  });
  /* Blocks of 100%. The same block in another language is dropped. */
  var blocks=[],b=null;
  tokens.forEach(function(x){if(!b||x.h||b.sum>=100){b={h:x.h,sum:0,l:[]};blocks.push(b)}b.sum+=x.p||0;if(x.p===null)b.open=true;b.l.push(x)});
  var seen={};blocks=blocks.filter(function(b){
    /* A damaged number says nothing when the same fabric is there with a good number. */
    if(b.open&&b.l.every(function(x){return!x.f||blocks.some(function(c){return!c.open&&c.l.some(function(y){return y.f&&family(y.f)===family(x.f)})})}))return false;var k=b.l.map(function(x){return x.p+(x.f?family(x.f):"?")}).sort().join()+(b.sum>99?"":b.h);if(seen[k]&&(!b.h||seen[k]===b.h))return false;seen[k]=b.h||"-";return b.l.some(function(x){return x.f})});
  var found=0,sure=!guess&&blocks.length>0&&tokens.every(function(x){return x.f&&!x.o});
  var lines=blocks.map(function(b,i){if(b.sum!==100||b.open)sure=false;var h=b.h||(i?"Other part":"");return(h?h+": ":"")+b.l.map(function(x){if(x.f)found++;else sure=false;return(x.p===null?"?":num(x.p))+"% "+(x.f?word(x):"?")}).join(", ")});
  if(!sure&&!blocks.some(function(b){return b.open||b.sum>=50&&b.sum<=110}))return{text:"",found:0,sure:false,other:other,words:words,not:not,leaves:gone};
  /* Two nameless parts with different fabrics: Cotla does not know which one is the outside. */
  if(blocks.length>1&&blocks.filter(function(b){return!b.h}).length>1)sure=false;
  return{words:words,not:not,leaves:gone,heads:heads(t),blocks:blocks.length,seen:tokens.filter(function(x){return x.f&&x.near}).map(function(x){return{id:family(x.f),p:x.p}}),text:lines.join("\n"),found:found,sure:sure,guess:guess&&found>0,other:other};
}
/* All exact fabric names in the words of a photo, as fibre families. Short words such as "lin" and "uld" are often noise. */
function exact(t){
  var o=[],all=norm(t).match(/[a-zà-ÿł]+/g)||[];if(/(^|[^a-z])(artificial|faux|imitation|fake)([^a-z]|$)/i.test(t))return o;
  all.forEach(function(w,i){if(w.length<4)return;var f=/^(camel|camello|metal|metallic)$/.test(w)?null:NAMES[w]&&!/^(lana|rami)$/.test(w)?NAMES[w]:w.length>6?find(w):null;if(f&&/^(wool|silk)$/.test(f.id)&&(beside(all,i,1)<0||hair(all,i,1)||[all[i-1]+" "+w,all.slice(i,i+2).join(" "),all.slice(i,i+3).join(" ")].some(function(x){return NAMES[x]&&NAMES[x]!==f})))return;if(f&&!o.some(function(x){return x.id===family(f)}))o.push({id:family(f),long:w.length>5})});return o}
/* Names of parts at the start of a line, such as LINING. */
function heads(t){var o=[];t.split(/\n/).forEach(function(l){var h=heading(l);if(h&&o.indexOf(h)<0)o.push(h)});return o}
/* Several readings of the same photo. It is only certain when two readings say the same and no reading says something else. */
function vote(l){
  var r=tally(l),L=Object.create(null),top=null,f=r.text?exact(r.text).map(function(x){return x.id}):[];
  /* One reading saw "silk touch" or "wool blend": then silk or wool is never certain. */
  if(l.some(function(c){return(c.not||[]).some(function(id){return f.indexOf(id)>=0})})){r.sure=false;r.guess=true}
  /* "except trim" stays visible. Two readings must agree on these words too. */
  l.forEach(function(c){if(c.leaves){var k=c.leaves.text;L[k]=(L[k]||0)+1;if(!top||L[k]>L[top.text])top=c.leaves}});
  if(top&&r.text){
    var rows=r.text.split("\n"),i=rows.findIndex(function(x){return top.part&&x.indexOf(top.part+":")===0});
    rows[Math.max(i,0)]+=", "+top.text;r.text=rows.join("\n");if(L[top.text]<2)r.sure=false;
  }
  return r;
}
function tally(l){
  var other=l.some(function(c){return c.other}),N=Object.create(null),W=Object.create(null),best=null;
  function lines(c){return c.text.split("\n").sort()}
  function within(a,b){var y=lines(b).map(bare);return lines(a).map(bare).every(function(x){return y.indexOf(x)>=0})}
  function bare(x){return x.replace(/^[^:%]+: /,"").replace(/organic /g,"")}
  l.forEach(function(c){(c.words||[]).forEach(function(w){var e=W[w.id]=W[w.id]||{n:0,long:false};e.n++;if(w.long)e.long=true});
    if(!c.found)return;var k=lines(c).join("|")+c.sure,e=N[k]=N[k]||{c:c,n:0};e.n++;if(c.conf>e.c.conf)e.c=c});
  var all=Object.keys(N).map(function(k){return N[k]}),full=all.filter(function(e){return e.c.sure});
  function size(e){return e.c.text.length}
  (full.length?full:all).forEach(function(e){
    if(!best)return best=e;
    /* The reading that says the same and more wins. Otherwise the one that was seen most. */
    if(full.length&&within(best.c,e.c)&&size(e)>size(best)){best=e;return}
    if(full.length&&within(e.c,best.c))return;
    if(e.n>best.n||e.n===best.n&&e.c.found>best.c.found)best=e;
  });
  /* Mostly names that Cotla does not know: that is noise, not a label. */
  if(best&&!best.c.sure&&(best.c.text.match(/% \?/g)||[]).length>best.c.found)best=null;
  if(best){
    if(!best.c.sure&&!(best.c.blocks>1&&/: /.test(best.c.text))){var j=join(l,W);if(j){if(other)j.guess=j.other=true;return j}}
    var r={text:best.c.text,found:best.c.found,guess:best.c.guess,other:other,raw:best.c.raw,turn:best.c.turn,seen:best.n,whole:best.c.sure};
    var ids=best.c.text.toLowerCase(),said=exact(ids).map(function(x){return x.id});
    r.more=Object.keys(W).filter(function(id){return said.indexOf(id)<0&&W[id].long&&W[id].n>0});
    /* A short name without any number, in one reading only: that can be noise too. */
    if(!/\d%/.test(r.text)&&said.length&&said.every(function(x){var e=W[family(BY[x])];return!e||!e.long&&e.n<2}))return{text:"",found:0,sure:false,guess:false,other:other};
    var part=best.c.heads.filter(function(h){return ids.indexOf(h.toLowerCase())<0&&h!=="Outer fabric"&&h!=="Body"&&h!=="Front"&&h!=="Back"&&h!=="Trim"});
    r.sure=best.c.sure&&best.n>1&&!other&&!r.more.length&&!part.length&&full.every(function(e){return within(e.c,best.c)});
    if(other)r.guess=true;return r;
  }
  return!other&&join(l,W)||{text:"",found:0,sure:false,guess:false,other:other};
}
/* No reading was complete. Puts together what was seen more than once. A percentage that is not clear stays open: "?% cotton". */
function join(l,W){
  var P=Object.create(null),sum=0;
  l.forEach(function(c){(c.seen||[]).forEach(function(x){var e=P[x.id]=P[x.id]||{};if(x.p)e[x.p]=(e[x.p]||0)+1;})});
  var ids=Object.keys(W).concat(Object.keys(P)).filter(function(id,i,a){return BY[id]&&a.indexOf(id)===i&&((W[id]?W[id].n:0)>1||P[id])}).slice(0,5);
  if(!ids.length)return null;
  var o=ids.map(function(id){var e=P[id]||{},t=0,b=0;Object.keys(e).forEach(function(p){t+=e[p];if(!b||e[p]>e[b])b=p});/* only when it was seen three times, and hardly ever as another number */var p=b&&e[b]>2&&e[b]>t*.75?+b:0;sum+=p;return{id:id,p:p}});
  if(sum>100)o.forEach(function(x){x.p=0});
  o.sort(function(a,b){return b.p-a.p});
  return{text:o.map(function(x){return(x.p?num(x.p):"?")+"% "+short(BY[x.id].names.en).toLowerCase()}).join(", "),found:o.length,sure:false,guess:false,open:o.some(function(x){return!x.p}),whole:sum===100&&o.every(function(x){return x.p})};
}
root.HILO_LABEL={vote:vote,read:read,clean:clean,num:num,names:function(id){return Object.keys(NAMES).filter(function(n){return NAMES[n].id===id})}};
})(typeof window==="undefined"?this:window);

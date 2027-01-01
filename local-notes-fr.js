/* Cotla: French for the shop and brand garment notes and the photo credit lines in shops-local.js and brands-local.js
   (Coder's hilo-39). Written 16 December 2026 by Fabric and content.
   No shop or brand data is copied here: notes are keyed by their English text, and credit lines are rebuilt from the
   English line by frCredit(), so the names and sites stay only in the local-only folders.
   notes: English note -> French note. frCredit(en): returns the French credit line, or null if the line has another shape
   (then show the English line). */
window.HILO_FR_LOCAL={
notes:{
"The shop's texts do not agree on the kind of cotton. It is cotton either way.":"Les textes de la boutique ne sont pas d'accord sur le type de coton. C'est du coton dans les deux cas.",
"Banana fibre: the shop does not say how it is made.":"Fibre de bananier : la boutique ne dit pas comment elle est fabriquée.",
"A fibre made from wood, not silk. The shop does not say which kind (for example lyocell or viscose).":"Une fibre faite à partir de bois, pas de soie. La boutique ne dit pas de quel type (par exemple lyocell ou viscose)."
},
frCredit:function(en){
  var MONTHS={January:"janvier",February:"février",March:"mars",April:"avril",May:"mai",June:"juin",July:"juillet",August:"août",September:"septembre",October:"octobre",November:"novembre",December:"décembre"};
  var m=/^(Logo and product photos|Product photos|Product photo): (.+), from (\S+), read on (\d{1,2}) (\w+) (\d{4})\. Cotla cropped (the photos|them|it) so that no (faces show|face shows)\.$/.exec(en||"");
  if(!m||!MONTHS[m[5]])return null;
  var what={"Logo and product photos":"Logo et photos des produits","Product photos":"Photos des produits","Product photo":"Photo du produit"}[m[1]];
  var one=m[1]==="Product photo";
  var day=m[4]==="1"?"1er":m[4];
  var logo=m[1]==="Logo and product photos";
  var seen=one?"consultée":(logo?"consultés":"consultées");
  var crop=m[7]==="the photos"?"a recadré les photos":(one?"l'a recadrée":"les a recadrées");
  return what+" : "+m[2]+", depuis "+m[3]+", "+seen+" le "+day+" "+MONTHS[m[5]]+" "+m[6]+". Cotla "+crop+" pour qu'aucun visage n'apparaisse.";
}
};

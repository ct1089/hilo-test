/* hilo-31: the "Natural fibre share". The founder asked for it; Legal wrote every word (plan/legal-check-2026-12.md, section 7).
   It is NOT a score: it only adds up the plant and animal fibres of the OUTER fabric, as the label or the shop states them.
   All English texts are here, in one place. The Spanish texts are in es.js (same English text as the key).
   The maths:
   - Only the outer fabric (the main part) counts. A lining or another part gets its own line and is never added in.
   - Plant and animal fibres count. Fibres made from wood pulp (viscose, lyocell, modal, cupro …) and synthetic fibres do not.
   - No share when the label could not be read, when the outer fabric does not add up to exactly 100%,
     when a fibre is not known, or when the label only gives an inner part (such as the lining).
   - The number is rounded DOWN, so 99.5% linen with 0.5% elastane shows 99%, never 100%. 100% only when every fibre counts. */
window.HILO_SHARE=(function(){
  var TEXT={
    name:"Natural fibre share",
    main:"{0}% of the outer fabric is natural fibre (plant or animal), according to the label.",
    mainShop:"{0}% of the outer fabric is natural fibre (plant or animal), according to the shop's product information.",
    note:"This only shows what the fibres are made of. It is not a rating of quality, comfort, health or environmental impact.",
    how:"How we work this out",
    howText:"We add up the percentages of plant fibres (such as cotton, linen, hemp) and animal fibres (such as wool, silk) in the outer fabric, as stated on the label or by the shop. Fibres made from wood pulp (such as viscose, lyocell, modal) and synthetic fibres (such as polyester, elastane) are not counted as natural. Labels may leave out small parts such as sewing thread or trims, and can round numbers. We don't test garments ourselves. Natural fibres are not automatically better for the environment or for your skin.",
    none:"We can't show the share: the label wasn't read clearly.",
    noneTyped:"We can't show a natural fibre share for this label",
    other:"{0}: {1}% natural fibre. Not counted in the share.",
    why:{read:"The label could not be read completely.",total:"The outer fabric adds up to {0}%, not 100%.",unknown:"We do not know every fibre on this label.",inner:"The label does not give the outer fabric."},
    bands:[[90,"Mostly natural fibre"],[50,"Mix of natural and other fibres"],[0,"Mostly other fibres"]],
    types:{plant:"Plant fibre",animal:"Animal fibre",regenerated:"Made from wood pulp (regenerated)",synthetic:"Synthetic (a type of plastic)"}
  };
  /* The main part must be the outer fabric: no part name, "Outer fabric", or the body or front of the garment.
     A label with only a lining, a filling, a trim or the sleeves says nothing about the outer fabric. */
  var OUTER=/^(Outer fabric|Body|Front)$/;
  function natural(x){return x.type==="plant"||x.type==="animal"}
  /* The share of one part, or a reason why there is none. */
  function part(p){
    if(!p||!p.list||!p.list.length)return{ok:false,why:"read"};
    if(p.list.some(function(x){return!x.f||x.type==="unknown"}))return{ok:false,why:"unknown"};
    var t=0,n=0;p.list.forEach(function(x){t+=x.p;if(natural(x))n+=x.p});
    if(Math.abs(t-100)>1e-6)return{ok:false,why:"total",total:t};
    var all=p.list.every(natural),v=all?100:Math.floor(n+1e-6);
    if(!all&&v>99)v=99;
    return{ok:true,p:v,list:p.list}
  }
  function band(v){for(var i=0;i<TEXT.bands.length;i++)if(v>=TEXT.bands[i][0])return TEXT.bands[i][1];return TEXT.bands[2][1]}
  /* r is the result of HILO_LABEL.read(). */
  function share(r){
    if(!r||!r.ok)return{ok:false,why:"read"};
    if(r.part&&!OUTER.test(String(r.part).trim()))return{ok:false,why:"inner"};
    var s=part(r);
    if(!s.ok)return s;
    s.band=band(s.p);
    s.others=(r.others||[]).map(function(o){var x=part(o);return{part:o.part,ok:x.ok,p:x.p}});
    return s;
  }
  return{share:share,band:band,TEXT:TEXT};
})();

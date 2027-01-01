/* Cotla: 17 more fibre names from the EU list of official fibre names, in English and Spanish. Checked 15 December 2026.
   Where the facts come from: content/brands/fibres.md (EU Regulation 1007/2011, Annex I, read in seven languages,
   and ISO 2076:2013 for man-made fibres). "Seen on" links are shop pages from content/brands/products.csv.
   Same fields as content.js. This file is loaded after new-fibres.js and adds these fibres to the same list.
   exact: true means the photo reader only accepts the name when every letter is right. A name that is one letter off
   is never read as one of these fibres. Example: "cuero" (leather) is one letter away from "cupro".
   The labelNames in other EU languages come from the same Annex I table, so a label in several languages still counts once. */
(function () {
  "use strict";

  var EU_NAMES = "https://eur-lex.europa.eu/eli/reg/2011/1007/oj/eng"; // EU rules on fibre names; Spanish: the same link ending in /spa
  var ISO = "https://law.resource.org/pub/us/cfr/ibr/inc/iso/iso.2076.2013.pdf"; // ISO 2076:2013, names of man-made fibres
  // Shop pages where the name was seen (Spain, read 15 December 2026)
  var SEEN_PU = "https://www.decathlon.es/es/p/pantalon-de-esqui-y-snowboard-calido-y-comodo-mujer-esqui-100-negro/351748/c382c344m8861302";
  var SEEN_ACETATE = "https://www.massimodutti.com/es/vestido-largo-fluido-escote-pico--studio-l09107951";
  var SEEN_CUPRO = "https://www.massimodutti.com/es/blusa-fluida-detalle-boton-cuello-l05181882";
  var SEEN_ELE = "https://www.c-and-a.com/es/es/shop/straight-jeans-flex-jog-denim-lycra-2261406/1";
  var SEEN_MAC = "https://www.c-and-a.com/es/es/shop/chaqueta-acolchada-con-capucha-forrada-hidrofuga-2265620/1";
  var SEEN_METAL = "https://www.c-and-a.com/es/es/shop/jersey-navideno-el-grinch-2267069/1";
  var SEEN_YAK = "https://www.massimodutti.com/es/jersey-punto-cuello-redondo-mezcla-algodon-l00905211";

  /* Cotla did not look up washing advice for these fibres, and says so. */
  function care(en, es) {
    return {
      en: "Follow the washing symbols in your garment first. Cotla has no washing advice of its own for " + en + " yet.",
      es: "Sigue primero los símbolos de lavado de tu prenda. Cotla todavía no tiene un consejo de lavado propio para " + es + "."
    };
  }

  window.HILO_EU_FIBRES = [
    /* ---- synthetic: made from a polymer, a kind of plastic ---- */
    {
      id: "polyurethane", exact: true,
      names: { en: "Polyurethane", es: "Poliuretano" },
      labelNames: ["polyurethane", "poliuretano", "polyurethaan", "polyuréthane", "polyurethan"],
      type: "synthetic",
      what: {
        en: "Polyurethane is a synthetic fibre. It is a polymer, a kind of plastic, with urethane links.",
        es: "El poliuretano es una fibra sintética. Es un polímero, un tipo de plástico, con enlaces de uretano."
      },
      care: care("polyurethane", "el poliuretano"),
      goodToKnow: {
        en: "On Spanish shop pages it was often a coating or a thin layer inside a coat, not a yarn. Elastane is made from polyurethane too, but on a label they are two different names.",
        es: "En las tiendas españolas a menudo era un recubrimiento o una capa fina dentro de un abrigo, no un hilo. El elastano también está hecho de poliuretano, pero en la etiqueta son dos nombres distintos."
      },
      sources: [EU_NAMES, ISO, SEEN_PU]
    },
    {
      id: "elastomultiester", exact: true,
      names: { en: "Elastomultiester", es: "Elastomultiéster" },
      labelNames: ["elastomultiester", "elastomultiéster", "elastomulti-ester", "élastomultiester", "elastomultiestere"],
      type: "synthetic",
      what: {
        en: "Elastomultiester is a synthetic fibre that stretches. It is a kind of polyester.",
        es: "El elastomultiéster es una fibra sintética que se estira. Es un tipo de poliéster."
      },
      care: care("elastomultiester", "el elastomultiéster"),
      goodToKnow: {
        en: "It is not the same name as elastane. Some labels say \"elastoester\". That is not an EU name, and Cotla does not know if it is the same fibre, so it shows it as not known.",
        es: "No es el mismo nombre que elastano. Algunas etiquetas dicen \"elastoester\". No es un nombre de la UE y Cotla no sabe si es la misma fibra, así que lo muestra como desconocido."
      },
      sources: [EU_NAMES, ISO, SEEN_ELE]
    },
    {
      id: "elastolefin", exact: true,
      names: { en: "Elastolefin", es: "Elastolefina" },
      labelNames: ["elastolefin", "elastolefina", "elastolefine", "élastoléfine"],
      type: "synthetic",
      what: {
        en: "Elastolefin is a synthetic fibre that stretches. It is made from a polyolefin, a group of plastics.",
        es: "La elastolefina es una fibra sintética que se estira. Está hecha de una poliolefina, un grupo de plásticos."
      },
      care: care("elastolefin", "la elastolefina"),
      goodToKnow: {
        en: "It is not the same name as elastane, even though both stretch.",
        es: "No es el mismo nombre que elastano, aunque los dos se estiran."
      },
      sources: [EU_NAMES, ISO]
    },
    {
      id: "modacrylic", exact: true,
      names: { en: "Modacrylic", es: "Modacrílico" },
      labelNames: ["modacrylic", "modacrílico", "modacrilico", "modacrílica", "modacrilica", "modacryl", "modacrylique"],
      type: "synthetic",
      what: {
        en: "Modacrylic is a synthetic fibre. Part of it is acrylonitrile, the material that acrylic is made of.",
        es: "El modacrílico es una fibra sintética. Una parte es acrilonitrilo, el material del que está hecho el acrílico."
      },
      care: care("modacrylic", "el modacrílico"),
      goodToKnow: {
        en: "Modacrylic and acrylic are two different names on a label.",
        es: "Modacrílico y acrílico son dos nombres distintos en una etiqueta."
      },
      sources: [EU_NAMES, ISO, SEEN_MAC]
    },
    {
      id: "polyethylene", exact: true,
      names: { en: "Polyethylene", es: "Polietileno" },
      labelNames: ["polyethylene", "polietileno", "polyetheen", "polyéthylène", "polyethylen", "polietilene"],
      type: "synthetic",
      what: {
        en: "Polyethylene is a synthetic fibre made from the plastic polyethylene.",
        es: "El polietileno es una fibra sintética hecha del plástico polietileno."
      },
      goodToKnow: {
        en: "Polyethylene and polyester are two different names on a label.",
        es: "El polietileno y el poliéster son dos nombres distintos en una etiqueta."
      },
      care: care("polyethylene", "el polietileno"),
      sources: [EU_NAMES, ISO]
    },
    {
      id: "polylactide", exact: true,
      names: { en: "Polylactide", es: "Polilactida" },
      labelNames: ["polylactide", "polilactida", "polylactid", "polilattide"],
      type: "synthetic",
      what: {
        en: "Polylactide is a man-made fibre. It is made from lactic acid, which comes from sugars found in nature.",
        es: "La polilactida es una fibra fabricada. Está hecha de ácido láctico, que viene de azúcares que existen en la naturaleza."
      },
      care: care("polylactide", "la polilactida"),
      goodToKnow: {
        en: "It starts from sugars, but the fibre itself is made in a factory, so Cotla counts it with the synthetic fibres.",
        es: "Empieza con azúcares, pero la fibra se hace en una fábrica, así que Cotla la cuenta con las fibras sintéticas."
      },
      sources: [EU_NAMES, ISO]
    },
    /* ---- regenerated: made from cellulose, the material of plants, changed by chemistry ---- */
    {
      id: "acetate", exact: true,
      names: { en: "Acetate", es: "Acetato" },
      labelNames: ["acetate", "acetato", "acetaat", "acétate", "acetat"],
      type: "regenerated",
      what: {
        en: "Acetate is made from cellulose, the material of plants, that is changed by chemistry.",
        es: "El acetato está hecho de celulosa, el material de las plantas, cambiada con química."
      },
      care: care("acetate", "el acetato"),
      goodToKnow: {
        en: "Acetate and triacetate are two different names on a label. Triacetate is changed further by the same chemistry.",
        es: "Acetato y triacetato son dos nombres distintos en una etiqueta. El triacetato se cambia más con la misma química."
      },
      sources: [EU_NAMES, ISO, SEEN_ACETATE]
    },
    {
      id: "triacetate", exact: true,
      names: { en: "Triacetate", es: "Triacetato" },
      labelNames: ["triacetate", "triacetato", "triacetaat", "triacétate", "triacetat"],
      type: "regenerated",
      what: {
        en: "Triacetate is made from cellulose, the material of plants, that is changed by chemistry, more than acetate.",
        es: "El triacetato está hecho de celulosa, el material de las plantas, cambiada con química, más que el acetato."
      },
      goodToKnow: {
        en: "Acetate and triacetate are two different names on a label.",
        es: "El acetato y el triacetato son dos nombres distintos en una etiqueta."
      },
      care: care("triacetate", "el triacetato"),
      sources: [EU_NAMES, ISO]
    },
    {
      id: "cupro", exact: true,
      names: { en: "Cupro", es: "Cupro" },
      labelNames: ["cupro"],
      type: "regenerated",
      what: {
        en: "Cupro is made from cellulose, the material of plants. The cellulose is dissolved with copper and ammonia and spun again.",
        es: "El cupro está hecho de celulosa, el material de las plantas. La celulosa se disuelve con cobre y amoníaco y se vuelve a hilar."
      },
      care: care("cupro", "el cupro"),
      goodToKnow: {
        en: "Cupro, viscose, modal and lyocell all start from cellulose. They are made in different ways, so they have different names.",
        es: "El cupro, la viscosa, el modal y el lyocell empiezan todos con celulosa. Se hacen de formas distintas, por eso tienen nombres distintos."
      },
      sources: [EU_NAMES, ISO, SEEN_CUPRO]
    },
    /* ---- metal: the label names the material. Cotla does not sort it as plant, animal, regenerated or synthetic. ---- */
    {
      id: "metal", exact: true,
      names: { en: "Metal fibre", es: "Fibra metálica" },
      labelNames: ["metal", "metal fibre", "metal fiber", "metal yarn", "metallic", "metallic fibre", "metallic fiber", "metallic yarn", "metallised", "metallized", "metálico", "metalico", "metálica", "metalica", "metalizado", "metalizada", "fibra metálica", "fibra metalica", "fibra metalizada", "hilo metálico", "hilo metalico", "hilo metalizado", "metaal", "métal", "métallique", "métallisé", "metall", "metallisch", "metallisiert", "metallo", "metallica", "metallizzata"],
      type: "unknown",
      what: {
        en: "Metal fibre is the label name for a fibre made of metal. The label may also say metallic or metallised.",
        es: "Fibra metálica es el nombre en la etiqueta de una fibra hecha de metal. La etiqueta también puede decir metálico o metalizado."
      },
      care: care("metal fibre", "la fibra metálica"),
      goodToKnow: {
        en: "Decorative threads that you can see may be left out of the percentages when they are 7% or less. So a little metal thread is not always on the label.",
        es: "Los hilos decorativos que se ven pueden quedar fuera de los porcentajes cuando son el 7% o menos. Así que un poco de hilo metálico no siempre sale en la etiqueta."
      },
      sources: [EU_NAMES, ISO, SEEN_METAL]
    },
    /* ---- animal hair (Annex I, number 2: "followed or not by the word wool or hair") ---- */
    {
      id: "yak", exact: true,
      names: { en: "Yak", es: "Yak" },
      labelNames: ["yak", "yak wool", "yak hair", "lana de yak", "pelo de yak", "lana yak", "yack", "jak", "iaque"],
      type: "animal",
      what: {
        en: "Yak is an animal fibre. It is the hair of the yak.",
        es: "El yak es una fibra animal. Es el pelo del yak."
      },
      care: care("yak", "el yak"),
      goodToKnow: {
        en: "The label may say yak, yak wool or yak hair. It is not sheep's wool.",
        es: "La etiqueta puede decir yak, lana de yak o pelo de yak. No es lana de oveja."
      },
      sources: [EU_NAMES, SEEN_YAK]
    },
    {
      id: "camel", exact: true,
      names: { en: "Camel hair", es: "Pelo de camello" },
      labelNames: ["camel", "camel hair", "camel wool", "camelhair", "pelo de camello", "lana de camello", "camello", "kameel", "kameelhaar", "chameau", "poil de chameau", "kamel", "kamelhaar", "cammello", "pelo di cammello", "camelo"],
      type: "animal",
      what: {
        en: "Camel hair is an animal fibre. It is the hair of the camel.",
        es: "El pelo de camello es una fibra animal. Es el pelo del camello."
      },
      goodToKnow: {
        en: "EU rules let the label add the word wool or hair, so camel, camel hair and camel wool all mean this fibre. It is not sheep's wool.",
        es: "Las normas de la UE dejan añadir la palabra lana o pelo, así que camello, pelo de camello y lana de camello son esta fibra. No es lana de oveja."
      },
      care: care("camel hair", "el pelo de camello"),
      sources: [EU_NAMES]
    },
    {
      id: "angora", exact: true,
      names: { en: "Angora", es: "Angora" },
      labelNames: ["angora", "angora wool", "angora hair", "lana de angora", "pelo de angora", "lana angora", "angorá"],
      type: "animal",
      what: {
        en: "Angora is an animal fibre. It is the hair of the angora rabbit.",
        es: "La angora es una fibra animal. Es el pelo del conejo de angora."
      },
      care: care("angora", "la angora"),
      goodToKnow: {
        en: "Mohair comes from the angora goat. On a label, \"angora\" means the rabbit.",
        es: "El mohair viene de la cabra de angora. En una etiqueta, \"angora\" significa el conejo."
      },
      sources: [EU_NAMES]
    },
    {
      id: "vicuna", exact: true,
      names: { en: "Vicuña", es: "Vicuña" },
      labelNames: ["vicuña", "vicuna", "vicuña wool", "vicuna wool", "vicuña hair", "vicuna hair", "lana de vicuña", "lana de vicuna", "pelo de vicuña", "pelo de vicuna", "vigogne", "vikunja", "vigogna", "vicunha"],
      type: "animal",
      what: {
        en: "Vicuña is an animal fibre. It is the hair of the vicuña.",
        es: "La vicuña es una fibra animal. Es el pelo de la vicuña."
      },
      goodToKnow: {
        en: "EU rules let the label add the word wool or hair, so vicuña wool means this fibre. It is not sheep's wool.",
        es: "Las normas de la UE dejan añadir la palabra lana o pelo, así que lana de vicuña es esta fibra. No es lana de oveja."
      },
      care: care("vicuña", "la vicuña"),
      sources: [EU_NAMES]
    },
    /* ---- plant fibres ---- */
    {
      id: "kapok", exact: true,
      names: { en: "Kapok", es: "Miraguano (kapok)" },
      labelNames: ["kapok", "miraguano", "capoc", "sumaúma", "sumauma"],
      type: "plant",
      what: {
        en: "Kapok is a plant fibre. It comes from inside the fruit of the kapok.",
        es: "El miraguano (kapok) es una fibra vegetal. Viene del interior del fruto del kapok."
      },
      care: care("kapok", "el miraguano"),
      goodToKnow: {
        en: "On a Spanish label the official name is \"miraguano\".",
        es: "En una etiqueta española el nombre oficial es \"miraguano\"."
      },
      sources: [EU_NAMES]
    },
    {
      id: "jute", exact: true,
      names: { en: "Jute", es: "Yute" },
      labelNames: ["jute", "yute", "iuta", "juta"],
      type: "plant",
      what: {
        en: "Jute is a plant fibre. It comes from the stem of the jute plant.",
        es: "El yute es una fibra vegetal. Viene del tallo de la planta del yute."
      },
      goodToKnow: {
        en: "Jute and linen both come from plant stems. On a label they are two different names.",
        es: "El yute y el lino vienen de tallos de plantas. En una etiqueta son dos nombres distintos."
      },
      care: care("jute", "el yute"),
      sources: [EU_NAMES]
    },
    {
      id: "ramie", exact: true,
      names: { en: "Ramie", es: "Ramio" },
      labelNames: ["ramie", "ramio", "ramié", "ramiè"],
      type: "plant",
      what: {
        en: "Ramie is a plant fibre. It comes from the stem of the ramie plant.",
        es: "El ramio es una fibra vegetal. Viene del tallo de la planta del ramio."
      },
      goodToKnow: {
        en: "Ramie and linen both come from plant stems. On a label they are two different names.",
        es: "El ramio y el lino vienen de tallos de plantas. En una etiqueta son dos nombres distintos."
      },
      care: care("ramie", "el ramio"),
      sources: [EU_NAMES]
    }
  ];

  /* Adds the fibres to the list of content.js, at the end. A name that is already used by another fibre is never taken over. */
  var list = window.VEZELWIJS_CONTENT.fabrics, used = {};
  list.forEach(function (f) { f.labelNames.forEach(function (n) { used[n] = f.id; }); });
  window.HILO_EU_FIBRES.forEach(function (n) {
    n.labelNames = n.labelNames.filter(function (x) { return !used[x]; });
    list.push(n);
  });
})();

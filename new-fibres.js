/* Cotla: nine more fibres, in English and Spanish. Facts checked 14 December 2026.
   Same fields as content.js. This file is loaded right after content.js and adds these fibres to the same list.
   There are no Dutch texts here, so do not use names.nl.
   Two fibres have the type "unknown" on purpose ("eucalyptus", "rubber"): the word on the label does not tell enough. */
(function () {
  "use strict";

  var EU_NAMES = "https://eur-lex.europa.eu/eli/reg/2011/1007/oj/eng"; // EU rules on fibre names; Spanish: the same link ending in /spa
  var GINETEX = "https://www.ginetex.net/GB/labelling/care-symbols.asp";
  var UGA = "https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers/"; // University of Georgia
  var WRAP = "https://ckh.wrap.org.uk/upload/pdf/Introduction%20to%20more%20sustainable%20viscose.pdf";
  var WOOL_WASH = "https://www.woolmark.com/care/how-to-wash-wool/";
  var KTU = "https://epubl.ktu.edu/object/elaba:254797360/254797360.pdf"; // Kaunas University of Technology: recycled cotton yarn
  var COTTON_REVIEW = "https://pmc.ncbi.nlm.nih.gov/articles/PMC9626686/"; // study: recycled and new cotton mixed
  var LEEDS = "https://eprints.whiterose.ac.uk/id/eprint/226109/"; // University of Leeds: recycled wool
  var LEEDS_2 = "https://eprints.whiterose.ac.uk/216489";
  var FAO_CAMELIDS = "https://www.fao.org/camelids-2024/kids"; // United Nations food and farming organisation
  var FAO_CAMELIDS_2 = "https://www.fao.org/4/v9384e/v9384e05.htm";
  var FAO_GOATS = "https://www.fao.org/4/v9384e/v9384e04.htm";
  var BANANA_REVIEW = "https://pmc.ncbi.nlm.nih.gov/articles/PMC9311891/"; // scientific review
  var LENZING = "https://www.lenzing.com/technology-production/resources/wood-pulp/"; // maker of lyocell and modal
  var GOOD_HOUSEKEEPING = "https://goodmorningamerica.com/living/story/good-housekeeping-investigation-household-products-made-exotic-plant-78458373"; // news about a label test in 2021
  var LATEX = "https://kids.frontiersin.org/articles/10.3389/frym.2019.00100"; // science article, checked by scientists
  // Shop advice: weaker sources, used only where nothing official was found. The texts say so.
  var SHOP_ALPACA = "https://creswick.gorgias.help/en-US/care-instructions-for-alpaca-wool-products-272229";
  var SHOP_MOHAIR = "https://www.whistles.com/mohair-care-guide.html";

  function care(en, es) {
    return {
      en: "Follow the washing symbols in your garment first. " + en,
      es: "Sigue primero los símbolos de lavado de tu prenda. " + es
    };
  }

  window.HILO_NEW_FIBRES = [
    {
      id: "recycled-cotton",
      names: { en: "Recycled cotton", es: "Algodón reciclado" },
      labelNames: ["recycled cotton", "cotton (recycled)", "algodón reciclado", "algodon reciclado", "gerecycled katoen", "coton recyclé", "recycelte baumwolle", "cotone riciclato"],
      type: "plant",
      what: {
        en: "Recycled cotton is cotton that is used again. It is still a plant fibre.",
        es: "El algodón reciclado es algodón que se vuelve a usar. Sigue siendo una fibra vegetal."
      },
      care: care(
        "We found no special advice for recycled cotton; coloured cotton is often washed at 30 or 40 degrees.",
        "No hemos encontrado un consejo especial para el algodón reciclado; el algodón de color suele lavarse a 30 o 40 grados."
      ),
      goodToKnow: {
        en: "When old cotton is torn back into fibres, the fibres get shorter and the yarn gets weaker. That is why it is often mixed with new cotton or another fibre: read the whole label.",
        es: "Al deshacer el algodón usado, las fibras se acortan y el hilo es menos resistente. Por eso suele mezclarse con algodón nuevo u otra fibra: lee la etiqueta entera."
      },
      sources: [KTU, COTTON_REVIEW, EU_NAMES, GINETEX]
    },
    {
      id: "recycled-wool",
      names: { en: "Recycled wool", es: "Lana reciclada" },
      labelNames: ["recycled wool", "wool (recycled)", "lana reciclada", "gerecyclede wol", "gerecycled wol", "laine recyclée", "recycelte wolle", "lana riciclata"],
      type: "animal",
      what: {
        en: "Recycled wool is wool that is used again. It is still an animal fibre.",
        es: "La lana reciclada es lana que se vuelve a usar. Sigue siendo una fibra animal."
      },
      care: care(
        "We found no special advice for recycled wool; if wool may go in the machine, use the wool cycle with a small load and dry it flat.",
        "No hemos encontrado un consejo especial para la lana reciclada; si la lana puede ir a la lavadora, usa el programa de lana con poca carga y sécala en plano."
      ),
      goodToKnow: {
        en: "Tearing old wool breaks the fibres, so it is often mixed with new wool or with synthetic fibres. It may not be called \"virgin wool\".",
        es: "Al deshacer la lana usada, las fibras se rompen; por eso suele mezclarse con lana nueva o con fibras sintéticas. No se puede llamar \"lana virgen\"."
      },
      sources: [LEEDS, LEEDS_2, EU_NAMES, WOOL_WASH]
    },
    {
      id: "alpaca",
      names: { en: "Alpaca", es: "Alpaca" },
      labelNames: ["alpaca", "alpaca wool", "alpaca hair", "baby alpaca", "baby alpaca wool", "lana de alpaca", "lana alpaca", "pelo de alpaca", "alpacawol", "alpaca wol", "alpaga", "alpaka"],
      type: "animal",
      what: {
        en: "Alpaca is an animal fibre. It comes from the fleece of the alpaca, an animal raised mainly in Peru.",
        es: "La alpaca es una fibra animal. Viene del vellón de la alpaca, un animal que se cría sobre todo en Perú."
      },
      care: care(
        "One shop advises washing knitted alpaca by hand in cool water, without wringing; we found no official general advice.",
        "Una tienda aconseja lavar el punto de alpaca a mano con agua fresca, sin retorcer; no hemos encontrado un consejo general oficial."
      ),
      goodToKnow: {
        en: "Alpaca and sheep's wool are different fibres, so the label can list them separately. The same shop warns that rubbing and changes of temperature can shrink it.",
        es: "La alpaca y la lana de oveja son fibras distintas, así que la etiqueta puede nombrarlas por separado. La misma tienda avisa de que el roce y los cambios de temperatura pueden encogerla."
      },
      sources: [EU_NAMES, FAO_CAMELIDS, SHOP_ALPACA]
    },
    {
      id: "llama",
      names: { en: "Llama", es: "Llama" },
      labelNames: ["llama", "llama wool", "llama hair", "baby llama", "lana de llama", "pelo de llama", "lamawol", "lama wol"],
      type: "animal",
      what: {
        en: "Llama is an animal fibre. It comes from the llama, a larger relative of the alpaca that lives in the Andes.",
        es: "La llama es una fibra animal. Viene de la llama, un pariente más grande de la alpaca que vive en los Andes."
      },
      care: care(
        "We found no reliable general advice for llama, so ask the shop if the label is missing.",
        "No hemos encontrado un consejo general fiable para la llama; si falta la etiqueta, pregunta en la tienda."
      ),
      goodToKnow: {
        en: "Llama and alpaca are different animals and different names on a label. A llama garment can also contain other fibres, so read the whole label.",
        es: "La llama y la alpaca son animales distintos y nombres distintos en una etiqueta. Una prenda de llama también puede llevar otras fibras: lee la etiqueta entera."
      },
      sources: [EU_NAMES, FAO_CAMELIDS, FAO_CAMELIDS_2]
    },
    {
      id: "mohair",
      names: { en: "Mohair", es: "Mohair" },
      labelNames: ["mohair", "mohair wool", "kid mohair", "super kid mohair", "lana mohair", "lana de mohair", "pelo de mohair", "mohairwol", "moher"],
      type: "animal",
      what: {
        en: "Mohair is an animal fibre. It is the long, fine hair of the angora goat.",
        es: "El mohair es una fibra animal. Es el pelo largo y fino de la cabra de angora."
      },
      care: care(
        "One shop advises washing mohair by hand in cool water and not hanging it up; we found no official general advice.",
        "Una tienda aconseja lavar el mohair a mano con agua fresca y no colgarlo; no hemos encontrado un consejo general oficial."
      ),
      goodToKnow: {
        en: "Mohair comes from the angora goat, but \"angora\" on a label means hair from the angora rabbit. The two names are easy to mix up.",
        es: "El mohair viene de la cabra de angora, pero \"angora\" en una etiqueta significa pelo del conejo de angora. Es fácil confundir los dos nombres."
      },
      sources: [EU_NAMES, FAO_GOATS, SHOP_MOHAIR]
    },
    {
      id: "banana",
      names: { en: "Banana fibre", es: "Fibra de plátano" },
      labelNames: ["banana", "banana fibre", "banana fiber", "banana silk", "fibra de plátano", "fibra de platano", "fibra de banana", "fibra de banano", "plátano", "platano", "seda de plátano", "seda de platano", "bananenvezel", "fibre de banane", "bananenfaser"],
      type: "plant",
      what: {
        en: "Banana fibre is a plant fibre. It comes from the stem of the banana plant, not from the fruit.",
        es: "La fibra de plátano es una fibra vegetal. Viene del tallo de la platanera, no de la fruta."
      },
      care: care(
        "We found no reliable washing advice for banana fibre, so ask the shop if the label is missing.",
        "No hemos encontrado un consejo de lavado fiable para la fibra de plátano; si falta la etiqueta, pregunta en la tienda."
      ),
      goodToKnow: {
        en: "Fibres from the inside of the stem are finer, and those from the outside are coarser. \"Banana\" is not in the EU list of fibre names, so the label may say \"other fibres\".",
        es: "Las fibras del interior del tallo son más finas y las del exterior, más gruesas. \"Plátano\" no está en la lista europea de nombres de fibras, así que la etiqueta puede decir \"otras fibras\"."
      },
      sources: [BANANA_REVIEW, EU_NAMES]
    },
    {
      id: "eucalyptus",
      names: { en: "\"Eucalyptus\"", es: "\"Eucalipto\"" },
      labelNames: ["eucalyptus", "eucaliptus", "eucalyptus fibre", "eucalyptus fiber", "eucalyptus silk", "eucaliptus silk", "eucalipto", "fibra de eucalipto", "seda de eucalipto"],
      type: "unknown", // usually regenerated (lyocell or a viscose type), but the word alone does not prove it
      what: {
        en: "Eucalyptus is a tree, not the name of a fabric. It usually means lyocell or a viscose type: fibres made in a factory from wood.",
        es: "El eucalipto es un árbol, no el nombre de un tejido. Suele ser lyocell o un tipo de viscosa: fibras hechas en una fábrica a partir de madera."
      },
      care: care(
        "Lyocell and viscose can need different care, so find out the real fibre name before you wash it.",
        "El lyocell y la viscosa pueden necesitar cuidados distintos: averigua el nombre real de la fibra antes de lavarla."
      ),
      goodToKnow: {
        en: "In the EU, the label should give the legal fibre name, such as \"lyocell\" or \"viscose\". If it only says \"eucalyptus\", ask the shop.",
        es: "En la UE, la etiqueta debe dar el nombre legal de la fibra, como \"lyocell\" o \"viscosa\". Si solo pone \"eucalipto\", pregunta en la tienda."
      },
      sources: [EU_NAMES, LENZING, WRAP, GOOD_HOUSEKEEPING, UGA]
    },
    {
      id: "natural-rubber",
      names: { en: "Natural rubber", es: "Caucho natural" },
      labelNames: ["natural rubber", "natural latex", "caucho natural", "goma natural", "látex natural", "latex natural", "natuurrubber", "natuurlijk rubber", "caoutchouc naturel", "naturkautschuk", "gomma naturale"],
      type: "plant",
      what: {
        en: "Natural rubber is a stretchy material from a plant. Nearly all of it is made from latex, the milky juice of the rubber tree.",
        es: "El caucho natural es un material elástico de origen vegetal. Casi todo se hace con látex, el jugo lechoso del árbol del caucho."
      },
      care: care(
        "Keep rubber away from chlorine bleach, dry cleaning and the heat of a dryer.",
        "No uses lejía con cloro, limpieza en seco ni el calor de la secadora con el caucho."
      ),
      goodToKnow: {
        en: "Synthetic rubber also exists, so look for the word \"natural\". Heat, light, sweat and body oils can damage rubber.",
        es: "También existe el caucho sintético, así que busca la palabra \"natural\". El calor, la luz, el sudor y la grasa de la piel pueden dañar el caucho."
      },
      sources: [LATEX, UGA, EU_NAMES]
    },
    {
      id: "rubber",
      names: { en: "Rubber (elastodiene)", es: "Caucho (elastodieno)" },
      labelNames: ["elastodiene", "elastodieno", "elastodieen", "elastodien", "élastodiène", "elastodiène", "rubber", "latex", "látex", "caucho", "goma"],
      type: "unknown", // the EU definition allows natural and synthetic rubber
      what: {
        en: "Elastodiene is the label name for rubber that stretches. It can be natural or synthetic, and the name does not say which.",
        es: "Elastodieno es el nombre que lleva en la etiqueta la goma que se estira. Puede ser natural o sintética, y el nombre no dice cuál."
      },
      care: care(
        "Keep rubber away from chlorine bleach, dry cleaning and the heat of a dryer.",
        "No uses lejía con cloro, limpieza en seco ni el calor de la secadora con el caucho."
      ),
      goodToKnow: {
        en: "Elastodiene is not the same as elastane, which is always synthetic. If a label only says \"elastic\", ask the shop what it is made of.",
        es: "El elastodieno no es lo mismo que el elastano, que siempre es sintético. Si la etiqueta solo pone \"elástico\", pregunta en la tienda de qué está hecho."
      },
      sources: [EU_NAMES, UGA]
    }
  ];

  // Names for fabrics that are already in the app. Without them "lyocell" next to "eucalyptus" could open the wrong text.
  window.HILO_EXTRA_LABEL_NAMES = {
    wool: ["llana"], // Catalan for wool. Needed: without it a photo of "100% LLANA" is read as llama
    lyocell: ["eucalyptus lyocell", "lyocell (eucalyptus)", "lyocell from eucalyptus", "lyocell de eucalipto", "tencel eucalyptus lyocell"],
    viscose: ["eucalyptus viscose", "viscose (eucalyptus)", "viscose from eucalyptus", "viscosa de eucalipto"]
  };
  /* Adds the fibres to the list of content.js. A name that moves to a new fibre is taken away from the old one. */
  var list = window.VEZELWIJS_CONTENT.fabrics, BEFORE = { "recycled-cotton": "organic-cotton", "recycled-wool": "wool" };
  function at(id) { return list.findIndex(function (f) { return f.id === id; }); }
  window.HILO_NEW_FIBRES.forEach(function (n) {
    list.forEach(function (f) { f.labelNames = f.labelNames.filter(function (x) { return n.labelNames.indexOf(x) < 0; }); });
  });
  window.HILO_NEW_FIBRES.forEach(function (n) {
    /* Recycled cotton stands next to cotton, recycled wool next to wool. The others come at the end of their group. */
    var i = at(BEFORE[n.id]);
    if (i > -1) list.splice(i + 1, 0, n); else list.push(n);
  });
  Object.keys(window.HILO_EXTRA_LABEL_NAMES).forEach(function (id) {
    var f = list[at(id)];
    f.labelNames = f.labelNames.concat(window.HILO_EXTRA_LABEL_NAMES[id]);
  });
})();

/*
  Cotla: all texts, Dutch (nl) and English (en). Facts checked 14 December 2026.

  Notes for the page:
  - Words in {braces} are filled in by the page: {part}, {total}, {fabric}, {percent}, {number}.
    Show numbers in Dutch with a comma (99,5) and in English with a point (99.5).
  - ui.*.labelLimits and ui.*.labelLimitsSources are lists. ui.*.typeNames and typeNotes use the fabric "type".
    Everything else in ui is one line of plain text, with no HTML.
  - labelNames are for matching only: lower case, with and without accents. Trim spaces and ignore capitals.
    Match the whole name, never a part of it: "lana" is not "lana merino".
  - "rayon" and "tencel" on their own can mean more than one fabric. They are not in labelNames on purpose.
    Show ui.*.ambiguousRayon or ambiguousTencel and let the person choose.
  - The official care symbol drawings are trademarks of GINETEX and need a licence. This file has words only.
*/
(function () {
  "use strict";

  var APP_NAME = "Cotla"; // the name people see; change it only here

  var EU_NAMES = "https://eur-lex.europa.eu/eli/reg/2011/1007/oj/nld"; // EU rules on fibre names and labels
  var RVO = "https://business.gov.nl/regulations/labelling-clothing/"; // Dutch government, for businesses
  var GINETEX = "https://www.ginetex.net/GB/labelling/care-symbols.asp"; // owner of the care symbols
  var CANADA = "https://ised-isde.canada.ca/site/office-consumer-affairs/en/product-safety-recalls-and-labelling/guide-apparel-and-textile-care-symbols";
  var UGA = "https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers/"; // University of Georgia
  var EEA = "https://www.eea.europa.eu/en/analysis/publications/plastic-in-textiles-towards-a-circular-economy-for-synthetic-textiles-in-europe";
  var WRAP = "https://ckh.wrap.org.uk/upload/pdf/Introduction%20to%20more%20sustainable%20viscose.pdf";
  var TEXTILE_EXCHANGE = "https://textileexchange.org/app/uploads/2024/04/The-Future-of-Synthetics.pdf"; // names acrylic and elastane
  var USDA = "https://www.ams.usda.gov/services/organic-certification/organic-basics-old";
  var GOTS_EU = "https://global-standards.org/news/eu-organic-textiles-out-of-scope";
  var WOOL_WASH = "https://www.woolmark.com/care/how-to-wash-wool/";
  var MERINO = "https://www.woolmark.com/fibre/what-is-merino-wool/";
  var US_NAMES = "https://www.law.cornell.edu/cfr/text/16/303.7"; // American fibre names
  var WHICH = "https://www.which.co.uk/reviews/washing-machines/article/washing-symbols-explained-aXkjx1J2v8nK"; // British consumer organisation: dryer dots
  var LABEL_MAKER = "https://wunderlabel.com/en-gb/blog/p/meaning-of-care-symbols/"; // label maker: one dot 60, two dots 80 degrees
  // Shop and brand advice: weaker sources, used only where nothing official was found.
  var MS_CASHMERE = "https://www.marksandspencer.com/ca/get-the-look/how-to-care-for-cashmere/";
  var CONSUMER_CASHMERE = "https://www.tomsguide.com/how-to/how-to-wash-cashmere"; // consumer website
  var SHOP_HEMP = "https://linentales.com/pages/tab-hemp-care-guide";
  var SHOP_LYOCELL = "https://www.asket.com/en-ch/garment-care/care-guides/tencel-lyocell";

  // Every care text starts with this sentence.
  function care(nl, en) {
    return {
      nl: "Volg eerst de wassymbolen in je kledingstuk. " + nl,
      en: "Follow the washing symbols in your garment first. " + en
    };
  }

  var fabrics = [
    {
      id: "cotton",
      names: { nl: "Katoen", en: "Cotton" },
      labelNames: ["katoen", "cotton", "algodón", "algodon", "zuiver katoen", "puur katoen", "pure cotton", "algodón puro", "algodon puro", "gekamd katoen", "combed cotton", "algodón peinado", "algodon peinado", "gerecycled katoen", "recycled cotton", "algodón reciclado", "algodon reciclado"],
      type: "plant",
      what: {
        nl: "Katoen is een plantaardige vezel. De vezels groeien rond de zaden van de katoenplant.",
        en: "Cotton is a plant fibre. The fibres grow around the seeds of the cotton plant."
      },
      care: care(
        "Gekleurd katoen wordt vaak op 30 of 40 graden gewassen.",
        "Coloured cotton is often washed at 30 or 40 degrees."
      ),
      goodToKnow: {
        nl: "Katoen neemt goed vocht op. Het kreukt ook snel, tenzij de stof daarvoor is behandeld.",
        en: "Cotton absorbs moisture well. It also creases easily, unless the fabric was treated against that."
      },
      sources: [EU_NAMES, GINETEX, UGA]
    },
    {
      id: "organic-cotton",
      names: { nl: "Biologisch katoen", en: "Organic cotton" },
      labelNames: ["biologisch katoen", "biokatoen", "bio katoen", "bio-katoen", "organisch katoen", "organic cotton", "organically grown cotton", "algodón orgánico", "algodon organico", "algodón ecológico", "algodon ecologico", "algodón biológico", "algodon biologico"],
      type: "plant",
      what: {
        nl: "Het label zegt dat dit katoen biologisch is geteeld. Cotla heeft dat niet gecontroleerd. De vezel zelf is gewoon katoen.",
        en: "The label says that this cotton was grown organically. Cotla has not checked that. The fibre itself is still cotton."
      },
      care: care(
        "Was het net als ander katoen, gekleurd vaak op 30 of 40 graden.",
        "Wash it like other cotton; coloured items often at 30 or 40 degrees."
      ),
      goodToKnow: {
        nl: "\"Biologisch\" gaat over de teelt en bewijst niet dat je de stof goed verdraagt of dat die langer meegaat. Staat er een keurmerk met nummer op, dan kun je dat nummer zelf opzoeken.",
        en: "\"Organic\" is about how it was grown; it does not prove that the fabric will suit you or last longer. If there is a certificate number, you can look it up yourself."
      },
      sources: [EU_NAMES, USDA, GOTS_EU, GINETEX]
    },
    {
      id: "linen",
      names: { nl: "Linnen", en: "Linen" },
      labelNames: ["linnen", "vlas", "vlas (linnen)", "linnen (vlas)", "zuiver linnen", "puur linnen", "linen", "flax", "flax (linen)", "linen (flax)", "pure linen", "lino", "lino puro"],
      type: "plant",
      what: {
        nl: "Linnen is een plantaardige vezel. Het komt uit de stengel van de vlasplant.",
        en: "Linen is a plant fibre. It comes from the stem of the flax plant."
      },
      care: care(
        "Strijken gaat het best als linnen nog een beetje vochtig is.",
        "Linen is easiest to iron while it is still slightly damp."
      ),
      goodToKnow: {
        nl: "Linnen kreukt snel. Vouw of strijk niet steeds een scherpe vouw op dezelfde plek, want daar wordt de stof zwakker.",
        en: "Linen creases easily. Do not keep folding or pressing a sharp crease in the same place, because the fabric gets weaker there."
      },
      sources: [EU_NAMES, GINETEX, UGA]
    },
    {
      id: "hemp",
      names: { nl: "Hennep", en: "Hemp" },
      labelNames: ["hennep", "hemp", "true hemp", "cáñamo", "cañamo", "canamo"],
      type: "plant",
      what: {
        nl: "Hennep is een plantaardige vezel. Het komt uit de stengel van de hennepplant.",
        en: "Hemp is a plant fibre. It comes from the stem of the hemp plant."
      },
      care: care(
        "Een verkoper van hennepstof raadt 30 tot 40 graden aan; een officieel algemeen advies vonden we niet.",
        "One seller of hemp fabric advises 30 to 40 degrees; we found no official general advice."
      ),
      goodToKnow: {
        nl: "Hennep en linnen lijken op elkaar: beide vezels komen uit de stengel van een plant. Op het etiket zijn het wel twee verschillende namen.",
        en: "Hemp and linen are similar: both fibres come from the stem of a plant. On a label they are still two different names."
      },
      sources: [EU_NAMES, SHOP_HEMP]
    },
    {
      id: "wool",
      names: { nl: "Wol", en: "Wool" },
      labelNames: ["wol", "scheerwol", "zuivere scheerwol", "zuiver scheerwol", "zuivere wol", "lamswol", "schapenwol", "gerecyclede wol", "gerecycled wol", "wool", "virgin wool", "pure virgin wool", "new wool", "pure new wool", "pure wool", "lambswool", "lamb's wool", "recycled wool", "lana", "lana virgen", "pura lana virgen", "lana pura", "pura lana", "lana de cordero", "lana de oveja", "lana reciclada"],
      type: "animal",
      what: {
        nl: "Wol is een dierlijke vezel. Het komt van de vacht van schapen of lammeren.",
        en: "Wool is an animal fibre. It comes from the fleece of sheep or lambs."
      },
      care: care(
        "Mag wol in de machine, kies dan het wolprogramma en een kleine was, en laat het daarna plat drogen.",
        "If the wool may go in the machine, use the wool cycle with a small load, then dry it flat."
      ),
      goodToKnow: {
        nl: "Wol kan krimpen en vervilten in de was. \"Scheerwol\" betekent dat de wol niet eerder in een ander product is gebruikt.",
        en: "Wool can shrink and felt in the wash. \"Virgin wool\" means the wool was not used in another product before."
      },
      sources: [EU_NAMES, WOOL_WASH, GINETEX, UGA]
    },
    {
      id: "merino",
      names: { nl: "Merinowol", en: "Merino wool" },
      labelNames: ["merino", "merinowol", "merino wol", "merino scheerwol", "scheerwol (merino)", "wol (merino)", "merino wool", "merino virgin wool", "extrafine merino wool", "extra fine merino wool", "wool (merino)", "lana merino", "lana merina", "lana (merino)"],
      type: "animal",
      what: {
        nl: "Merino is wol van merinoschapen. De vezels zijn meestal dunner dan die van andere schapenwol.",
        en: "Merino is wool from Merino sheep. Its fibres are usually finer than those of other sheep's wool."
      },
      care: care(
        "Mag merino in de machine, kies dan het wolprogramma, en laat het daarna plat drogen.",
        "If the merino may go in the machine, use the wool cycle, then dry it flat."
      ),
      goodToKnow: {
        nl: "De officiële vezelnaam in de Europese regels is gewoon \"wol\". Het woord merino is dus extra informatie van het merk.",
        en: "The official fibre name in the European rules is simply \"wool\". The word merino is extra information from the brand."
      },
      sources: [MERINO, EU_NAMES, WOOL_WASH]
    },
    {
      id: "cashmere",
      names: { nl: "Kasjmier", en: "Cashmere" },
      labelNames: ["kasjmier", "kasjmir", "kasjmierwol", "cashmere", "cashmere wool", "pure cashmere", "gerecycled kasjmier", "recycled cashmere", "cachemira", "cachemir", "cachemire", "cashmir", "lana cachemira", "lana de cachemira"],
      type: "animal",
      what: {
        nl: "Kasjmier is een dierlijke vezel. Het is haar van de kasjmiergeit.",
        en: "Cashmere is an animal fibre. It is hair from the cashmere goat."
      },
      care: care(
        "Een winkel en een consumentensite raden een mild wasmiddel, niet wringen en plat drogen aan; een officieel algemeen advies vonden we niet.",
        "One shop and one consumer website advise a mild detergent, no wringing and drying flat; we found no official general advice."
      ),
      goodToKnow: {
        nl: "Er kunnen kleine pluisbolletjes op de stof komen. Een winkel raadt aan het binnenstebuiten te wassen.",
        en: "Small balls of fluff can form on the fabric. One shop advises washing it inside out."
      },
      sources: [EU_NAMES, MS_CASHMERE, CONSUMER_CASHMERE, GINETEX]
    },
    {
      id: "silk",
      names: { nl: "Zijde", en: "Silk" },
      labelNames: ["zijde", "zuivere zijde", "zuiver zijde", "moerbeizijde", "silk", "pure silk", "mulberry silk", "seda", "seda pura", "pura seda", "seda natural", "seda de morera"],
      type: "animal",
      what: {
        nl: "Zijde is een dierlijke vezel. De draad wordt gemaakt door insecten, zoals de zijderups.",
        en: "Silk is an animal fibre. The thread is made by insects, such as the silkworm."
      },
      care: care(
        "Veel zijde vraagt om handwas of de stomerij; gebruik geen chloorbleek.",
        "Much silk needs hand washing or dry cleaning; do not use chlorine bleach."
      ),
      goodToKnow: {
        nl: "Natte zijde is minder sterk dan droge zijde. Fel zonlicht kan de stof aantasten.",
        en: "Wet silk is less strong than dry silk. Bright sunlight can damage the fabric."
      },
      sources: [EU_NAMES, UGA, GINETEX]
    },
    {
      id: "viscose",
      names: { nl: "Viscose", en: "Viscose" },
      labelNames: ["viscose", "viscoos", "viskose", "viscose rayon", "rayon (viscose)", "viscose (rayon)", "rayon viscose", "bamboeviscose", "viscose van bamboe", "viscose (bamboe)", "bamboo viscose", "viscose from bamboo", "viscose (bamboo)", "viscosa", "rayón viscosa", "rayon viscosa", "viscosa de bambú", "viscosa de bambu"],
      type: "regenerated",
      what: {
        nl: "Viscose wordt gemaakt van cellulose uit planten, vaak uit hout. In een fabriek wordt daar een nieuwe vezel van gemaakt.",
        en: "Viscose is made from plant cellulose, often from wood. A factory turns it into a new fibre."
      },
      care: care(
        "Viscose wordt vaak op 30 of 40 graden gewassen, met een programma voor de fijne was.",
        "Viscose is often washed at 30 or 40 degrees on a gentle cycle."
      ),
      goodToKnow: {
        nl: "Natte viscose is minder sterk, dus wring het niet uit. De stof kan krimpen of uitrekken.",
        en: "Wet viscose is less strong, so do not wring it. The fabric can shrink or stretch."
      },
      sources: [EU_NAMES, GINETEX, UGA, WRAP]
    },
    {
      id: "modal",
      names: { nl: "Modal", en: "Modal" },
      labelNames: ["modal", "modaal", "tencel modal", "modal (tencel)", "modal tencel", "lenzing modal", "micromodal", "micro modal", "rayon (modal)", "modal rayon"],
      type: "regenerated",
      what: {
        nl: "Modal is familie van viscose. Het wordt in een fabriek gemaakt van cellulose uit planten, vaak uit hout.",
        en: "Modal is related to viscose. It is made in a factory from plant cellulose, often from wood."
      },
      care: care(
        "Modal wordt vaak op 30 of 40 graden gewassen, met een programma voor de fijne was.",
        "Modal is often washed at 30 or 40 degrees on a gentle cycle."
      ),
      goodToKnow: {
        nl: "Een vezel mag in de EU alleen modal heten als die sterk genoeg is, ook als hij nat is. Dat is het verschil met gewone viscose.",
        en: "In the EU, a fibre may only be called modal if it is strong enough, also when wet. That is how it differs from ordinary viscose."
      },
      sources: [EU_NAMES, GINETEX, WRAP]
    },
    {
      id: "lyocell",
      names: { nl: "Lyocell", en: "Lyocell" },
      labelNames: ["lyocell", "tencel lyocell", "lyocell (tencel)", "lyocell tencel", "tencel (lyocell)", "rayon (lyocell)", "liocel", "liocell"],
      type: "regenerated",
      what: {
        nl: "Lyocell wordt gemaakt van cellulose uit planten, vaak uit hout. In een fabriek wordt die opgelost en tot een nieuwe vezel gesponnen.",
        en: "Lyocell is made from plant cellulose, often from wood. A factory dissolves it and spins it into a new fibre."
      },
      care: care(
        "Een kledingmerk raadt een lage temperatuur en een fijnwas- of handwasprogramma aan; een officieel algemeen advies vonden we niet.",
        "One clothing brand advises a low temperature and a gentle or hand wash; we found no official general advice."
      ),
      goodToKnow: {
        nl: "Tencel is een merknaam, geen vezelnaam. Er bestaat Tencel lyocell en Tencel modal, dus kijk welk woord erbij staat.",
        en: "Tencel is a brand name, not a fibre name. There is Tencel lyocell and Tencel modal, so check which word is next to it."
      },
      sources: [EU_NAMES, WRAP, SHOP_LYOCELL]
    },
    {
      id: "polyester",
      names: { nl: "Polyester", en: "Polyester" },
      labelNames: ["polyester", "gerecycled polyester", "gerecycleerd polyester", "recycled polyester", "polyester (recycled)", "polyester (gerecycled)", "poliéster", "poliester", "poliéster reciclado", "poliester reciclado"],
      type: "synthetic",
      what: {
        nl: "Polyester is een synthetische vezel, een soort kunststof. De grondstof is meestal aardolie of aardgas.",
        en: "Polyester is a synthetic fibre, a kind of plastic. It is usually made from oil or natural gas."
      },
      care: care(
        "Polyester wordt vaak op 30 of 40 graden gewassen; strijk het niet heet, want het kan smelten.",
        "Polyester is often washed at 30 or 40 degrees; do not use a hot iron, because it can melt."
      ),
      goodToKnow: {
        nl: "Polyester kreukt weinig, maar kan zweetlucht vasthouden. Gerecycled polyester is nog steeds een synthetische vezel.",
        en: "Polyester creases little, but it can hold on to the smell of sweat. Recycled polyester is still a synthetic fibre."
      },
      sources: [EU_NAMES, EEA, GINETEX, UGA]
    },
    {
      id: "polyamide",
      names: { nl: "Polyamide (nylon)", en: "Polyamide (nylon)" },
      labelNames: ["polyamide", "nylon", "polyamide (nylon)", "nylon (polyamide)", "polyamide of nylon", "polyamide or nylon", "gerecycled polyamide", "gerecycled nylon", "recycled polyamide", "recycled nylon", "poliamida", "nailon", "nilón", "nilon", "poliamida (nailon)", "poliamida o nailon", "poliamida reciclada"],
      type: "synthetic",
      what: {
        nl: "Polyamide is een synthetische vezel, een soort kunststof. Nylon is een andere naam voor dezelfde vezel.",
        en: "Polyamide is a synthetic fibre, a kind of plastic. Nylon is another name for the same fibre."
      },
      care: care(
        "Polyamide wordt vaak op 30 of 40 graden gewassen, met een programma voor de fijne was.",
        "Polyamide is often washed at 30 or 40 degrees on a gentle cycle."
      ),
      goodToKnow: {
        nl: "Polyamide neemt in de was snel kleur over. Was wit en licht polyamide dus apart van donkere kleding.",
        en: "Polyamide easily picks up colour in the wash. So wash white and light polyamide apart from dark clothes."
      },
      sources: [EU_NAMES, EEA, GINETEX, UGA]
    },
    {
      id: "acrylic",
      names: { nl: "Acryl", en: "Acrylic" },
      labelNames: ["acryl", "polyacryl", "acryl (polyacryl)", "acrylic", "polyacrylic", "gerecycled acryl", "recycled acrylic", "acrílico", "acrilico", "acrílica", "acrilica", "poliacrílico", "poliacrilico"],
      type: "synthetic",
      what: {
        nl: "Acryl is een synthetische vezel, een soort kunststof. Het weegt weinig en kreukt niet snel.",
        en: "Acrylic is a synthetic fibre, a kind of plastic. It weighs little and does not crease easily."
      },
      care: care(
        "Acryl wordt vaak op 30 of 40 graden gewassen; strijk het niet heet, want het kan smelten.",
        "Acrylic is often washed at 30 or 40 degrees; do not use a hot iron, because it can melt."
      ),
      goodToKnow: {
        nl: "Acryl kan gaan pluizen en statisch worden. Door heet water kan het geel worden.",
        en: "Acrylic can form bobbles and become static. Hot water can turn it yellow."
      },
      sources: [EU_NAMES, EEA, TEXTILE_EXCHANGE, GINETEX, UGA]
    },
    {
      id: "elastane",
      names: { nl: "Elastaan", en: "Elastane" },
      labelNames: ["elastaan", "elasthaan", "elastane", "elasthane", "spandex", "lycra", "elastaan (lycra)", "elastane (lycra)", "lycra elastane", "spandex (elastane)", "elastane (spandex)", "elastano", "elastán", "elastan", "elastano (lycra)", "espandex"],
      type: "synthetic",
      what: {
        nl: "Elastaan is een synthetische, rekbare vezel. Spandex is een andere naam voor elastaan.",
        en: "Elastane is a synthetic, stretchy fibre. Spandex is another name for elastane."
      },
      care: care(
        "Was elastaan niet heet, gebruik geen chloorbleek en droog het niet op hoge temperatuur.",
        "Do not wash elastane hot, do not use chlorine bleach, and do not dry it on high heat."
      ),
      goodToKnow: {
        nl: "Elastaan zit meestal in een mengsel, om de stof rekbaar te maken. Ook met een paar procent elastaan is een kledingstuk niet helemaal van natuurlijke vezels.",
        en: "Elastane is usually part of a mix, to make the fabric stretch. Even with a few percent of elastane, a garment is not made only of natural fibres."
      },
      sources: [EU_NAMES, US_NAMES, EEA, TEXTILE_EXCHANGE, UGA]
    },
    {
      id: "polypropylene",
      names: { nl: "Polypropeen", en: "Polypropylene" },
      labelNames: ["polypropeen", "polypropyleen", "polypropylene", "gerecycled polypropeen", "recycled polypropylene", "polipropileno", "polipropileno reciclado"],
      type: "synthetic",
      what: {
        nl: "Polypropeen is een synthetische vezel, een soort kunststof. Het wordt ook gebruikt voor tapijt en meubelstof.",
        en: "Polypropylene is a synthetic fibre, a kind of plastic. It is also used for carpets and furniture fabric."
      },
      care: care(
        "Houd het weg van een heet strijkijzer en een hete droger.",
        "Keep it away from a hot iron and a hot dryer."
      ),
      goodToKnow: {
        nl: "Polypropeen smelt al bij een vrij lage temperatuur. Het droogt snel.",
        en: "Polypropylene melts at a fairly low temperature. It dries quickly."
      },
      sources: [EU_NAMES, EEA, UGA, CANADA]
    }
  ];

  function symbol(id, nameNl, nameEn, meaningNl, meaningEn, sources) {
    return {
      id: id,
      name: { nl: nameNl, en: nameEn },
      meaning: { nl: meaningNl, en: meaningEn },
      sources: sources || [GINETEX]
    };
  }

  var symbols = [
    symbol("wash-30", "Wassen op 30", "Wash at 30",
      "Een wasbak met het getal 30. Was op 30 graden of kouder.",
      "A wash tub with the number 30. Wash at 30 degrees or cooler."),
    symbol("wash-40", "Wassen op 40", "Wash at 40",
      "Een wasbak met het getal 40. Was op 40 graden of kouder.",
      "A wash tub with the number 40. Wash at 40 degrees or cooler."),
    symbol("wash-60", "Wassen op 60", "Wash at 60",
      "Een wasbak met het getal 60. Was op 60 graden of kouder.",
      "A wash tub with the number 60. Wash at 60 degrees or cooler."),
    symbol("wash-95", "Wassen op 95", "Wash at 95",
      "Een wasbak met het getal 95. Was op 95 graden of kouder; zo heet hoeft dus niet.",
      "A wash tub with the number 95. Wash at 95 degrees or cooler; you do not have to wash that hot."),
    symbol("wash-gentle", "Fijne was", "Gentle wash",
      "Eén streep onder de wasbak. Kies een programma dat minder hard draait, en vul de trommel minder vol.",
      "One line under the wash tub. Choose a cycle with less movement, and put less in the drum."),
    symbol("wash-very-gentle", "Extra fijne was", "Very gentle wash",
      "Twee strepen onder de wasbak. Kies een heel zacht programma, zoals het wolprogramma, en was weinig tegelijk.",
      "Two lines under the wash tub. Choose a very gentle cycle, such as the wool cycle, and wash only a little at a time."),
    symbol("hand-wash", "Handwas", "Hand wash",
      "Een wasbak met een hand. Was met de hand op hooguit 40 graden, of kouder als dat erbij staat; niet wrijven of wringen.",
      "A wash tub with a hand. Wash by hand at 40 degrees at most, or cooler if the label says so; do not rub or wring."),
    symbol("do-not-wash", "Niet wassen", "Do not wash",
      "Een wasbak met een kruis. Was dit niet thuis, ook niet met de hand.",
      "A wash tub with a cross. Do not wash this at home, not even by hand."),
    symbol("bleach-any", "Bleken mag", "Bleach allowed",
      "Een lege driehoek. Je mag bleken, met chloorbleek of met zuurstofbleek.",
      "An empty triangle. You may bleach it, with chlorine bleach or oxygen bleach."),
    symbol("bleach-oxygen", "Alleen zuurstofbleek", "Oxygen bleach only",
      "Een driehoek met twee schuine strepen. Alleen zuurstofbleek mag, geen chloorbleek.",
      "A triangle with two slanted lines. Only oxygen bleach is allowed, no chlorine bleach."),
    symbol("bleach-no", "Niet bleken", "Do not bleach",
      "Een driehoek met een kruis. Gebruik geen bleekmiddel, en kies een wasmiddel zonder bleek.",
      "A triangle with a cross. Use no bleach, and choose a detergent without bleach."),
    symbol("tumble-low", "Droger op lage temperatuur", "Tumble dry, low heat",
      "Een vierkant met een cirkel en één stip. De droger mag, op een lage temperatuur.",
      "A square with a circle and one dot. You may tumble dry it on low heat.", [GINETEX, WHICH, LABEL_MAKER]),
    symbol("tumble-normal", "Droger op normale temperatuur", "Tumble dry, normal heat",
      "Een vierkant met een cirkel en twee stippen. De droger mag, op een normale temperatuur.",
      "A square with a circle and two dots. You may tumble dry it on normal heat.", [GINETEX, WHICH, LABEL_MAKER]),
    symbol("tumble-no", "Niet in de droger", "Do not tumble dry",
      "Een vierkant met een cirkel en een kruis. Doe dit niet in de droger.",
      "A square with a circle and a cross. Do not put this in the dryer."),
    symbol("dry-flat", "Plat drogen", "Dry flat",
      "Een vierkant met een liggende streep. Leg het plat neer om te drogen.",
      "A square with a horizontal line. Lay it flat to dry."),
    symbol("iron-low", "Strijken, lage stand", "Iron, low heat",
      "Een strijkijzer met één stip. Strijk op de laagste stand en pas op met stoom.",
      "An iron with one dot. Iron on the lowest setting and be careful with steam.", [GINETEX, CANADA]),
    symbol("iron-medium", "Strijken, middelste stand", "Iron, medium heat",
      "Een strijkijzer met twee stippen. Strijk op de middelste stand.",
      "An iron with two dots. Iron on the medium setting.", [GINETEX, CANADA]),
    symbol("iron-high", "Strijken, hoge stand", "Iron, high heat",
      "Een strijkijzer met drie stippen. Je mag op de hoge stand strijken.",
      "An iron with three dots. You may iron on the high setting.", [GINETEX, CANADA]),
    symbol("iron-no", "Niet strijken", "Do not iron",
      "Een strijkijzer met een kruis. Strijk dit niet, want de schade gaat niet meer weg.",
      "An iron with a cross. Do not iron this: it may not be possible to undo the damage."),
    symbol("dry-clean", "Stomerij", "Dry cleaning",
      "Een cirkel met de letter P of F. De stomerij mag dit reinigen; de letter is bedoeld voor de stomerij.",
      "A circle with the letter P or F. A dry cleaner may clean this; the letter is meant for the dry cleaner."),
    symbol("wet-clean", "Professioneel nat reinigen", "Professional wet cleaning",
      "Een cirkel met de letter W. Een professionele reiniger mag dit met water reinigen; dat is iets anders dan thuis wassen.",
      "A circle with the letter W. A professional cleaner may clean this with water; that is not the same as washing it at home."),
    symbol("dry-clean-no", "Niet naar de stomerij", "Do not dry clean",
      "Een cirkel met een kruis. Laat dit niet chemisch reinigen, en gebruik geen vlekkenmiddel met oplosmiddel.",
      "A circle with a cross. Do not have this dry cleaned, and do not use stain removers that contain solvents.")
  ];

  var LIMIT_SOURCES = [EU_NAMES, RVO];

  var ui = {
    nl: {
      // Start
      pageTitle: APP_NAME + ": begrijp je kledinglabel",
      siteName: APP_NAME,
      tagline: "Begrijp waar je kleding van gemaakt is.",
      introTitle: "Wat staat er op je kledinglabel?",
      intro: "Vul in welke stoffen op het label staan. Je leest dan wat elke stof is, hoe je die wast en wat het label niet vertelt.",
      prototypeNotice: "Dit is een proefversie. We testen nog of alles duidelijk is.",
      languageLabel: "Taal",
      languageDutch: "Nederlands",
      languageEnglish: "English",
      skipToContent: "Ga naar de inhoud",

      // Photo
      photoTitle: "Foto van je label",
      photoOptional: "Een foto is niet verplicht.",
      photoHelp: "De foto is een geheugensteun voor jezelf. Wij lezen hem niet: je vult de stoffen zelf in.",
      photoPrivacy: "Je foto blijft in je browser. We versturen en bewaren hem niet.",
      photoAdd: "Foto kiezen",
      photoReplace: "Andere foto kiezen",
      photoRemove: "Foto weghalen",
      photoAlt: "De foto van het kledinglabel die jij hebt gekozen",
      photoAdded: "De foto staat klaar. Vul nu zelf de stoffen in.",
      photoRemoved: "De foto is weggehaald.",
      photoErrorType: "Dit bestand kunnen we niet tonen. Kies een foto, of vul de stoffen in zonder foto.",
      photoErrorSize: "Deze foto is te groot om te tonen. Kies een kleinere foto, of vul de stoffen in zonder foto.",

      // Entering fabrics
      fabricsTitle: "Welke stoffen staan op het label?",
      fabricsHelp: "Neem de namen en percentages over zoals ze op het label staan.",
      fabricLabel: "Stof",
      fabricLabelNumbered: "Stof {number}, {part}",
      fabricPlaceholder: "Kies een stof",
      percentLabel: "Percentage",
      percentLabelNumbered: "Percentage van stof {number}, {part}",
      percentHelp: "Een getal met een komma of een punt mag, zoals 99,5.",
      addFabric: "Stof toevoegen",
      removeFabric: "Stof weghalen",
      removeFabricNumbered: "Stof {number} weghalen, {part}",
      fabricAdded: "Er is een stof toegevoegd.",
      fabricRemoved: "De stof is weggehaald.",

      // Garment parts
      partsTitle: "Onderdelen van het kledingstuk",
      partsHelp: "Staan er op het label aparte onderdelen, zoals een voering? Vul ze dan apart in. Elk onderdeel telt zelf op tot 100%.",
      partOuter: "Buitenstof",
      partLining: "Voering",
      partOther: "Ander onderdeel",
      partOtherNumbered: "Ander onderdeel {number}",
      partNameLabel: "Naam van dit onderdeel",
      partNameHelp: "Bijvoorbeeld: boord, kant of vulling.",
      addLining: "Voering toevoegen",
      addPart: "Ander onderdeel toevoegen",
      removePart: "{part} weghalen",
      partAdded: "{part} is toegevoegd.",
      partRemoved: "{part} is weggehaald.",

      // Totals
      totalLabel: "Totaal",
      totalFor: "Totaal van {part}: {total}%",
      totalExact: "{part}: samen precies 100%.",
      totalNear: "Let op: {part} komt samen uit op {total}%, niet op 100%. Dat kan door afronding komen. Kijk nog even op het label; wij veranderen je getallen niet.",
      totalMustBe100: "{part} komt samen uit op {total}%. Het totaal moet 100% zijn. Kijk op het label of er een stof ontbreekt of een getal niet klopt.",
      noResultYet: "We tonen nog geen uitleg, omdat het totaal van een onderdeel niet klopt.",

      // Errors beside a field
      errorsTitle: "Kijk dit nog even na",
      errorFabricMissing: "Kies een stof, of kies \"Andere of onbekende stof\".",
      errorPercentMissing: "Vul een percentage in.",
      errorPercentNumber: "Vul alleen een getal in, zoals 60 of 99,5.",
      errorPercentRange: "Het percentage moet hoger zijn dan 0 en mag niet hoger zijn dan 100.",
      errorDuplicate: "{fabric} staat hier twee keer. Dat mag: we tellen deze twee bij elkaar op.",

      // Unknown and unclear fabrics
      unknownOption: "Andere of onbekende stof",
      unknownNameLabel: "Welke naam staat er op het label? (niet verplicht)",
      unknownTitle: "Deze stof kennen we niet",
      unknownMessage: "Deze naam staat niet in onze lijst. We weten dus niet wat het is, en we gokken niet. Kijk nog eens op het label of vraag het aan de winkel.",
      otherFibresMessage: "Staat er \"overige vezels\" of \"andere vezels\"? Dan zegt het label zelf niet welke stoffen dat zijn. Wij weten het ook niet.",
      unknownCare: "Voor deze stof hebben we geen wasadvies. Volg de wassymbolen in je kledingstuk.",
      ambiguousRayon: "Rayon is een verzamelnaam. Het kan viscose zijn, maar ook modal of een andere stof. Kies alleen viscose of modal als dat woord ook op het label staat. Kies anders \"Andere of onbekende stof\".",
      ambiguousTencel: "Tencel is een merknaam. Er bestaat Tencel lyocell en Tencel modal. Kies de stof die erbij staat. Staat er niets bij? Kies dan \"Andere of onbekende stof\".",

      // Result
      showResult: "Toon uitleg",
      startOver: "Opnieuw beginnen",
      editFabrics: "Stoffen aanpassen",
      resultTitle: "Dit staat er op je label",
      resultReady: "De uitleg staat klaar.",
      resultChanged: "Je hebt iets veranderd. Kies opnieuw \"Toon uitleg\".",
      resultBasis: "Deze uitleg gaat over wat jij hebt ingevuld. We hebben het kledingstuk niet gezien of getest.",
      fabricWithPercent: "{percent}% {fabric}",
      whatTitle: "Wat is het?",
      careTitle: "Hoe was je het?",
      goodToKnowTitle: "Goed om te weten",
      sourcesTitle: "Bronnen",
      sourceLink: "Bron {number}",
      careFirst: "De wassymbolen in je kledingstuk gaan altijd voor. Onze uitleg is algemeen.",
      careMix: "Dit onderdeel is een mengsel. Volg het label van het hele kledingstuk, niet het advies voor één stof. Is er geen wassymbool? Kies dan het voorzichtigste advies hieronder.",
      careParts: "Dit kledingstuk heeft meer onderdelen. Was het zoals het label zegt, want buitenstof en voering gaan samen in de was.",
      recycledOrganicNote: "Woorden als \"gerecycled\" en \"biologisch\" nemen we over van het label. We hebben ze niet gecontroleerd.",
      typeLabel: "Soort vezel",
      typeNames: {
        plant: "Plantaardige vezel",
        animal: "Dierlijke vezel",
        regenerated: "Gemaakt van planten, bewerkt in een fabriek",
        synthetic: "Synthetische vezel",
        unknown: "Onbekend"
      },
      typeNotes: {
        plant: "De vezel groeit aan of in een plant.",
        animal: "De vezel komt van een dier.",
        regenerated: "De grondstof komt uit planten, maar de vezel zelf wordt in een fabriek gemaakt. Uit welke plant, staat meestal niet op het label.",
        synthetic: "De vezel wordt in een fabriek gemaakt. Voor synthetische vezels als groep is de grondstof meestal aardolie of aardgas.",
        unknown: "We weten niet wat voor vezel dit is."
      },

      // What the label does not tell
      labelLimitsTitle: "Wat het label je niet vertelt",
      labelLimitsIntro: "Het label noemt de vezels. Dit weet je dan meestal nog niet:",
      labelLimits: [
        "Welke kleurstoffen zijn gebruikt, en of de stof een extra behandeling kreeg, bijvoorbeeld tegen kreuken.",
        "Waar de vezel vandaan komt en wie de stof heeft gemaakt, tenzij dat er apart bij staat.",
        "Of er kleine beetjes van iets anders in zitten. Versiering tot 7% van het gewicht hoeft niet mee te tellen, en ook bij \"100%\" is soms een klein beetje andere vezel toegestaan.",
        "Waar kleine onderdelen van zijn gemaakt, zoals een boord. Die hoeven niet altijd op het label.",
        "Hoe je het wast, als er geen wassymbolen in staan. In Nederland is een wasadvies niet verplicht."
      ],
      labelLimitsSources: LIMIT_SOURCES,

      // Washing symbols
      symbolsTitle: "Wat betekenen de wassymbolen?",
      symbolsIntro: "Zoek de tekens op die in je kledingstuk staan. Een kruis door een teken betekent: niet doen.",
      symbolsShow: "Toon de wassymbolen",
      symbolsHide: "Verberg de wassymbolen",
      symbolsOther: "Staat jouw teken er niet bij? Dan hebben we daar nog geen uitleg voor.",

      // Example items
      examplesTitle: "Voorbeelden van T-shirts",
      examplesNotice: "Dit zijn verzonnen voorbeelden. Deze T-shirts en prijzen bestaan niet echt en je kunt ze niet kopen.",
      exampleBadge: "Voorbeeld",
      exampleName: "Voorbeeld-T-shirt {number}",
      examplePriceLabel: "Voorbeeldprijs, met bezorging",
      examplePriceNote: "Verzonnen prijs, met bezorgkosten erbij.",
      exampleShop: "Nog geen winkel gekozen",
      exampleButton: "Niet te koop: dit is een voorbeeld",

      // Email
      emailTitle: "Bericht bij een lagere prijs",
      emailIntro: "Later willen we een e-mail kunnen sturen als een prijs daalt. Hier zie je hoe dat eruit kan zien.",
      emailNotice: "Dit werkt nog niet. Je e-mailadres wordt niet verstuurd en niet bewaard.",
      emailLabel: "E-mailadres",
      emailPlaceholder: "naam@example.com",
      emailButton: "Probeer dit scherm",
      emailErrorMissing: "Vul een e-mailadres in.",
      emailErrorInvalid: "Dit lijkt geen compleet e-mailadres. Kijk of er een @ en een punt in staan.",
      emailResult: "Dit was alleen een test. Je bent niet aangemeld, en je e-mailadres is niet verstuurd of bewaard.",

      // General
      close: "Sluiten",
      footerPromise: "We zeggen wat we weten, en ook wat we niet weten.",
      footerData: "Deze proefversie verstuurt en bewaart niets van wat je invult.",
      genericError: "Er ging iets mis op deze pagina. Laad de pagina opnieuw en probeer het nog eens."
    },

    en: {
      // Start
      pageTitle: APP_NAME + ": understand your clothing label",
      siteName: APP_NAME,
      tagline: "Understand what your clothes are made of.",
      introTitle: "What does your clothing label say?",
      intro: "Enter the fabrics on the label. You will read what each fabric is, how to wash it, and what the label does not tell you.",
      prototypeNotice: "This is a trial version. We are still testing whether everything is clear.",
      languageLabel: "Language",
      languageDutch: "Nederlands",
      languageEnglish: "English",
      skipToContent: "Go to the content",

      // Photo
      photoTitle: "Photo of your label",
      photoOptional: "You do not have to add a photo.",
      photoHelp: "The photo is only there to help you remember. We do not read it: you enter the fabrics yourself.",
      photoPrivacy: "Your photo stays in your browser. We do not send or save it.",
      photoAdd: "Choose a photo",
      photoReplace: "Choose another photo",
      photoRemove: "Remove photo",
      photoAlt: "The photo of the clothing label that you chose",
      photoAdded: "The photo is ready. Now enter the fabrics yourself.",
      photoRemoved: "The photo has been removed.",
      photoErrorType: "We cannot show this file. Choose a photo, or enter the fabrics without one.",
      photoErrorSize: "This photo is too large to show. Choose a smaller photo, or enter the fabrics without one.",

      // Entering fabrics
      fabricsTitle: "Which fabrics are on the label?",
      fabricsHelp: "Copy the names and percentages as they are on the label.",
      fabricLabel: "Fabric",
      fabricLabelNumbered: "Fabric {number}, {part}",
      fabricPlaceholder: "Choose a fabric",
      percentLabel: "Percentage",
      percentLabelNumbered: "Percentage of fabric {number}, {part}",
      percentHelp: "You can use a number with a point or a comma, such as 99.5.",
      addFabric: "Add a fabric",
      removeFabric: "Remove fabric",
      removeFabricNumbered: "Remove fabric {number}, {part}",
      fabricAdded: "A fabric has been added.",
      fabricRemoved: "The fabric has been removed.",

      // Garment parts
      partsTitle: "Parts of the garment",
      partsHelp: "Does the label list separate parts, such as a lining? Then enter them separately. Each part adds up to its own 100%.",
      partOuter: "Outer fabric",
      partLining: "Lining",
      partOther: "Other part",
      partOtherNumbered: "Other part {number}",
      partNameLabel: "Name of this part",
      partNameHelp: "For example: cuff, lace or filling.",
      addLining: "Add a lining",
      addPart: "Add another part",
      removePart: "Remove {part}",
      partAdded: "{part} has been added.",
      partRemoved: "{part} has been removed.",

      // Totals
      totalLabel: "Total",
      totalFor: "Total for {part}: {total}%",
      totalExact: "{part}: exactly 100% in total.",
      totalNear: "Please note: {part} adds up to {total}%, not 100%. This can be because of rounding. Please check the label again; we do not change your numbers.",
      totalMustBe100: "{part} adds up to {total}%. The total must be 100%. Check the label for a missing fabric or a wrong number.",
      noResultYet: "We are not showing an explanation yet, because the total of one part is not right.",

      // Errors beside a field
      errorsTitle: "Please check this",
      errorFabricMissing: "Choose a fabric, or choose \"Other or unknown fabric\".",
      errorPercentMissing: "Enter a percentage.",
      errorPercentNumber: "Enter only a number, such as 60 or 99.5.",
      errorPercentRange: "The percentage must be more than 0 and no more than 100.",
      errorDuplicate: "{fabric} is listed twice here. That is fine: we add the two together.",

      // Unknown and unclear fabrics
      unknownOption: "Other or unknown fabric",
      unknownNameLabel: "Which name is on the label? (optional)",
      unknownTitle: "We do not know this fabric",
      unknownMessage: "This name is not in our list. So we do not know what it is, and we will not guess. Check the label again or ask the shop.",
      otherFibresMessage: "Does it say \"other fibres\"? Then the label itself does not say which fabrics they are. We do not know either.",
      unknownCare: "We have no washing advice for this fabric. Follow the washing symbols in your garment.",
      ambiguousRayon: "Rayon is a group name. It can be viscose, but also modal or another fabric. Choose viscose or modal only if that word is also on the label. Otherwise choose \"Other or unknown fabric\".",
      ambiguousTencel: "Tencel is a brand name. There is Tencel lyocell and Tencel modal. Choose the fabric named next to it. Is nothing named? Then choose \"Other or unknown fabric\".",

      // Result
      showResult: "Show explanation",
      startOver: "Start again",
      editFabrics: "Change fabrics",
      resultTitle: "This is on your label",
      resultReady: "The explanation is ready.",
      resultChanged: "You changed something. Choose \"Show explanation\" again.",
      resultBasis: "This explanation is about what you entered. We have not seen or tested the garment.",
      fabricWithPercent: "{percent}% {fabric}",
      whatTitle: "What is it?",
      careTitle: "How do you wash it?",
      goodToKnowTitle: "Good to know",
      sourcesTitle: "Sources",
      sourceLink: "Source {number}",
      careFirst: "The washing symbols in your garment always come first. Our explanation is general.",
      careMix: "This part is a mix. Follow the label of the whole garment, not the advice for one fabric. Is there no washing symbol? Then choose the most careful advice below.",
      careParts: "This garment has more than one part. Wash it as the label says, because the outer fabric and lining are washed together.",
      recycledOrganicNote: "We repeat words such as \"recycled\" and \"organic\" from the label. We have not checked them.",
      typeLabel: "Kind of fibre",
      typeNames: {
        plant: "Plant fibre",
        animal: "Animal fibre",
        regenerated: "Made from plants, processed in a factory",
        synthetic: "Synthetic fibre",
        unknown: "Unknown"
      },
      typeNotes: {
        plant: "The fibre grows on or in a plant.",
        animal: "The fibre comes from an animal.",
        regenerated: "The raw material comes from plants, but the fibre itself is made in a factory. The label usually does not say which plant.",
        synthetic: "The fibre is made in a factory. For synthetic fibres as a group, the raw material is usually oil or natural gas.",
        unknown: "We do not know what kind of fibre this is."
      },

      // What the label does not tell
      labelLimitsTitle: "What the label does not tell you",
      labelLimitsIntro: "The label names the fibres. You usually still do not know:",
      labelLimits: [
        "Which dyes were used, and whether the fabric had an extra treatment, for example against creasing.",
        "Where the fibre came from and who made the fabric, unless that is stated separately.",
        "Whether it contains small amounts of something else. Decoration of up to 7% of the weight does not have to be counted, and even \"100%\" may sometimes include a little of another fibre.",
        "What small parts, such as a cuff, are made of. They do not always have to be on the label.",
        "How to wash it, if there are no washing symbols. Washing advice is not required in the Netherlands."
      ],
      labelLimitsSources: LIMIT_SOURCES,

      // Washing symbols
      symbolsTitle: "What do the washing symbols mean?",
      symbolsIntro: "Look up the symbols in your garment. A cross through a symbol means: do not do this.",
      symbolsShow: "Show the washing symbols",
      symbolsHide: "Hide the washing symbols",
      symbolsOther: "Is your symbol not here? Then we do not have an explanation for it yet.",

      // Example items
      examplesTitle: "Example T-shirts",
      examplesNotice: "These are made-up examples. These T-shirts and prices are not real and you cannot buy them.",
      exampleBadge: "Example",
      exampleName: "Example T-shirt {number}",
      examplePriceLabel: "Example price, with delivery",
      examplePriceNote: "Made-up price, including delivery.",
      exampleShop: "No shop chosen yet",
      exampleButton: "Not for sale: this is an example",

      // Email
      emailTitle: "Message when a price drops",
      emailIntro: "Later we want to be able to send an email when a price drops. This shows what that could look like.",
      emailNotice: "This does not work yet. Your email address is not sent and not saved.",
      emailLabel: "Email address",
      emailPlaceholder: "name@example.com",
      emailButton: "Try this screen",
      emailErrorMissing: "Enter an email address.",
      emailErrorInvalid: "This does not look like a complete email address. Check that it has an @ and a point.",
      emailResult: "This was only a test. You are not signed up, and your email address was not sent or saved.",

      // General
      close: "Close",
      footerPromise: "We say what we know, and what we do not know.",
      footerData: "This trial version does not send or save anything you enter.",
      genericError: "Something went wrong on this page. Reload the page and try again."
    }
  };

  window.VEZELWIJS_CONTENT = { fabrics: fabrics, symbols: symbols, ui: ui };
})();

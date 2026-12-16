/* Hilo: garments from well-known brands, copied from each brand's own public website. ON THIS COMPUTER ONLY.
   Manager and the founder check with the brands' rules before any of this goes online or to GitHub. Until then this folder
   (brands-local) never leaves this computer (it has its own .gitignore). The app works without it: then the part is not shown.

   Data: content/brands/products.csv (Spanish shop pages) and products-nl.csv (Dutch shop pages), read on 15 December 2026.
   A SELECTION, never a whole catalogue (EU database rules): at most 3 garments of plant or animal fibres per brand,
   with different kinds of garment where possible, plus at most 1 "separate" garment (no plastic, but also lyocell,
   viscose, modal or cupro, so never called natural).
   Left out on purpose (founder's plastic rule and the claims check):
   - any plastic fibre in any amount, and any composition that Hilo cannot read completely;
   - words like organic, bio, recycled, certified, RWS, sustainable or "except elastic" in the composition or the name;
   - coats, jackets, blazers, suits and padded pieces: their lining or padding is often not in the composition.
   What Hilo shows: the brand name as plain text (no logo), the product name and composition exactly as the brand
   wrote them ("according to the brand"), a link to the brand's own product page (no tracking), and Hilo's own drawing.
   Never the brand's photos, prices or product texts.

   One brand: {name:"...", site:"...", market:"ES" or "NL",
               garments:[{name:"...", category:"T-shirt", composition:"as written", link:"https://...", section:"natural" or "separate"}]} */
window.HILO_LOCAL_BRANDS=[
 {name:"Zara",site:"zara.com",market:"ES",garments:[
  {name:"CAMISETA RAYAS ESCUDO RC DEPORTIVO 120",category:"T-shirt",composition:"EXTERIOR: 100% algodón",link:"https://www.zara.com/es/es/camiseta-rayas-escudo-rc-deportivo-120-p00722414.html",section:"natural"},
  {name:"CAMISA REGULAR FIT ESTRUCTURA OXFORD",category:"shirt",composition:"EXTERIOR: 100% algodón",link:"https://www.zara.com/es/es/camisa-regular-fit-estructura-oxford-p03277300.html",section:"natural"},
  {name:"POLO PUNTO REGULAR FIT MEZCLA ALGODÓN",category:"sweater",composition:"EXTERIOR: 94% algodón, 3% lana, 3% cachemira",link:"https://www.zara.com/es/es/polo-punto-regular-fit-mezcla-algodon-p03920575.html",section:"natural"},
  {name:"CAMISA REGULAR FIT CUADROS",category:"shirt",composition:"EXTERIOR: 52% liocel, 48% algodón",link:"https://www.zara.com/es/es/camisa-regular-fit-cuadros-p04183905.html",section:"separate"}]},
 {name:"Adidas",site:"adidas.es",market:"ES",garments:[
  {name:"Camiseta ajustada Essentials",category:"T-shirt",composition:"Material Principal: 100% Algodón",link:"https://www.adidas.es/camiseta-ajustada-essentials/LC9175.html",section:"natural"},
  {name:"Calzoncillo bóxer Comfort Core Cotton Icon Woven, pack de dos",category:"underwear",composition:"100 % algodón",link:"https://www.adidas.es/calzoncillo-boxer-comfort-core-cotton-icon-woven_-pack-de-dos/JK3882.html",section:"natural"},
  {name:"Vestido sudadera Adidas Kit Small Logo",category:"dress",composition:"100% algodón",link:"https://www.adidas.es/vestido-sudadera-adidas-kit-small-logo/KV4542.html",section:"natural"}]},
 {name:"Bershka",site:"bershka.com",market:"ES",garments:[
  {name:"Camiseta manga larga boxy print",category:"T-shirt",composition:"EXTERIOR: 100% algodón",link:"https://www.bershka.com/es/camiseta-manga-larga-boxy-print-c0p252950185.html",section:"natural"},
  {name:"Jeans straight tiro bajo",category:"jeans",composition:"EXTERIOR: 100% algodón",link:"https://www.bershka.com/es/jeans-straight-tiro-bajo-c0p252966118.html",section:"natural"}]},
 {name:"C&A",site:"c-and-a.com",market:"ES",garments:[
  {name:"Jersey con escote en pico y mezcla de cachemir - mezcla de lana",category:"sweater",composition:"Exterior: 80% Lana | 20% Cachemir",link:"https://www.c-and-a.com/es/es/shop/jersey-con-escote-en-pico-y-mezcla-de-cachemir-mezcla-de-lana-2259937/4",section:"natural"},
  {name:"Cárdigan de cachemir",category:"cardigan",composition:"Exterior: 100% Cachemir",link:"https://www.c-and-a.com/es/es/shop/cardigan-de-cachemir-2259351/4",section:"natural"},
  {name:"Gorra de cachemir",category:"hat",composition:"Exterior: 100% Cachemir",link:"https://www.c-and-a.com/es/es/shop/gorra-de-cachemir-2261723/1",section:"natural"},
  {name:"Pijama - estampado",category:"pyjamas",composition:"Exterior: 99% Algodón | 1% Viscosa",link:"https://www.c-and-a.com/es/es/shop/pijama-estampado-2264098/1",section:"separate"}]},
 {name:"Decathlon",site:"decathlon.es",market:"ES",garments:[
  {name:"Camisa de viaje manga larga cálida mujer, TRAVEL 100 blanco",category:"shirt",composition:"Tejido principal: 100.0% Algodón",link:"https://www.decathlon.es/es/p/camisa-de-viaje-manga-larga-calida-mujer-travel-100-blanco/166311/c4m8975046",section:"natural"}]},
 {name:"H&M",site:"www2.hm.com",market:"ES",garments:[
  {name:"Camisa Oxford Regular Fit",category:"shirt",composition:"Algodón 100%",link:"https://www2.hm.com/es_es/productpage.1257417001.html",section:"natural"},
  {name:"Pack de 4 calzoncillos bóxer de tela",category:"underwear",composition:"Algodón 100%",link:"https://www2.hm.com/es_es/productpage.1296600022.html",section:"natural"},
  {name:"Camiseta Regular Fit",category:"T-shirt",composition:"Algodón 100%",link:"https://www2.hm.com/es_es/productpage.0685816001.html",section:"natural"}]},
 {name:"Levi's",site:"levi.com",market:"ES",garments:[
  {name:"Original Housemark T-Shirt",category:"T-shirt",composition:"100% Cotton",link:"https://www.levi.com/ES/es_ES/ropa/hombre/t-shirts/original-housemark-t-shirt/p/566050323",section:"natural"},
  {name:"Camisa Western de fit estándar Barstow",category:"shirt",composition:"100 % algodón egipcio | Tejido denim",link:"https://www.levi.com/ES/es_ES/ropa/hombre/camisas/camisa-western-de-fit-estandar-barstow/p/857440119",section:"natural"},
  {name:"Jeans Baggy Barrel",category:"jeans",composition:"100 % algodón | Tejido denim",link:"https://www.levi.com/ES/es_ES/p/0057O0003",section:"natural"}]},
 {name:"Mango",site:"shop.mango.com",market:"ES",garments:[
  {name:"Jeans rectos tiro medio",category:"jeans",composition:"Composición: 100% algodón",link:"https://shop.mango.com/es/es/p/mujer/vaqueros/straight/jeans-rectos-tiro-medio/47051536/70/00",section:"natural"},
  {name:"Pijama dos piezas franela cuadros",category:"pyjamas",composition:"Composición: 100% algodón | Pantalón: 100% algodón",link:"https://shop.mango.com/es/es/p/mujer/pijamas/pack/pijama-dos-piezas-franela-cuadros/37091475/52/00",section:"natural"},
  {name:"Jersey 100% cashmere cuello redondo",category:"sweater",composition:"Composición: 100% cachemira",link:"https://shop.mango.com/es/es/p/mujer/jerseis-y-cardigans/100-cashmere/jersey-100-cashmere-cuello-redondo/37086334/70/00",section:"natural"}]},
 {name:"Massimo Dutti",site:"massimodutti.com",market:"ES",garments:[
  {name:"Jersey punto cuello redondo 100% cashmere - Italian yarn",category:"sweater",composition:"EXTERIOR: 100% cachemira",link:"https://www.massimodutti.com/es/jersey-punto-cuello-redondo-100-cashmere--italian-yarn-l05687565",section:"natural"},
  {name:"Bufanda cuadros 100% cashmere",category:"scarf",composition:"EXTERIOR: 100% cachemira",link:"https://www.massimodutti.com/es/bufanda-cuadros-100-cashmere-l02696330",section:"natural"},
  {name:"Bufanda flecos mezcla lana",category:"scarf",composition:"EXTERIOR: 90% lana, 10% cachemira",link:"https://www.massimodutti.com/es/bufanda-flecos-mezcla-lana-l02691330",section:"natural"},
  {name:"Blusa fluida detalle botón cuello",category:"shirt",composition:"EXTERIOR: 64% cupro, 36% viscosa",link:"https://www.massimodutti.com/es/blusa-fluida-detalle-boton-cuello-l05181882",section:"separate"}]},
 {name:"Pull&Bear",site:"pullandbear.com",market:"ES",garments:[
  {name:"Camisa azul cuello alto",category:"shirt",composition:"EXTERIOR: 100% algodón",link:"https://www.pullandbear.com/es/camisa-azul-cuello-alto-l07460377",section:"natural"}]},
 {name:"Puma",site:"eu.puma.com",market:"ES",garments:[
  {name:"Shorts holgados Essentials para hombre",category:"sports-shorts",composition:"Forro Del Bolsillo – Superior: 100% Algodón | Bolsa De Bolsillo Trasero: 100% Algodón | Exterior: 100% Algodón",link:"https://eu.puma.com/es/es/pd/shorts-holgados-essentials-para-hombre/636711",section:"natural"},
  {name:"Falda recortada T7 para mujer",category:"skirt",composition:"Forro Del Bolsillo: 100% Algodón | Exterior: 70% Algodón, 30% Viscosa",link:"https://eu.puma.com/es/es/pd/falda-recortada-t7-para-mujer/637208",section:"separate"}]},
 {name:"Polo Ralph Lauren",site:"ralphlauren.es",market:"ES",garments:[
  {name:"Camiseta de cuello vuelto con cuadros",category:"T-shirt",composition:"Exterior y remate acanalado: 100 % algodón.",link:"https://www.ralphlauren.es/es/camiseta-de-cuello-vuelto-con-cuadros-100066134.html",section:"natural"},
  {name:"Camiseta de rugby de punto Vintage Fit",category:"polo",composition:"100 % algodón.",link:"https://www.ralphlauren.es/es/camiseta-de-rugby-de-punto-vintage-fit-100101306.html",section:"natural"},
  {name:"Sobrecamisa de sarga Classic Fit",category:"shirt",composition:"100 % algodón. Lavable a máquina. Artículo de importación.",link:"https://www.ralphlauren.es/es/sobrecamisa-de-sarga-classic-fit-100108806.html",section:"natural"},
  {name:"Vestido de crepé floral anudado",category:"dress",composition:"Cuerpo: 100 % viscosa.",link:"https://www.ralphlauren.es/es/vestido-de-crepe-floral-anudado-100095874.html",section:"separate"}]},
 {name:"Stradivarius",site:"stradivarius.com",market:"ES",garments:[
  {name:"D92 Jeans straight wide",category:"jeans",composition:"EXTERIOR: 100% algodón",link:"https://www.stradivarius.com/es/d92-jeans-straight-wide-l04891820",section:"natural"},
  {name:"D80 Jeans barrel fit",category:"jeans",composition:"EXTERIOR: 77% algodón, 23% liocel",link:"https://www.stradivarius.com/es/d80-jeans-barrel-fit-l01416566",section:"separate"}]},
 {name:"Uniqlo",site:"uniqlo.com",market:"ES",garments:[
  {name:"Camisa algodón manga volumen para Mujer",category:"shirt",composition:"100% Algodón",link:"https://www.uniqlo.com/es/es/products/E488560-000/00",section:"natural"},
  {name:"Vestido mini 100% lana para Mujer",category:"dress",composition:"100% Lana",link:"https://www.uniqlo.com/es/es/products/E487296-000/00",section:"natural"},
  {name:"Jersey 100% cashmere cuello redondo para Hombre",category:"sweater",composition:"100% cashmere",link:"https://www.uniqlo.com/es/es/products/E450543-000/00",section:"natural"}]},
 {name:"HEMA",site:"hema.nl",market:"NL",garments:[
  {name:"heren T-shirt relaxed fit",category:"T-shirt",composition:"materiaalsamenstelling: 100% katoen",link:"https://www.hema.nl/heren/herenkleding/shirts/heren-t-shirt-relaxed-fit-grijs-2129820GREY.html",section:"natural"},
  {name:"herenpyjama strepen",category:"pyjamas",composition:"materiaalsamenstelling: 100% katoen",link:"https://www.hema.nl/heren/nachtkleding/pyjama/herenpyjama-strepen-donkerrood-23686030DARKRED.html",section:"natural"},
  {name:"kinderjurk wijd corduroy bloemen",category:"dress",composition:"materiaalsamenstelling: 100% katoen",link:"https://www.hema.nl/kind/meisjeskleding/jurken/kinderjurk-wijd-corduroy-bloemen-chocoladebruin-30888602CHOCOLATEBROWN.html",section:"natural"}]},
 {name:"Zeeman",site:"zeeman.com",market:"NL",garments:[
  {name:"T-shirt - Groen",category:"T-shirt",composition:"100% Katoen",link:"https://www.zeeman.com/nl-nl/product/t-shirt-groen-122351-3",section:"natural"},
  {name:"Meisjes jeans Denimblauw",category:"jeans",composition:"Samenstelling Katoen100%",link:"https://www.zeeman.com/nl-nl/product/jeans-blauw-116762-1",section:"natural"}]},
 {name:"The Sting",site:"thesting.com",market:"NL",garments:[
  {name:"Geruite rok met strass",category:"skirt",composition:"100% katoen",link:"https://www.thesting.com/nl-nl/dames/merken/club-r%C3%A9publique/club-republique-sale/geruite-rok-met-strass/437278-ASSOR.html",section:"natural"},
  {name:"Bilbao camo jeans",category:"jeans",composition:"100% katoen",link:"https://www.thesting.com/nl-nl/heren/kleding/jeans/camo-print-jeans/451743-CAMO.MU.html",section:"natural"},
  {name:"Katoenen check overhemd",category:"shirt",composition:"100% katoen",link:"https://www.thesting.com/nl-nl/heren/merken/obleu-projects/obleu-projects-sale/check-overhemd/439555-BLW.D.html",section:"natural"}]},
 {name:"Costes",site:"costesfashion.com",market:"NL",garments:[
  {name:"RAE - mid rise extreme wide leg",category:"jeans",composition:"100% katoen",link:"https://www.costesfashion.com/nl-nl/shop/kleding/jeans/rae-jeans-met-omslagtaille/458221-BLW.USD.html",section:"natural"},
  {name:"Gestreepte blouse met strass",category:"shirt",composition:"100% katoen",link:"https://www.costesfashion.com/nl-nl/shop/kleding/blouses/blouse-met-strass/451684-BRN.CHD.html",section:"natural"}]},
 {name:"Hunkemöller",site:"hunkemoller.nl",market:"NL",garments:[
  {name:"Pyjama Jacket Stripes Hearth",category:"pyjamas",composition:"100% Katoen",link:"https://www.hunkemoller.nl/pyjama-jacket-stripes-hearth-roze-308205.html",section:"natural"}]},
 {name:"Shoeby",site:"shoeby.nl",market:"NL",garments:[
  {name:"Drops Artwork T-shirt Blauw",category:"T-shirt",composition:"100% cotton",link:"https://www.shoeby.nl/shoeby-boys-t-shirts-drops-artwork-t-shirt-blauw-lightblue/1112995-50.html",section:"natural"},
  {name:"Clean Barrel Fit Jeans Bruin",category:"jeans",composition:"100% cotton",link:"https://www.shoeby.nl/shoeby-women-jeans-clean-barrel-fit-jeans-bruin-darkbrown/1113469-82.html",section:"natural"},
  {name:"Relaxed Fit Gestreept Overhemd Donkerbruin",category:"shirt",composition:"100% cotton",link:"https://www.shoeby.nl/shoeby-men-overhemden-relaxed-fit-gestreept-overhemd-donkerbruin-darkbrown/1113403-82.html",section:"natural"}]},
 {name:"Wibra",site:"wibra.nl",market:"NL",garments:[
  {name:"Baby jurk denim maat 74 - 86",category:"dress",composition:"Materiaal: 100% katoen",link:"https://www.wibra.nl/assortiment/baby-jurk-denim-maat-74-86/",section:"natural"},
  {name:"Blouse open borduur",category:"shirt",composition:"Materiaal: 100% katoen",link:"https://www.wibra.nl/assortiment/blouse-mouw-fancy-open-borduur/",section:"natural"},
  {name:"Blouse viscose met print",category:"shirt",composition:"Materiaal: 100% viscose",link:"https://www.wibra.nl/assortiment/blouse-viscose-met-print/",section:"separate"}]},
 {name:"MS Mode",site:"msmode.nl",market:"NL",garments:[
  {name:"Gestreepte ballon blouse",category:"shirt",composition:"100% katoen",link:"https://www.msmode.nl/collectie/blouses/gestreepte-ballon-blouse-K15425505.html",section:"natural"}]},
 {name:"America Today",site:"america-today.com",market:"NL",garments:[
  {name:"T-shirt Maxim",category:"T-shirt",composition:"100% Katoen",link:"https://www.america-today.com/nl-nl/t-shirt-maxim-1452002332+906.html",section:"natural"},
  {name:"Rok Raya",category:"skirt",composition:"100% Katoen",link:"https://www.america-today.com/nl-nl/rok-raya--2152002429+600.html",section:"natural"},
  {name:"Jeans Dex",category:"jeans",composition:"100% Katoen",link:"https://www.america-today.com/nl-nl/jeans-dex-1112002397+345.html",section:"natural"},
  {name:"Basic T-shirt Eric",category:"T-shirt",composition:"90% Katoen / 10% Viscose",link:"https://www.america-today.com/nl-nl/basic-t-shirt-eric--1252002407+201.html",section:"separate"}]},
 {name:"WE Fashion",site:"wefashion.com",market:"NL",garments:[
  {name:"Heren Regular fit T-shirt met embroidery",category:"T-shirt",composition:"Buitenmateriaal: 100% Katoen",link:"https://www.wefashion.com/nl_NL/fundamentals-heren-regular-fit-t-shirt-met-embroidery-40128542_0060.html",section:"natural"},
  {name:"Jongens pyjama met print",category:"pyjamas",composition:"Buitenmateriaal: 100% Katoen",link:"https://www.wefashion.com/nl_NL/we-fashion-jongens-pyjama-met-print-46627278_0762.html",section:"natural"},
  {name:"Heren Easy care regular fit overhemd van linnenmix",category:"shirt",composition:"Buitenmateriaal: 55% Linnen,45% Katoen",link:"https://www.wefashion.com/nl_NL/fundamentals-heren-easy-care-regular-fit-overhemd-van-linnenmix-40673394_0100.html",section:"natural"}]},
 {name:"Scotch & Soda",site:"scotchandsoda.com",market:"NL",garments:[
  {name:"Washed Cotton Structured Knit Relaxed Pullover",category:"sweater",composition:"100% Cotton",link:"https://www.scotchandsoda.com/nl-nl/products/washed-cotton-structured-knit-relaxed-pullover-185124-410-stellar",section:"natural"},
  {name:"Eve Barrel Leg Jeans",category:"jeans",composition:"100% Cotton",link:"https://www.scotchandsoda.com/nl-nl/products/eve-barrel-leg-denim-ulm01671f-v917-burst-cloud",section:"natural"},
  {name:"Three Crosses Garment-Dyed Cotton Relaxed T-Shirt",category:"T-shirt",composition:"100% Cotton",link:"https://www.scotchandsoda.com/nl-nl/products/three-crosses-garment-dyed-cotton-relaxed-t-shirt-183744-030-pure-cashmere",section:"natural"},
  {name:"Printed Utility Shirt",category:"shirt",composition:"100% Lyocell",link:"https://www.scotchandsoda.com/nl-nl/products/printed-utility-shirt-u9b01723t_u509-glitchflowers-shale",section:"separate"}]}
];

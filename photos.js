/* Real photos of cloth, saved in the app, so they work without internet.
   Every photo has a free licence and comes from Wikimedia Commons. Who made it and the licence are in photos/CREDITS.md and in Learn.
   fibre: the fibre that the maker of the photo names. Empty when the source does not say it: then general is true,
   and Hilo shows the photo only as a general picture, never as "this is linen".
   use: where the photo is shown. fabric = the fabric page.
   hilo-31: the six museum photos (shirts and trousers from about 1810 to 1940) are gone (founder: "change the real photos of clothes").
   The photos of where each fibre comes from are in origins.js. */
window.HILO_PHOTOS=[
{id:"silk-cloth",file:"photos/silk-cloth.webp",w:760,h:568,fibre:"silk",use:["fabric","closeup"],general:false,
 alt:{en:"Folded dupioni silk cloth in many colours.",es:"Tela de seda dupión doblada, en muchos colores."},
 author:"Smriti tripathi",licence:"CC BY 3.0",licenceUrl:"https://creativecommons.org/licenses/by/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Indian-dupioni-silk-fabrics.JPG",title:"Indian-dupioni-silk-fabrics"},
];
/* hilo-31: pictures of garments made with AI for Hilo (our own, no brand, no logo). They are examples, not real products,
   and the app always says so under them. label: the example label that goes with the picture. */
/* hilo-32 (Manager, founder): real photos of plain garments for Compare, for the fibres we have no AI picture of.
   Stand-ins with no brand, no logo and no face, under the Unsplash License. They show a garment, never a fibre:
   the app calls them "Example picture" and never says what they are made of. Easy to swap later (content/design/design-ideas.md).
   ex-white: the small brand tag in the neck was painted out (Tester, hilo-32). */
window.HILO_EX_PICS=[
{id:"ex-top",file:"photos/ex-top.webp",w:720,h:720,site:"Unsplash",cropped:true,
 alt:{en:"A plain dark sleeveless top on a hanger.",es:"Un top oscuro y liso sin mangas, en una percha."},
 author:"H&CO",licence:"Unsplash License",licenceUrl:"https://unsplash.com/license",
 page:"https://unsplash.com/photos/black-sleeveless-top-hanging-on-wardrobe-cp-VMJ-mdKs",title:"Black sleeveless top hanging on wardrobe"},
{id:"ex-floral",file:"photos/ex-floral.webp",w:720,h:720,site:"Unsplash",cropped:true,
 alt:{en:"A short-sleeved shirt with a flower print on a clothes rail.",es:"Una camisa de manga corta con estampado de flores en un perchero."},
 author:"Ema Lalita",licence:"Unsplash License",licenceUrl:"https://unsplash.com/license",
 page:"https://unsplash.com/photos/a-dress-on-a-swinger-5d0cgAl5BTk",title:"A dress on a swinger"},
{id:"ex-white",file:"photos/ex-white.webp",w:720,h:720,site:"Unsplash",cropped:true,
 alt:{en:"A plain white short-sleeved shirt on a wooden wardrobe.",es:"Una camisa blanca y lisa de manga corta en un armario de madera."},
 author:"Lisanto 李奕良",licence:"Unsplash License",licenceUrl:"https://unsplash.com/license",
 page:"https://unsplash.com/photos/white-polo-shirt-hanged-on-brown-wooden-cabinet-ve2dwNxZ5Rg",title:"White polo shirt hanged on brown wooden cabinet"}
];
window.HILO_AI_PICS=[
{id:"ai-linen-shirt",file:"photos/ai-linen-shirt.webp",w:1000,h:1000,fibre:"linen",label:"100% linen",
 alt:{en:"A light-blue short-sleeved linen shirt with a small sheep on the pocket.",es:"Una camisa de lino azul claro de manga corta con una ovejita en el bolsillo."}},
{id:"ai-wool-sweater",file:"photos/ai-wool-sweater.webp",w:900,h:900,fibre:"wool",label:"100% wool",
 alt:{en:"A cream chunky knitted wool sweater.",es:"Un jersey de lana de punto grueso color crema."}},
{id:"ai-cotton-tee",file:"photos/ai-cotton-tee.webp",w:900,h:900,fibre:"cotton",label:"100% cotton",
 alt:{en:"A plain white cotton T-shirt with a round neck.",es:"Una camiseta de algodón blanca y lisa, de cuello redondo."}}
];

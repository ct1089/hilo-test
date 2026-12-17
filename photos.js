/* Real photos of cloth, saved in the app, so they work without internet.
   Every photo has a free licence and comes from Wikimedia Commons. Who made it and the licence are in photos/CREDITS.md and in Learn.
   fibre: the fibre that the maker of the photo names. Empty when the source does not say it: then general is true,
   and Hilo shows the photo only as a general picture, never as "this is linen".
   use: where the photo is shown. fabric = the fabric page.
   hilo-31: the six museum photos (shirts and trousers from about 1810 to 1940) are gone (founder: "change the real photos of clothes").
   The photos of where each fibre comes from are in origins.js.
   hilo-38 (Manager, founder: real photos everywhere possible): CC BY-SA is allowed too, for photos shown unchanged
   (only cropped to 4:3 and made smaller). Still: no faces, no brands or logos, credit in Learn.
   hilo-39 (Manager): "Public domain" is allowed too (as free as CC0). Its licence link is then the Commons file page,
   and the author and source are still credited in Learn. */
window.HILO_PHOTOS=[
{id:"silk-cloth",file:"photos/silk-cloth.webp",w:760,h:568,fibre:"silk",use:["fabric","closeup"],general:false,
 alt:{en:"Folded dupioni silk cloth in many colours.",es:"Tela de seda dupión doblada, en muchos colores."},
 author:"Smriti tripathi",licence:"CC BY 3.0",licenceUrl:"https://creativecommons.org/licenses/by/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Indian-dupioni-silk-fabrics.JPG",title:"Indian-dupioni-silk-fabrics"},
{id:"cotton-cloth",file:"photos/cotton-cloth.webp",w:640,h:480,fibre:"cotton",use:["fabric","closeup"],general:false,
 alt:{en:"Undyed cotton denim up close: a broken twill weave.",es:"Tela vaquera de algodón sin teñir, de cerca: un tejido de sarga quebrada."},
 author:"Olgierd Rudak",licence:"CC BY-SA 4.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/4.0/",
 page:"https://commons.wikimedia.org/wiki/File:Undyed_denim_cotton_broken_twill.jpg",title:"Undyed denim cotton broken twill"},
{id:"linen-cloth",file:"photos/linen-cloth.webp",w:640,h:480,fibre:"linen",use:["fabric","closeup"],general:false,
 alt:{en:"An old hand-woven linen towel up close.",es:"Una toalla antigua de lino tejida a mano, de cerca."},
 author:"Gordana Adamovic-Mladenovic",licence:"CC BY 2.0",licenceUrl:"https://creativecommons.org/licenses/by/2.0/",
 page:"https://commons.wikimedia.org/wiki/File:Linen,_Texture_(2242358989).jpg",title:"Linen, Texture (2242358989)"},
{id:"wool-cloth",file:"photos/wool-cloth.webp",w:640,h:480,fibre:"wool",use:["fabric","closeup"],general:false,
 alt:{en:"Blue wool cloth up close.",es:"Tela de lana azul, de cerca."},
 author:"M0tty",licence:"CC BY-SA 3.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Blue_wool_texture.jpg",title:"Blue wool texture"},
{id:"viscose-cloth",file:"photos/viscose-cloth.webp",w:640,h:480,fibre:"viscose",use:["fabric","closeup"],general:false,
 alt:{en:"Pink rayon (viscose) cloth up close, folded to show how it falls.",es:"Tela de rayón (viscosa) rosa, de cerca, doblada para mostrar cómo cae."},
 author:"Arkirkland",licence:"CC0",licenceUrl:"https://creativecommons.org/publicdomain/zero/1.0/",
 page:"https://commons.wikimedia.org/wiki/File:Rayon_sample.jpg",title:"Rayon sample"},
];
/* hilo-43 (founder: "every clothes with real clothes"): the three garment pictures made with AI (HILO_AI_PICS) are gone from the app.
   Home and Compare show real photos only: a garment from a shop or brand on this computer, or the stand-ins below. */
/* hilo-32 (Manager, founder): real photos of plain garments for Compare, now for every fibre.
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

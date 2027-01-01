/* Real photos of cloth, saved in the app, so they work without internet.
   Every photo has a free licence and comes from Wikimedia Commons. Who made it and the licence are in photos/CREDITS.md and in Learn.
   fibre: the fibre that the maker of the photo names. Empty when the source does not say it: then general is true,
   and Cotla shows the photo only as a general picture, never as "this is linen".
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
/* hilo-46 (Tester audit, founder: "everything has to be real clothes"): more real close-ups, one per fibre, never shared between fibres.
   Yarn photos and the mattress cloth are "fabric" only, so the "cloth up close" window does not call them cloth of a garment. */
{id:"hemp-cloth",file:"photos/hemp-cloth.webp",w:1080,h:810,fibre:"hemp",use:["fabric","closeup"],general:false,
 alt:{en:"Grey hemp cloth up close.",es:"Tela de cáñamo gris, de cerca.",fr:"Du tissu de chanvre gris, de près."},
 author:"Gaurav Dhwaj Khadka",licence:"CC BY-SA 3.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Hemp_fabric.jpg",title:"Hemp fabric"},
{id:"merino-cloth",file:"photos/merino-cloth.webp",w:1080,h:810,fibre:"merino",use:["fabric","closeup"],general:false,
 alt:{en:"Merino wool knit in two colours, up close, with drops of water on it.",es:"Punto de lana merino de dos colores, de cerca, con gotas de agua.",fr:"Du tricot de laine mérinos de deux couleurs, de près, avec des gouttes d’eau."},
 author:"David McClenaghan, CSIRO",licence:"CC BY 3.0",licenceUrl:"https://creativecommons.org/licenses/by/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_11508_Quickdry_merino_wollen_fabric.jpg",title:"CSIRO ScienceImage 11508 Quickdry merino wollen fabric"},
{id:"acetate-cloth",file:"photos/acetate-cloth.webp",w:1080,h:809,fibre:"acetate",use:["fabric","closeup"],general:false,
 alt:{en:"Shiny dark blue acetate cloth of a museum dress, up close.",es:"Tela de acetato azul oscuro y brillante de un vestido de museo, de cerca.",fr:"Du tissu d'acétate bleu foncé et brillant d'une robe de musée, de près."},
 author:"Daderot",licence:"CC0",licenceUrl:"https://creativecommons.org/publicdomain/zero/1.0/",
 page:"https://commons.wikimedia.org/wiki/File:Close_up_of_acetate_fabric_-_Strapless_dress_by_Laura_Ashley.jpg",title:"Close up of acetate fabric"},
{id:"poly-cloth",file:"photos/garments/g-poly-shirt.webp",w:720,h:560,fibre:"polyester",use:["fabric","closeup"],general:false,
 alt:{en:"A 100% polyester shirt up close.",es:"Una camisa de 100% poliéster, de cerca.",fr:"Une chemise 100% polyester, de près."},
 author:"Damieng, English Wikipedia",licence:"CC BY-SA 3.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Polyester_Shirt,_close-up.jpg",title:"Polyester Shirt, close-up"},
{id:"pp-cloth",file:"photos/pp-cloth.webp",w:1080,h:810,fibre:"polypropylene",use:["fabric"],general:false,
 alt:{en:"Woven polypropylene raffia cloth in many colours, up close.",es:"Tela tejida de rafia de polipropileno en muchos colores, de cerca.",fr:"Du tissu tissé en raphia de polypropylène de plusieurs couleurs, de près."},
 author:"Wovenplacemat",licence:"CC BY-SA 4.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/4.0/",
 page:"https://commons.wikimedia.org/wiki/File:Pp_raffia_fabric.jpg",title:"Pp raffia fabric"},
{id:"lyocell-cloth",file:"photos/lyocell-cloth.webp",w:640,h:480,fibre:"lyocell",use:["fabric"],general:false,
 alt:{en:"Quilted mattress cover cloth made with lyocell fibres, up close.",es:"Tela acolchada de una funda de colchón hecha con fibras de lyocell, de cerca.",fr:"Du tissu matelassé d'une housse de matelas faite avec des fibres de lyocell, de près."},
 author:"Dobrozhinetsky",licence:"CC BY-SA 3.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/3.0/",
 page:"https://commons.wikimedia.org/wiki/File:Lyocell_Vital_fabric.jpg",title:"Lyocell Vital fabric"},
{id:"acrylic-stash",file:"photos/acrylic-stash.webp",w:1024,h:768,fibre:"acrylic",use:["fabric"],form:"yarn",general:false,
 alt:{en:"Balls of acrylic yarn in many colours in a box.",es:"Ovillos de hilo acrílico de muchos colores en una caja.",fr:"Des pelotes de fil acrylique de plusieurs couleurs dans une boîte."},
 author:"distelfliege",licence:"CC BY 2.0",licenceUrl:"https://creativecommons.org/licenses/by/2.0/",
 page:"https://commons.wikimedia.org/wiki/File:Acrylic_stash_-1_(12115250915).jpg",title:"Acrylic stash -1"},
{id:"elastane-yarn",file:"photos/elastane-yarn.webp",w:1080,h:810,fibre:"elastane",use:["fabric"],form:"yarn",general:false,
 alt:{en:"A spool of white elastane (spandex) yarn up close.",es:"Una bobina de hilo blanco de elastano (spandex), de cerca.",fr:"Une bobine de fil blanc d'élasthanne (spandex), de près."},
 author:"RAJIVVASUDEV",licence:"CC BY-SA 4.0",licenceUrl:"https://creativecommons.org/licenses/by-sa/4.0/",
 page:"https://commons.wikimedia.org/wiki/File:A_coarse_spandex_yarn.jpg",title:"A coarse spandex yarn"},
];
/* hilo-43: the AI pictures are gone. hilo-46 (founder: "everything has to be real clothes"): the three Unsplash stand-ins are gone too.
   Real garment photos are in garments.js (HILO_GARMENTS). */

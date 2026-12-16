/* Hilo: the shops. Only data here. The rules that decide what is shown are in hilo.js (look for "Shops").

   NEVER write a real shop in this file before it has given its permission in writing. Everybody can read this file.
   So also no names of people, no e-mail addresses and no phone numbers here.

   An example shop has example:true. It is always shown with the words "Example shop".
   Its garments are of natural fibres too. They have no certificate, and the screen says: a real shop must show its certificate here.
   Never write an invented certificate or number here.

   A real shop looks like this (without example:true):
   {name:"...",                      the name of the shop
    link:"https://...",              its website
    sells:"Clothes",                 a few words
    permission:"yes",                exactly "yes". With any other word, or without it, the shop stays hidden
    date:"2027-01-31",               the day of the permission: year-month-day
    proof:"...",                     where the written permission is kept, such as "folder Permissions, letter 1"
    garments:[
     {shape:"tee",                   sweater, polo, tee or trousers
      name:"...",
      composition:"100% linen",      exactly as the shop states it. More parts: "Outer: 100% wool\nLining: 100% silk"
      notStated:["Waistband"],       parts the shop says nothing about, or leave this line out
      certificate:"GOTS",            the full name, exactly as the shop states it, such as "OEKO-TEX STANDARD 100". Only "OEKO-TEX" is not enough: ask the shop
      covers:"garment",              what the certificate covers, as the shop states it: garment, fabric, yarn or fibre. Not stated? Leave this line out, do not guess
      source:"https://...",          the page where the shop states the fabric and the certificate
      price:"49.95 euro",            the public price
      link:"https://...",            the page of the product
      photo:"shops/linen-tee.jpg"}   a file in this folder, only with permission. Never a photo from another website
    ]}

   A garment of a real shop is only shown when the composition adds up to 100%, every fibre is natural (from a plant or
   an animal) and there is a certificate and a source.
   The certificate must be about the garment or its fabric, and its name must be in the list KNOWN in hilo.js. So "n/a" or "B Corp" does not count,
   and a short name such as "OEKO-TEX", "bluesign" or "IVN" does not either: ask the shop for the full certificate name. A certificate does not prove that a fibre is natural or organic. */
window.HILO_SHOPS=[
 {example:true,name:"Linen house",sells:"Clothes, bedroom",cloth:"100% linen",garments:[
  {shape:"tee",name:"Linen T-shirt",composition:"100% linen"},
  {shape:"trousers",name:"Linen trousers",composition:"100% linen"}]},
 {example:true,name:"Wool house",sells:"Clothes",cloth:"85% wool, 15% cashmere",garments:[
  {shape:"sweater",name:"Wool sweater",composition:"85% wool, 15% cashmere"},
  {shape:"polo",name:"Merino polo",composition:"100% merino wool"}]},
 {example:true,name:"Cotton house",sells:"Clothes, bedroom",cloth:"100% cotton",garments:[
  {shape:"tee",name:"Cotton T-shirt",composition:"100% cotton"},
  {shape:"polo",name:"Cotton polo",composition:"100% cotton"}]},
 {example:true,name:"Hemp house",sells:"Clothes",cloth:"55% hemp, 45% cotton",garments:[
  {shape:"trousers",name:"Hemp trousers",composition:"55% hemp, 45% cotton"},
  {shape:"tee",name:"Hemp T-shirt",composition:"55% hemp, 45% cotton"}]},
 {example:true,name:"Silk house",sells:"Clothes, bedroom",cloth:"70% silk, 30% wool",garments:[
  {shape:"sweater",name:"Silk and wool knit",composition:"70% silk, 30% wool"},
  {shape:"tee",name:"Silk top",composition:"100% silk"}]}
];

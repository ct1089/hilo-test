# Cotla: how it works

**Helper files:** `Start Hilo.command`, `Start Hilo for phone.command` and `all-screens.html` are in the `tools` folder next to `app`, not in `app`, so they never go online with the app.

**Open it:** double-click `tools/Start Hilo.command`. Cotla opens in your browser. Close the black window to stop. Opening `index.html` directly also works, but then photos cannot be read and you type the label.

**On your phone:** double-click `tools/Start Hilo for phone.command`. A page opens with a square code. Use the same Wi-Fi and point the phone camera at it. This way you take a photo with the phone's own camera. The camera inside Cotla and opening without internet need a secure web address, so they do not work this way.

**Languages:** English first. `Español` at the top left switches, and Cotla remembers it on that device.

| File | What it does |
| --- | --- |
| `index.html` | The empty page that loads the rest |
| `hilo.css` | How it looks. The main colours are in the first lines |
| `hilo.js` | All screens and buttons. `THREAD` holds the colour of each fibre |
| `content.js` | Fabric facts with sources. A copy of `content/content.js`; change that one, then copy it here |
| `new-fibres.js` | Nine more fabrics, such as alpaca and recycled wool. A copy of `content/new-fibres.js`, with at the end the lines that add them to the list |
| `eu-fibres.js` | 17 more fibre names from the EU list (Annex I), such as acetate, cupro, yak and jute. Facts from `content/brands/fibres.md` |
| `shops.js` | The shops. Only data. See "Add a shop" below |
| `es.js` | All Spanish texts. When you change an English text, change it here too |
| `label.js` | Understands text such as "60% cotton, 40% polyester" |
| `lines.js` | Finds the small label in a photo, turns it upright and pulls its lines straight |
| `photo.js` | Cleans up the photo and reads the letters |
| `reader/` | The letter reader, Tesseract (free, Apache 2.0 licence) |
| `sw.js` | Lets Cotla open without internet. Raise the number in `NAME` after every change |
| `../tools/all-screens.html` | All screens side by side, to check the design (in the tools folder, not in app) |

**Rules built in**
- The app never shows a result from a photo before the person has checked the words.
- A label must add up to 99 to 101%. Lining and outer fabric are never added together.
- Photos are read on the device. They are not sent or saved.
- Saved garments stay in that one browser.
- Shops are examples until a real shop agrees in writing. The example garments are of natural fibres, have no certificate, and say: "Example. A real shop must show its certificate here."
- A garment of a real shop is shown only when its composition adds up to 100%, every fibre is natural, and the shop names a certificate about the garment or its fabric that is in the list `KNOWN` in `hilo.js`. "n/a", "none stated", "GOTS pending" and B Corp (about the company) do not count. A short name such as "OEKO-TEX", "bluesign" or "IVN" does not count either: the full name is needed, such as "OEKO-TEX STANDARD 100". Viscose, modal, lyocell and recycled polyester are not natural.
- "Silk touch", "linen look", "cotton feel" and "wool blend" are never read as silk, linen, cotton or wool.
- "Except trim" stays in the words, also from a photo.
- When a part is not stated, such as an elastic waist, Cotla says so.
- When Cotla can read the fabric but not the number, it writes `?%` and asks you to fill it in. It never guesses the number.
- A fabric without a percentage, or an empty lining, is never dropped: the app asks for it.
- Back, also the browser's own button, goes one screen back.
- A reload (or the browser's refresh button) starts Cotla fresh: the sheep intro plays again, then Home. The last screen, a typed label and the Compare texts are not brought back. Likes, history, saved garments, the language, the free-scan count and "Hide the sheep" stay (hilo-33, the founder's choice).

**Checked on 14 December 2026, by the maker, with the version before this one (hilo-8):** all screens at 390 and 320 wide, also with text twice as large; saving, the picture, Back and reload. Two real label photos (wool and silk) and eight made-up labels were read, both in the OpenBot browser and in Safari's engine. Seven made-up shop tags such as "100% QUALITY / COTTON CLUB", each at three angles, gave no answer or the "We are not sure about this one" warning.

**Spanish, checked the same day:** all ten screens, 253 labels translated and read back without a change, the error questions, saving and comparing, at 320, 360 and 390 wide. Two made-up labels were read from a photo through the Wi-Fi address, on the Mac.

**Add a shop (`shops.js`)**
1. First get written permission. Without it, write nothing in the file: everybody can read it.
2. Copy the form at the top of `shops.js` and fill it in. Give the composition and the certificate exactly as the shop states them, with the page where they are stated. Ask the shop for the full certificate name, such as "OEKO-TEX STANDARD 100", and what it covers: `garment`, `fabric`, `yarn` or `fibre` (the line `covers`). Does the shop not say what it covers? Leave that line out: Cotla then says that the shop does not state it. Never guess.
3. Open Cotla, tap Shops and look. If the shop does not appear, a required line is missing, a fibre is not natural, or Cotla does not know the certificate, for example because the name is not complete. Check a new certificate at its own website before you add it to `KNOWN`.
4. Raise the number in `NAME` in `sw.js`.

A certificate does not prove that a fibre is natural or organic. Cotla shows its name and what the shop says it covers: no logo and no score. It checks the name only, not whether the certificate is real.

**Photo reading, checked on 14 December 2026 (hilo-10):** 26 real garment labels from `tests/real-labels`, in the OpenBot browser on this Mac.

| Same 26 labels | Label close and upright | Photo as taken |
| --- | --- | --- |
| Read right and sure | 12 | 14 |
| Read right, but "not sure" | 2 | 0 |
| Only the fabric, number left open | 8 | 3 |
| Nothing read | 4 | 9 |
| Wrong and sure | 0 | 0 |

A slow or busy device reads less within 15 seconds, so one or two labels can differ between runs. With the same words from the photo, hilo-9 and hilo-10 gave the same answer for all 26 labels.

- In one photo as taken (95% organic cotton) the word "organic" was lost. The fibre and the numbers were right.
- The reader was improved with these same labels, so expect less with new ones. Five labels kept apart until the end: 2 right and sure, 1 right but "not sure", 2 not read.
- 141 other photos gave no wrong fabric (checked with hilo-9).
- Hard for the reader: thin or woven letters, faded print, folds, a label that is small in the photo, and labels with many languages.
- The same labels in Safari's engine on this Mac, close and upright: 12 right and sure, 1 right but "not sure", 0 wrong and sure. It is slower there. With hilo-9, a number was once wrong (22% instead of 2% elastane), shown as "not sure".
- Reading stops after about 15 seconds. The person can then type the label.

**Opening without internet:** with the server off, the saved copy opened Cotla and gave a result. The OpenBot browser removes saved copies on every second page load, also for a tiny unrelated page, so it cannot show whether the copy stays. Check that in the Safari app.

**Not checked:** a real phone, a real phone camera, a spoken screen reader, and labels in other languages than English from a photo. `tests/` has the reports of Tester.

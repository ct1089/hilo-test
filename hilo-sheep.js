/* Hilo sheep animations: opening animation + walking guide.
   Plain JavaScript, no libraries, works offline. Draft: the mascot is not final until the founder approves.
   HiloSheep.intro(el, {onDone})            full-screen opening animation (5.6 s), style D (approved)
   HiloSheep.mount(el, {color, face})       guide sheep; returns {pose(name), walk(on), render(t), destroy()}
   Poses: idle, point, happy, think, unsure, wave, surprised */
(function (g) {
  'use strict';
  var RIG = `<defs><mask id='{ID}b' maskUnits='userSpaceOnUse' x='-200' y='-300' width='1400' height='1300'><rect x='-200' y='-300' width='1400' height='1300' fill='#fff'/><circle cx='690' cy='176' r='80' fill='#000'/><path d='M590 20L800 20L768 118L700 96L600 110Z' fill='#000'/><path d='M668.0 112.0C677.0 98.0 697.0 96.0 712.0 96.0C727.0 96.0 744.0 102.7 758.0 112.0C772.0 121.3 784.0 138.0 796.0 152.0C808.0 166.0 821.0 183.3 830.0 196.0C839.0 208.7 847.3 218.0 850.0 228.0C852.7 238.0 851.0 249.0 846.0 256.0C841.0 263.0 830.0 268.0 820.0 270.0C810.0 272.0 797.3 269.3 786.0 268.0C774.7 266.7 763.7 265.0 752.0 262.0C740.3 259.0 727.3 256.0 716.0 250.0C704.7 244.0 693.7 237.7 684.0 226.0C674.3 214.3 660.7 199.0 658.0 180.0C655.3 161.0 659.0 126.0 668.0 112.0Z' fill='#000' stroke='#000' stroke-width='18' stroke-linejoin='round'/><path d='M640.0 236.0C632.7 233.3 617.3 235.7 606.0 240.0C594.7 244.3 579.7 254.7 572.0 262.0C564.3 269.3 558.0 279.7 560.0 284.0C562.0 288.3 573.7 289.3 584.0 288.0C594.3 286.7 611.0 281.3 622.0 276.0C633.0 270.7 647.0 262.7 650.0 256.0C653.0 249.3 647.3 238.7 640.0 236.0Z' fill='#000' stroke='#000' stroke-width='16' stroke-linejoin='round'/></mask><mask id='{ID}h' maskUnits='userSpaceOnUse' x='-200' y='-300' width='1400' height='1300'><rect x='-200' y='-300' width='1400' height='1300' fill='#fff'/><circle cx='690' cy='176' r='80' fill='#000'/><path d='M590 20L800 20L768 118L700 96L600 110Z' fill='#000'/><path d='M690 176L780 20L868 112Z' fill='#000'/><path d='M640.0 236.0C632.7 233.3 617.3 235.7 606.0 240.0C594.7 244.3 579.7 254.7 572.0 262.0C564.3 269.3 558.0 279.7 560.0 284.0C562.0 288.3 573.7 289.3 584.0 288.0C594.3 286.7 611.0 281.3 622.0 276.0C633.0 270.7 647.0 262.7 650.0 256.0C653.0 249.3 647.3 238.7 640.0 236.0Z' fill='#000' stroke='#000' stroke-width='14' stroke-linejoin='round'/></mask></defs><ellipse class='hs-shadow' cx='430' cy='694' rx='250' ry='11' fill='{H}'/><g class='hs-root'><g class='hs-l1' fill='{S}'><path d='M300.0 440.0C288.9 448.6 311.1 484.3 312.0 500.0C312.9 515.7 308.0 537.1 306.0 550.0C304.0 562.9 298.3 575.7 298.0 590.0C297.7 604.3 304.0 635.7 304.0 650.0C304.0 664.3 293.1 684.3 298.0 690.0C302.9 695.7 333.1 695.0 338.0 690.0C342.9 685.0 332.6 669.3 332.0 655.0C331.4 640.7 331.1 606.4 334.0 590.0C336.9 573.6 345.4 555.7 352.0 540.0C358.6 524.3 374.6 494.3 380.0 480.0C385.4 465.7 401.4 445.7 390.0 440.0C378.6 434.3 311.1 431.4 300.0 440.0Z'/><circle cx='318' cy='514' r='26'/><circle cx='350' cy='508' r='26'/></g><g class='hs-l2' fill='{S}'><path d='M510.0 440.0C501.1 450.0 524.6 491.4 528.0 510.0C531.4 528.6 533.4 550.0 534.0 570.0C534.6 590.0 533.1 632.9 532.0 650.0C530.9 667.1 521.1 684.3 526.0 690.0C530.9 695.7 561.1 695.4 566.0 690.0C570.9 684.6 560.3 669.1 560.0 652.0C559.7 634.9 561.4 590.3 564.0 570.0C566.6 549.7 574.3 528.6 578.0 510.0C581.7 491.4 599.7 450.0 590.0 440.0C580.3 430.0 518.9 430.0 510.0 440.0Z'/><circle cx='538' cy='520' r='26'/><circle cx='570' cy='520' r='26'/></g><g mask='url(#{ID}b)' fill='{C}'><path d='M640.0 150.0C620.3 157.5 594.5 185.3 572.0 205.0C549.5 224.7 533.7 255.2 505.0 268.0C476.3 280.8 435.8 280.7 400.0 282.0C364.2 283.3 321.3 273.0 290.0 276.0C258.7 279.0 231.0 285.0 212.0 300.0C193.0 315.0 178.0 341.7 176.0 366.0C174.0 390.3 181.0 427.3 200.0 446.0C219.0 464.7 255.0 470.7 290.0 478.0C325.0 485.3 371.7 488.7 410.0 490.0C448.3 491.3 485.0 492.3 520.0 486.0C555.0 479.7 593.0 468.8 620.0 452.0C647.0 435.2 666.7 410.3 682.0 385.0C697.3 359.7 706.5 328.3 712.0 300.0C717.5 271.7 718.7 238.3 715.0 215.0C711.3 191.7 702.5 170.8 690.0 160.0C677.5 149.2 659.7 142.5 640.0 150.0Z'/><circle cx='136' cy='296' r='42'/><circle cx='566' cy='214' r='46'/><circle cx='604' cy='186' r='38'/><circle cx='489' cy='261' r='54'/><circle cx='398' cy='270' r='48'/><circle cx='301' cy='264' r='56'/><circle cx='203' cy='292' r='50'/><circle cx='164' cy='387' r='54'/><circle cx='236' cy='447' r='48'/><circle cx='322' cy='465' r='56'/><circle cx='416' cy='472' r='50'/><circle cx='509' cy='470' r='54'/><circle cx='595' cy='445' r='48'/><circle cx='659' cy='387' r='56'/><circle cx='722' cy='312' r='50'/><path class='hs-fleece' d='M236 344A25 25 0 0 1 276 341A25 25 0 0 1 316 337A25 25 0 0 1 356 334A25 25 0 0 1 396 330A25 25 0 0 1 436 327A25 25 0 0 1 476 324A25 25 0 0 1 516 320A25 25 0 0 1 556 317A25 25 0 0 1 596 313M214 398A26 26 0 0 1 256 396A26 26 0 0 1 298 394A26 26 0 0 1 340 392A26 26 0 0 1 382 390A26 26 0 0 1 424 388A26 26 0 0 1 466 385A26 26 0 0 1 508 383A26 26 0 0 1 550 381A26 26 0 0 1 592 379A26 26 0 0 1 634 377M338 446A24 24 0 0 1 376 446A24 24 0 0 1 414 446A24 24 0 0 1 452 446A24 24 0 0 1 490 446A24 24 0 0 1 528 446A24 24 0 0 1 566 446' fill='none' stroke='{S}' stroke-width='10' stroke-linecap='round'/></g><g class='hs-l0' fill='{C}'><path d='M186.0 420.0C168.3 427.1 193.1 472.1 196.0 490.0C198.9 507.9 205.4 530.7 206.0 545.0C206.6 559.3 200.0 575.0 200.0 590.0C200.0 605.0 206.0 635.7 206.0 650.0C206.0 664.3 194.9 684.3 200.0 690.0C205.1 695.7 236.9 695.0 242.0 690.0C247.1 685.0 236.3 669.0 236.0 655.0C235.7 641.0 237.1 608.4 240.0 592.0C242.9 575.6 248.9 554.6 256.0 540.0C263.1 525.4 280.9 504.3 290.0 490.0C299.1 475.7 334.9 450.0 320.0 440.0C305.1 430.0 203.7 412.9 186.0 420.0Z'/><circle cx='214' cy='514' r='26'/><circle cx='248' cy='506' r='26'/></g><g class='hs-l3' fill='{C}'><path d='M584.0 430.0C572.0 447.1 601.7 490.0 606.0 510.0C610.3 530.0 612.9 550.0 614.0 570.0C615.1 590.0 614.9 632.9 614.0 650.0C613.1 667.1 602.9 684.3 608.0 690.0C613.1 695.7 645.0 695.4 650.0 690.0C655.0 684.6 643.6 669.1 643.0 652.0C642.4 634.9 643.3 591.7 646.0 570.0C648.7 548.3 655.7 525.7 662.0 500.0C668.3 474.3 701.1 400.0 690.0 390.0C678.9 380.0 596.0 412.9 584.0 430.0Z'/><circle cx='618' cy='524' r='26'/><circle cx='652' cy='512' r='26'/></g><g class='hs-head' fill='{C}'><path d='M668.0 112.0C677.0 98.0 697.0 96.0 712.0 96.0C727.0 96.0 744.0 102.7 758.0 112.0C772.0 121.3 784.0 138.0 796.0 152.0C808.0 166.0 821.0 183.3 830.0 196.0C839.0 208.7 847.3 218.0 850.0 228.0C852.7 238.0 851.0 249.0 846.0 256.0C841.0 263.0 830.0 268.0 820.0 270.0C810.0 272.0 797.3 269.3 786.0 268.0C774.7 266.7 763.7 265.0 752.0 262.0C740.3 259.0 727.3 256.0 716.0 250.0C704.7 244.0 693.7 237.7 684.0 226.0C674.3 214.3 660.7 199.0 658.0 180.0C655.3 161.0 659.0 126.0 668.0 112.0Z' mask='url(#{ID}h)'/><g class='hs-tuft'><circle cx='664' cy='112' r='30'/><circle cx='694' cy='86' r='36'/><circle cx='734' cy='74' r='38'/><circle cx='772' cy='90' r='32'/><circle cx='798' cy='118' r='24'/><circle cx='648' cy='146' r='24'/></g><path class='hs-horn' d='M754.7 139.3L752.2 135.7L749.4 132.1L746.4 128.8L743.2 125.6L739.8 122.7L736.3 120.0L732.7 117.5L728.9 115.3L725.0 113.3L721.0 111.6L717.0 110.1L712.9 108.9L708.7 108.0L704.5 107.3L700.3 106.9L696.1 106.8L692.0 106.9L687.9 107.2L683.8 107.9L679.8 108.8L675.8 109.9L672.0 111.2L668.3 112.8L664.7 114.6L661.2 116.7L657.9 118.9L654.8 121.3L651.8 123.9L649.0 126.6L646.4 129.5L643.9 132.6L641.7 135.7L639.7 139.0L637.9 142.4L636.3 145.9L634.9 149.4L633.8 153.0L632.9 156.7L632.2 160.3L631.7 164.0L631.4 167.7L631.4 171.4L631.6 175.0L632.0 178.6L632.7 182.2L633.5 185.7L634.5 189.1L635.8 192.4L637.2 195.6L638.8 198.7L640.6 201.6L642.5 204.4L644.6 207.1L646.8 209.7L649.2 212.0L651.7 214.2L654.3 216.3L657.0 218.1L659.8 219.8L662.7 221.3L665.6 222.6L668.6 223.7L671.6 224.6L674.7 225.2L677.7 225.8L680.8 226.1L683.8 226.2L686.9 226.1L689.9 225.8L692.9 225.4L695.8 224.7L698.6 223.9L701.4 222.9L704.0 221.8L706.6 220.5L709.1 219.0L711.5 217.4L713.7 215.7L715.9 213.8L717.8 211.9L719.7 209.8L721.4 207.6L723.0 205.4L724.4 203.0L725.6 200.7L726.7 198.2L727.6 195.7L728.4 193.2L729.0 190.7L729.5 188.1L729.8 185.5L729.9 183.0L729.9 180.5L729.7 178.0L729.4 175.5L728.9 173.1L728.3 170.7L727.6 168.4L726.7 166.2L725.7 164.1L724.6 162.0L723.3 160.0L722.0 158.2L720.6 156.4L719.0 154.8L717.4 153.2L715.8 151.8L714.0 150.5L712.2 149.4L710.3 148.4L708.4 147.4L706.5 146.7L704.6 146.0L702.6 145.5L700.6 145.2L698.6 144.9L696.7 144.8L694.7 144.8L692.8 144.9L690.9 145.2L689.1 145.6L687.3 146.1L685.5 146.6L683.9 147.3L682.2 148.1L680.7 149.0L679.2 150.0L677.9 151.1L676.6 152.2L675.4 153.4L674.3 154.6L673.2 155.9L672.3 157.3L671.5 158.7L670.8 160.1L670.1 161.5L669.6 163.0L669.2 164.5L668.9 166.0L668.7 167.4L668.5 168.9L668.5 170.3L668.6 171.8L668.7 173.2L668.9 174.5L669.3 175.9L669.7 177.1L670.1 178.4L670.7 179.5L671.3 180.7L671.9 181.7L672.7 182.7L673.5 183.6L674.3 184.5L675.1 185.3L676.0 186.0L677.0 186.6L677.9 187.2L678.9 187.6L679.8 188.0L681.4 184.3L680.6 184.0L679.9 183.6L679.2 183.2L678.6 182.7L677.9 182.1L677.3 181.5L676.7 180.8L676.1 180.1L675.6 179.3L675.1 178.5L674.7 177.6L674.3 176.7L674.0 175.7L673.7 174.7L673.5 173.7L673.4 172.6L673.3 171.5L673.3 170.4L673.3 169.2L673.5 168.1L673.7 166.9L674.0 165.8L674.4 164.6L674.8 163.5L675.3 162.3L676.0 161.2L676.6 160.1L677.4 159.1L678.3 158.1L679.2 157.1L680.2 156.2L681.2 155.3L682.4 154.5L683.5 153.7L684.8 153.1L686.1 152.4L687.5 151.9L688.9 151.5L690.3 151.1L691.8 150.9L693.3 150.7L694.9 150.6L696.4 150.7L698.0 150.8L699.6 151.0L701.2 151.4L702.8 151.8L704.4 152.4L705.9 153.0L707.4 153.8L708.9 154.7L710.4 155.7L711.8 156.8L713.2 157.9L714.4 159.2L715.7 160.6L716.8 162.1L717.9 163.6L718.9 165.3L719.8 167.0L720.6 168.8L721.2 170.6L721.8 172.6L722.3 174.5L722.6 176.5L722.9 178.6L723.0 180.7L722.9 182.8L722.8 184.9L722.5 187.0L722.1 189.1L721.5 191.3L720.8 193.3L720.0 195.4L719.1 197.4L718.0 199.4L716.8 201.3L715.5 203.2L714.0 205.0L712.4 206.7L710.8 208.3L709.0 209.8L707.1 211.2L705.1 212.5L703.0 213.7L700.8 214.7L698.6 215.6L696.3 216.4L693.9 217.0L691.5 217.5L689.0 217.9L686.5 218.1L683.9 218.1L681.4 218.0L678.8 217.7L676.3 217.2L673.7 216.6L671.2 215.8L668.7 214.9L666.3 213.7L663.9 212.5L661.6 211.0L659.4 209.4L657.2 207.7L655.1 205.8L653.2 203.8L651.3 201.6L649.6 199.3L648.0 196.9L646.5 194.4L645.2 191.8L644.0 189.1L643.0 186.2L642.2 183.3L641.5 180.4L641.0 177.4L640.7 174.3L640.6 171.2L640.6 168.1L640.9 165.0L641.3 161.8L642.0 158.7L642.8 155.7L643.8 152.6L645.0 149.6L646.4 146.7L647.9 143.8L649.7 141.1L651.6 138.4L653.7 135.8L656.0 133.4L658.4 131.1L660.9 128.9L663.6 126.9L666.4 125.1L669.4 123.4L672.5 121.9L675.6 120.6L678.9 119.5L682.2 118.6L685.6 117.9L689.0 117.4L692.5 117.1L696.1 117.1L699.6 117.2L703.1 117.6L706.7 118.2L710.2 119.0L713.7 120.1L717.1 121.4L720.4 122.9L723.7 124.6L726.9 126.5L730.0 128.6L732.9 131.0L735.8 133.5L738.5 136.2L741.0 139.1L743.4 142.2L745.7 145.6Z' fill='{G}'/><path d='M640.0 236.0C632.7 233.3 617.3 235.7 606.0 240.0C594.7 244.3 579.7 254.7 572.0 262.0C564.3 269.3 558.0 279.7 560.0 284.0C562.0 288.3 573.7 289.3 584.0 288.0C594.3 286.7 611.0 281.3 622.0 276.0C633.0 270.7 647.0 262.7 650.0 256.0C653.0 249.3 647.3 238.7 640.0 236.0Z'/><g fill='{F}' stroke='{F}' stroke-linecap='round' stroke-linejoin='round'><ellipse class='hs-eye' cx='792' cy='172' rx='10' ry='7.5' stroke='none'/><path class='hs-heye' d='M782 176Q792 166 802 176' fill='none' stroke-width='4'/><circle class='hs-glint' cx='795.5' cy='169.5' r='2.3' fill='{C}' stroke='none'/><circle class='hs-pupil' cx='794' cy='173' r='3' fill='{C}' stroke='none'/><path class='hs-m-smile' d='M817 251Q827 257 837 251' fill='none' stroke-width='3' opacity='.75'/><ellipse class='hs-m-o' cx='829' cy='254' rx='5' ry='7' stroke='none'/><path class='hs-m-worry' d='M806 258Q813 249 820 258Q827 267 834 258Q840 250 845 256' fill='none' stroke-width='4'/><path class='hs-m-flat' d='M818 254L836 252' fill='none' stroke-width='3.5'/></g></g></g><g class='hs-think' fill='{G}'><circle cx='852' cy='62' r='10'/><circle cx='888' cy='20' r='14'/><circle cx='936' cy='-32' r='19'/></g><g class='hs-q' fill='none' stroke='{G}' stroke-width='13' stroke-linecap='round'><path d='M872 -96C872 -122 912 -126 916 -100C919 -80 894 -76 894 -52'/><circle cx='894' cy='-24' r='3' fill='{G}'/></g>`;
  var WORD = `<path fill='#FAF9F6' transform='translate(494.10 1000.00) scale(0.2)' d='M609 -674L609 -16L691 -8L691 -0L445 -0L445 -8L532 -16L532 -355L199 -355L199 -16L286 -8L286 -0L40 -0L40 -8L122 -16L122 -674L40 -682L40 -690L286 -690L286 -682L199 -674L199 -371L532 -371L532 -674L445 -682L445 -690L691 -690L691 -682Z'/>
<path fill='#FAF9F6' transform='translate(686.30 1000.00) scale(0.2)' d='M40 -690L281 -690L281 -682L199 -674L199 -16L281 -8L281 -0L40 -0L40 -8L122 -16L122 -674L40 -682Z'/>
<path fill='#FAF9F6' transform='translate(796.50 1000.00) scale(0.2)' d='M122 -16L40 -8L40 -0L530 -0L555 -218L543 -220L475 -49C469 -34.3333 462.333 -24.5 455 -19.5C447.667 -14.5 436 -12 420 -12L199 -12L199 -674L286 -682L286 -690L40 -690L40 -682L122 -674Z'/>
<path fill='#FAF9F6' transform='translate(959.10 1000.00) scale(0.2)' d='M367 -706C425 -706 478.166 -690 526.5 -658C574.834 -626 612.833 -582.5 640.5 -527.5C668.167 -472.5 682 -411.667 682 -345C682 -278.333 668.167 -217.5 640.5 -162.5C612.833 -107.5 574.834 -64.0002 526.5 -32C478.166 0.00016 425 16 367 16C309 16 255.834 0.00016 207.5 -32C159.166 -64.0002 121.167 -107.5 93.5 -162.5C65.8332 -217.5 52 -278.333 52 -345C52 -411.667 65.8332 -472.5 93.5 -527.5C121.167 -582.5 159.166 -626 207.5 -658C255.834 -690 309 -706 367 -706ZM148 -345C148 -233.666 167 -147.834 205 -87.5C243 -27.1664 297 3 367 3C437 3 491 -27.1664 529 -87.5C567 -147.834 586 -233.666 586 -345C586 -456.334 567 -542.333 529 -603C491 -663.667 437 -694 367 -694C297 -694 243 -663.667 205 -603C167 -542.333 148 -456.334 148 -345Z'/>`;
  var NAVY = '#14203A', PAPER = '#FAF9F6', GOLD = '#DCC594';
  var PIV = [[250, 450], [345, 450], [550, 450], [630, 430]]; // hip pivots: hind near, hind far, front far, front near
  var PI = Math.PI;
  function cl(v, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return Math.max(a, Math.min(b, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function out(v) { v = cl(v); return 1 - Math.pow(1 - v, 3); }
  function P(t, a, b) { return cl((t - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function mix(a, b, k) { var x = rgb(a), y = rgb(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(lerp(v, y[i], k)).toString(16)).slice(-2); }).join(''); }
  function dark(h) { var c = rgb(h); return c[0] * .3 + c[1] * .59 + c[2] * .11 < 128; }
  function reduced() { return !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function now() { return (g.performance ? g.performance.now() : Date.now()) / 1000; }
  var uid = 0;

  function build(o) {
    var c = o.color || PAPER, f = o.face || NAVY, id = 'hs' + (++uid);
    return RIG.replace(/\{ID\}/g, id).replace(/\{C\}/g, c).replace(/\{F\}/g, f)
      .replace(/\{S\}/g, mix(c, f, .14)).replace(/\{G\}/g, o.accent || GOLD)
      .replace(/\{H\}/g, dark(f) ? '#000000' : f)
      .replace("class='hs-shadow'", "class='hs-shadow' opacity='" + (dark(f) ? .24 : .10) + "'");
  }

  // ---- the rig: writes transforms and face parts from a parameter object ----
  function rig(root) {
    function q(s) { return root.querySelector(s); }
    var E = { root: q('.hs-root'), head: q('.hs-head'), shadow: q('.hs-shadow'), eye: q('.hs-eye'), heye: q('.hs-heye'), pupil: q('.hs-pupil'), glint: q('.hs-glint'),
      legs: [0, 1, 2, 3].map(function (i) { return q('.hs-l' + i); }), think: q('.hs-think'), qm: q('.hs-q'),
      dots: Array.prototype.slice.call(root.querySelectorAll('.hs-think circle')),
      m: { smile: q('.hs-m-smile'), o: q('.hs-m-o'), worry: q('.hs-m-worry'), flat: q('.hs-m-flat') } };
    function d(a) { return (a * 57.29578).toFixed(2); }
    function show(el, on) { el.style.display = on ? '' : 'none'; }
    return function (p) {
      var sq = p.sq || 0, x = p.x || 0, hop = p.hop || 0;
      E.root.setAttribute('transform', 'translate(' + (500 + x).toFixed(1) + ' ' + (690 - hop).toFixed(1) + ') rotate(' + d(p.tilt || 0) + ') scale(' + (1 + sq).toFixed(4) + ' ' + (1 - sq).toFixed(4) + ') translate(-500 -690)');
      E.shadow.setAttribute('transform', 'translate(' + (x + 430).toFixed(1) + ' 694) scale(' + (1 - cl(hop / 160, 0, .5)).toFixed(3) + ' 1) translate(-430 -694)');
      E.head.setAttribute('transform', 'rotate(' + d(p.head || 0) + ' 650 250)');
      for (var i = 0; i < 4; i++) E.legs[i].setAttribute('transform', 'rotate(' + d(p.legs[i]) + ' ' + PIV[i][0] + ' ' + PIV[i][1] + ')');
      var e = p.eye || 1, b = cl(p.blink || 0), wide = e > 1.12, hap = !!p.happyEye;
      show(E.heye, hap); show(E.eye, !hap);
      E.eye.setAttribute('rx', (10 * e).toFixed(2));
      E.eye.setAttribute('ry', Math.max(1, (wide ? 10 * e : 7.5 * (p.lid || 1)) * (1 - b)).toFixed(2));
      E.eye.setAttribute('transform', 'rotate(' + (-7 + (p.eyeRot || 0)) + ' 792 172)');
      var pu = !!p.pupil && !hap && b < .5 && wide; show(E.pupil, pu); show(E.glint, !hap && !pu && b < .5);
      if (pu) { E.pupil.setAttribute('cx', (793 + (p.px || 0) * .6).toFixed(1)); E.pupil.setAttribute('cy', (172 + (p.py || 0) * .6).toFixed(1)); E.pupil.setAttribute('r', (3 * e).toFixed(2)); }
      for (var k in E.m) show(E.m[k], p.mouth === k);
      var th = p.think || 0, t = p.t || 0; show(E.think, th > .01);
      E.dots.forEach(function (c, j) { c.setAttribute('opacity', cl(th * 3 - j).toFixed(2)); c.setAttribute('transform', 'translate(0 ' + (5 * Math.sin(t * 2.2 + j)).toFixed(1) + ')'); });
      var qq = p.q || 0; show(E.qm, qq > .01); E.qm.setAttribute('opacity', qq.toFixed(2));
      E.qm.setAttribute('transform', 'rotate(' + (8 * Math.sin(t * 2.2)).toFixed(1) + ' 894 -40)');
    };
  }

  // ---- motion helpers ----
  function base() { return { x: 0, hop: 0, sq: 0, tilt: 0, head: 0, legs: [0, 0, 0, 0], eye: 1, blink: 0, lid: 1, eyeRot: 0, happyEye: false, pupil: false, px: 0, py: 0, mouth: 'none', think: 0, q: 0 }; }
  function blink(u, per, off) { var f = ((u + off) % per + per) % per; return f < .16 ? Math.sin(PI * f / .16) : 0; }
  // anticipation squash, jump with stretch, landing squash
  function J(u, at, h) {
    var a = u - at, r = { hop: 0, sq: 0 };
    if (a > -.16 && a < 0) r.sq = .07 * Math.sin(PI * (a + .16) / .16);
    else if (a >= 0 && a < .42) { r.hop = h * Math.sin(PI * a / .42); r.sq = -.05 * Math.sin(PI * a / .42); }
    else if (a >= .42 && a < .62) r.sq = .06 * Math.sin(PI * (a - .42) / .2);
    return r;
  }
  function antic(u) { return .045 * Math.sin(PI * P(u, 0, .14)); }
  function walkLegs(ph, amp) { var s = Math.sin(ph) * .26 * amp; return [s, -s, -s, s]; }

  var POSES = {
    idle: function (u) { return { sq: .006 * Math.sin(u * 2.4), head: .02 * Math.sin(u * 1.2), blink: blink(u, 3.4, 2) }; },
    point: function (u) {
      var k = out(P(u, .12, .45)), l = base().legs;
      l[3] = .12 * Math.sin(PI * P(u, 0, .12)) - 1.2 * k + .05 * Math.sin(u * 5) * k;
      return { legs: l, sq: antic(u), tilt: .025 * k, head: .09 * ez(P(u, .1, .4)), eye: 1.2, pupil: true, px: 5, py: 4, mouth: 'smile', blink: u > 1 ? blink(u, 3.6, 1.5) : 0 };
    },
    happy: function (u) {
      var j = J(u % .8, .18, 30);
      return { hop: j.hop, sq: j.sq, tilt: .04 * Math.sin(u * 7), head: -.05 + .03 * Math.sin(u * 7), happyEye: true, mouth: 'smile' };
    },
    think: function (u) {
      return { sq: antic(u), head: -.13 * ez(P(u, 0, .35)) + .02 * Math.sin(u * 1.5), eye: 1.15, pupil: true, px: 3, py: -5, mouth: 'flat', think: P(u, .2, 1.1), blink: u > 1 ? blink(u, 4, 2.5) : 0 };
    },
    unsure: function (u) {
      return { sq: antic(u), head: -.16 * ez(P(u, 0, .3)) + .06 * Math.sin(u * 2.2) * P(u, .3, .6), tilt: -.02, lid: .62, eyeRot: -12, mouth: 'worry', q: ez(P(u, .25, .6)), blink: blink(u, 3, 1) };
    },
    wave: function (u) {
      var k = out(P(u, .05, .35)), l = base().legs;
      l[3] = -1.55 * k + .27 * Math.sin((u - .35) * 11) * P(u, .3, .5);
      return { legs: l, sq: antic(u), tilt: -.03 * k, head: -.05 * k, eye: 1.2, pupil: true, px: 2, mouth: 'smile', blink: u > 1.2 ? blink(u, 3.2, 2) : 0 };
    },
    surprised: function (u) {
      var j = J(u, .18, 46);
      return { hop: j.hop, sq: j.sq, x: 6 * Math.sin(u * 55) * P(u, .6, .7) * (1 - P(u, .9, 1.05)), head: -.08 * ez(P(u, .1, .3)),
        eye: u < .1 ? 1 : lerp(1.6, 1.35, P(u, 1.2, 1.6)), pupil: true, mouth: u < .1 ? 'none' : 'o', blink: u > 1.6 ? blink(u, 3.5, 2.6) : 0 };
    }
  };
  var LEG_POSES = { point: 1, wave: 1 };

  function fill(p) { var b = base(); for (var k in p) b[k] = p[k]; return b; }
  function blend(a, b, k) {
    var r = {};
    for (var n in b) {
      if (n === 'legs') r.legs = b.legs.map(function (v, i) { return lerp(a.legs[i], v, k); });
      else if (typeof b[n] === 'number') r[n] = lerp(a[n] || 0, b[n], k);
      else r[n] = k < .35 ? a[n] : b[n];
    }
    return r;
  }

  // ---- guide sheep ----
  function mount(el, o) {
    o = o || {};
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -140 1000 900" width="100%" height="100%" role="img" aria-label="' + (o.label || 'Oveja de Hilo') + '" style="display:block;overflow:visible">' + build(o) + '</svg>';
    var apply = rig(el), RM = reduced();
    var st = { pose: 'idle', ps: 0, walk: false, ws: 0, from: null, bs: -9, last: null }, raf = 0;
    function params(t) {
      var u = t - st.ps, p = fill(POSES[st.pose](u)); p.t = t;
      if (st.walk) {
        var ph = 2 * PI * (t - st.ws) / 1.1, w = walkLegs(ph, 1);
        for (var i = 0; i < 4; i++) if (!(i === 3 && LEG_POSES[st.pose])) p.legs[i] = w[i];
        p.hop += 4 * Math.pow(Math.cos(ph), 2); p.head += .012 * Math.sin(2 * ph);
      }
      if (st.from && t - st.bs < .25) p = blend(st.from, p, ez((t - st.bs) / .25));
      return p;
    }
    function render(t) { var p = params(t); apply(p); st.last = p; return p; }
    function loop() { render(now()); raf = g.requestAnimationFrame(loop); }
    if (!RM && o.autoplay !== false) loop(); else render(st.ps + 1.2);
    return {
      el: el,
      pose: function (n, t) { if (!POSES[n]) throw new Error('unknown pose ' + n); t = t == null ? now() : t; st.from = st.last; st.bs = t; st.pose = n; st.ps = t; if (RM) { st.from = null; render(t + 1.2); } },
      walk: function (on, t) { st.walk = on !== false && !RM; st.ws = t == null ? now() : t; },
      render: render,
      destroy: function () { g.cancelAnimationFrame(raf); el.innerHTML = ''; }
    };
  }

  // ---- opening animation ----
  var INTRO_LEN = 5.6;
  function sio(v) { v = cl(v); return .5 - .5 * Math.cos(PI * v); }
  function io(v) { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
  function intro(el, o) {
    o = o || {};
    var letters = WORD.split('\n'), clip = letters.join('').replace(/ fill='[^']*'/g, '');
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="Hilo" style="display:block;background:' + NAVY + '">' +
      '<defs><radialGradient id="hiG" cx="540" cy="1120" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2C3D63"/><stop offset="1" stop-color="' + NAVY + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="hiS"><stop offset="0" stop-color="' + GOLD + '" stop-opacity="0"/><stop offset=".5" stop-color="' + GOLD + '" stop-opacity=".85"/><stop offset="1" stop-color="' + GOLD + '" stop-opacity="0"/></linearGradient>' +
            '<clipPath id="hiW">' + clip + '</clipPath></defs>' +
      '<rect x="-2000" y="-2000" width="5080" height="5920" fill="' + NAVY + '"/>' +
      '<rect class="hi-glow" x="-2000" y="-2000" width="5080" height="5920" fill="url(#hiG)" opacity="0"/>' +
      '<line class="hi-thread" x1="170" x2="910" y1="1130" y2="1130" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" opacity=".6"/>' +
      '<g transform="translate(540 1130) scale(.6) translate(-500 -690)"><g class="hi-sheep">' + build({ color: PAPER, face: NAVY }) + '</g></g>' +
      '<g transform="translate(540 1345) scale(.8) translate(-800 -1000)">' + letters.map(function (l) { return '<g class="hi-l" opacity="0">' + l + '</g>'; }).join('') +
      '<g clip-path="url(#hiW)"><rect class="hi-sheen" x="0" y="840" width="230" height="180" fill="url(#hiS)"/></g></g>' +
      '</svg>';
    var apply = rig(el.querySelector('.hi-sheep')), q = function (s) { return el.querySelector(s); };
    var glow = q('.hi-glow'), thread = q('.hi-thread'), sheen = q('.hi-sheen'), L = el.querySelectorAll('.hi-l');
    function render(t) {
      glow.setAttribute('opacity', (.9 * ez(P(t, 0, .8))).toFixed(3));
      // a thin gold line draws in
      thread.setAttribute('stroke-dashoffset', (1 - sio(P(t, .1, 1.5))).toFixed(4));
      // slow, dignified walk in; settles at 3 s
      var e = io(P(t, 0, 3)), amp = 1 - sio(P(t, 2.3, 3)), ph = t * 2 * PI / 1.25;
      var p = base(); p.t = t; p.x = -1600 * (1 - e); p.legs = walkLegs(ph, amp / .26 * .2);
      p.hop = 4 * Math.pow(Math.cos(ph), 2) * amp;
      // one gentle head lift, one slow blink, a fine calm smile
      p.head = -.075 * sio(P(t, 3.1, 3.9)) + .035 * sio(P(t, 4.8, 5.5)) + .006 * Math.sin(t * 1.6);
      p.blink = Math.sin(PI * P(t, 4.05, 4.5));
      p.mouth = 'smile';
      apply(p);
      // HILO letter by letter, then one soft gold shine
      for (var i = 0; i < L.length; i++) { var a = sio(P(t, 3.3 + i * .16, 4.2 + i * .16)); L[i].setAttribute('opacity', a.toFixed(3)); L[i].setAttribute('transform', 'translate(0 ' + (22 * (1 - a)).toFixed(1) + ')'); }
      sheen.setAttribute('x', (260 + 1000 * sio(P(t, 4.4, 5.3))).toFixed(1));
    }
    var raf = 0, t0 = 0, done = false;
    function finish() { if (done) return; done = true; if (o.onDone) o.onDone(); }
    function loop() {
      var t = now() - t0; render(Math.min(t, INTRO_LEN));
      if (t < INTRO_LEN) raf = g.requestAnimationFrame(loop);
      else if (o.fade !== false) { el.style.transition = 'opacity .4s ease'; el.style.opacity = '0'; setTimeout(finish, 420); }
      else finish();
    }
    function play() { if (reduced()) { render(INTRO_LEN); setTimeout(finish, o.holdMs || 1000); return; } t0 = now(); loop(); }
    if (o.autoplay !== false) play();
    return { render: render, play: play, stop: function () { g.cancelAnimationFrame(raf); }, length: INTRO_LEN };
  }

  g.HiloSheep = { mount: mount, intro: intro, poses: Object.keys(POSES), colors: { navy: NAVY, paper: PAPER, gold: GOLD } };
})(window);

// Actualización de precios, stock y novedades - PDF 14/12/2026 (682 artículos)
(() => {
  const UPDATES_BY_CODE = {"102":{"price":1190,"inStock":true},"105":{"price":4720,"inStock":false},"106":{"price":1740,"inStock":true},"115":{"price":8200,"inStock":true},"120":{"price":9400,"inStock":true},"121":{"price":4200,"inStock":true},"122":{"price":5400,"inStock":true},"134":{"price":1540,"inStock":true},"135":{"price":620,"inStock":true},"138":{"price":16800,"inStock":false},"140":{"price":5700,"inStock":false},"141":{"price":5900,"inStock":true},"144":{"price":7900,"inStock":true},"148":{"price":8400,"inStock":false},"149":{"price":8400,"inStock":false},"150":{"price":4800,"inStock":false},"156":{"price":6900,"inStock":false},"157":{"price":9800,"inStock":true},"160":{"price":5900,"inStock":true},"169":{"price":10800,"inStock":true},"170":{"price":3800,"inStock":false},"171":{"price":11000,"inStock":true},"173":{"price":3300,"inStock":true},"175":{"price":960,"inStock":true},"176":{"price":3000,"inStock":false},"181":{"price":12800,"inStock":true},"182":{"price":490,"inStock":true},"183":{"price":490,"inStock":true},"184":{"price":2800,"inStock":true},"186":{"price":8600,"inStock":false},"189":{"price":1290,"inStock":false},"194":{"price":630,"inStock":true},"198":{"price":6900,"inStock":true},"200":{"price":25200,"inStock":true},"207":{"price":5900,"inStock":false},"211":{"price":5300,"inStock":true},"213":{"price":980,"inStock":true},"214":{"price":11800,"inStock":false},"215":{"price":800,"inStock":true},"218":{"price":2650,"inStock":true},"220":{"price":2000,"inStock":false},"227":{"price":1480,"inStock":true},"230":{"price":1040,"inStock":true},"239":{"price":1290,"inStock":true},"243":{"price":1090,"inStock":true},"244":{"price":3690,"inStock":true},"245":{"price":1650,"inStock":true},"248":{"price":27000,"inStock":true},"250":{"price":8200,"inStock":true},"252":{"price":1390,"inStock":true},"253":{"price":810,"inStock":false},"254":{"price":5200,"inStock":true},"257":{"price":960,"inStock":true},"260":{"price":3600,"inStock":false},"261":{"price":39400,"inStock":false},"265":{"price":3500,"inStock":true},"272":{"price":5500,"inStock":true},"273":{"price":4920,"inStock":true},"275":{"price":5900,"inStock":false},"276":{"price":1290,"inStock":true},"278":{"price":590,"inStock":true},"283":{"price":5500,"inStock":true},"284":{"price":10800,"inStock":true},"285":{"price":7700,"inStock":false},"287":{"price":790,"inStock":false},"289":{"price":599,"inStock":true},"291":{"price":6700,"inStock":true},"292":{"price":5640,"inStock":false},"294":{"price":13600,"inStock":true},"297":{"price":4100,"inStock":false},"299":{"price":12600,"inStock":false},"300":{"price":1150,"inStock":true},"301":{"price":5976,"inStock":false},"302":{"price":1530,"inStock":true},"304":{"price":7400,"inStock":true},"306":{"price":17000,"inStock":true},"307":{"price":1525,"inStock":true},"309":{"price":1980,"inStock":true},"311":{"price":3900,"inStock":true},"315":{"price":5300,"inStock":false},"316":{"price":34560,"inStock":false},"317":{"price":1200,"inStock":true},"319":{"price":3900,"inStock":true},"325":{"price":1580,"inStock":true},"327":{"price":4600,"inStock":true},"329":{"price":2980,"inStock":true},"330":{"price":2980,"inStock":true},"331":{"price":2980,"inStock":true},"332":{"price":2980,"inStock":true},"333":{"price":2980,"inStock":true},"334":{"price":2980,"inStock":true},"335":{"price":2980,"inStock":true},"336":{"price":4200,"inStock":true},"337":{"price":4200,"inStock":true},"338":{"price":4200,"inStock":true},"339":{"price":660,"inStock":true},"340":{"price":4200,"inStock":true},"341":{"price":4200,"inStock":true},"343":{"price":2600,"inStock":true},"344":{"price":2600,"inStock":true},"345":{"price":5900,"inStock":true},"346":{"price":3000,"inStock":false},"348":{"price":1980,"inStock":true},"349":{"price":1290,"inStock":true},"352":{"price":3800,"inStock":true},"353":{"price":3800,"inStock":true},"354":{"price":3800,"inStock":true},"356":{"price":15120,"inStock":true},"357":{"price":1100,"inStock":false},"364":{"price":2980,"inStock":true},"368":{"price":6700,"inStock":true},"369":{"price":14400,"inStock":true},"370":{"price":590,"inStock":true},"374":{"price":2400,"inStock":true},"376":{"price":599,"inStock":true},"379":{"price":5500,"inStock":true},"380":{"price":2200,"inStock":true},"381":{"price":1430,"inStock":false},"383":{"price":5400,"inStock":true},"384":{"price":5400,"inStock":true},"385":{"price":5400,"inStock":true},"386":{"price":5400,"inStock":true},"387":{"price":5400,"inStock":true},"388":{"price":5400,"inStock":true},"390":{"price":5400,"inStock":true},"391":{"price":5400,"inStock":true},"392":{"price":5400,"inStock":true},"394":{"price":1890,"inStock":true},"396":{"price":5400,"inStock":true},"397":{"price":5400,"inStock":true},"402":{"price":1150,"inStock":true},"405":{"price":5500,"inStock":true},"406":{"price":1540,"inStock":false},"408":{"price":8500,"inStock":true},"413":{"price":880,"inStock":true},"414":{"price":430,"inStock":true},"417":{"price":13700,"inStock":true},"418":{"price":7200,"inStock":true},"419":{"price":3300,"inStock":false},"425":{"price":1540,"inStock":true},"426":{"price":8200,"inStock":true},"427":{"price":3100,"inStock":false},"429":{"price":16400,"inStock":true},"430":{"price":2100,"inStock":true},"432":{"price":13320,"inStock":true},"433":{"price":2150,"inStock":true},"434":{"price":4900,"inStock":true},"437":{"price":5400,"inStock":false},"439":{"price":7200,"inStock":true},"443":{"price":890,"inStock":false},"444":{"price":2990,"inStock":true},"447":{"price":24400,"inStock":false},"448":{"price":12900,"inStock":false},"450":{"price":5200,"inStock":true},"453":{"price":1080,"inStock":true},"454":{"price":1550,"inStock":true},"456":{"price":1540,"inStock":true},"457":{"price":9720,"inStock":true},"458":{"price":1380,"inStock":false},"463":{"price":3680,"inStock":true},"464":{"price":3680,"inStock":true},"465":{"price":3100,"inStock":false},"466":{"price":1290,"inStock":true},"469":{"price":5800,"inStock":false},"478":{"price":1399,"inStock":true},"479":{"price":4900,"inStock":true},"482":{"price":5500,"inStock":true},"491":{"price":3900,"inStock":true},"493":{"price":8900,"inStock":true},"494":{"price":1460,"inStock":true},"497":{"price":940,"inStock":true},"498":{"price":24000,"inStock":true},"499":{"price":3690,"inStock":true},"500":{"price":5040,"inStock":true},"501":{"price":5040,"inStock":true},"505":{"price":6500,"inStock":false},"506":{"price":1800,"inStock":true},"509":{"price":1390,"inStock":true},"511":{"price":405,"inStock":true},"519":{"price":11800,"inStock":true},"520":{"price":1699,"inStock":false},"521":{"price":6300,"inStock":true},"523":{"price":1150,"inStock":true},"525":{"price":6400,"inStock":false},"527":{"price":1740,"inStock":true},"528":{"price":1540,"inStock":true},"529":{"price":1525,"inStock":true},"530":{"price":1790,"inStock":true},"531":{"price":8600,"inStock":true},"533":{"price":2600,"inStock":true},"534":{"price":13900,"inStock":true},"5520":{"price":1540,"inStock":true},"6400":{"price":850,"inStock":true},"6401":{"price":1650,"inStock":true},"6500":{"price":1540,"inStock":true},"6655":{"price":3400,"inStock":true},"6656":{"price":3400,"inStock":true},"6657":{"price":3400,"inStock":true},"6670":{"price":1740,"inStock":true},"6672":{"price":1290,"inStock":true},"6676":{"price":33492,"inStock":false},"6680":{"price":1150,"inStock":true},"6682":{"price":1525,"inStock":true},"6685":{"price":6900,"inStock":true},"6686":{"price":2480,"inStock":true},"6688":{"price":16800,"inStock":true},"6690":{"price":1350,"inStock":true},"6691":{"price":1090,"inStock":true},"6693":{"price":4100,"inStock":true},"6695":{"price":2990,"inStock":true},"6696":{"price":4920,"inStock":true},"6698":{"price":5400,"inStock":true},"6699":{"price":980,"inStock":true},"12000":{"price":12800,"inStock":true},"12365":{"price":1090,"inStock":true},"13003":{"price":5500,"inStock":true},"13004":{"price":690,"inStock":true},"20325":{"price":6100,"inStock":false},"66545":{"price":5900,"inStock":true},"89031":{"price":19000,"inStock":false},"89574":{"price":4100,"inStock":false},"95487":{"price":1180,"inStock":false},"96315":{"price":1390,"inStock":true},"96317":{"price":3500,"inStock":true},"96328":{"price":5800,"inStock":false},"96333":{"price":5400,"inStock":true},"96338":{"price":11800,"inStock":true},"96339":{"price":1390,"inStock":true},"96342":{"price":1150,"inStock":true},"96343":{"price":7400,"inStock":true},"96345":{"price":1980,"inStock":true},"96346":{"price":2600,"inStock":true},"96351":{"price":2900,"inStock":true},"96352":{"price":1590,"inStock":true},"96353":{"price":5500,"inStock":true},"96356":{"price":790,"inStock":false},"96359":{"price":1680,"inStock":true},"96361":{"price":29000,"inStock":true},"96362":{"price":850,"inStock":true},"96363":{"price":6200,"inStock":true},"96365":{"price":7600,"inStock":true},"96367":{"price":5500,"inStock":true},"96368":{"price":12800,"inStock":true},"96369":{"price":10500,"inStock":false},"96370":{"price":19800,"inStock":true},"96371":{"price":5500,"inStock":true},"96372":{"price":15300,"inStock":true},"96377":{"price":1100,"inStock":true},"96379":{"price":1480,"inStock":false},"96381":{"price":1140,"inStock":true},"96382":{"price":4800,"inStock":true},"96385":{"price":3100,"inStock":true},"96387":{"price":1999,"inStock":true},"96395":{"price":1150,"inStock":true},"96396":{"price":5400,"inStock":true},"96397":{"price":8900,"inStock":true},"96401":{"price":3500,"inStock":true},"96404":{"price":1980,"inStock":true},"96405":{"price":1290,"inStock":true},"96406":{"price":3790,"inStock":true},"96407":{"price":1800,"inStock":true},"96408":{"price":4800,"inStock":false},"96409":{"price":880,"inStock":false},"96410":{"price":5500,"inStock":true},"96413":{"price":5640,"inStock":true},"96414":{"price":8900,"inStock":true},"96415":{"price":725,"inStock":false},"96417":{"price":10900,"inStock":false},"96419":{"price":6900,"inStock":false},"96422":{"price":1390,"inStock":true},"96425":{"price":1690,"inStock":true},"96426":{"price":5640,"inStock":true},"96427":{"price":1040,"inStock":true},"96428":{"price":725,"inStock":false},"96429":{"price":740,"inStock":true},"96430":{"price":1410,"inStock":false},"96431":{"price":1540,"inStock":true},"96432":{"price":1540,"inStock":true},"96433":{"price":1450,"inStock":true},"120001":{"price":5640,"inStock":true},"0283":{"price":2900,"inStock":true},"0646":{"price":2990,"inStock":true},"0611":{"price":1590,"inStock":true},"0607":{"price":1590,"inStock":true},"0640":{"price":1840,"inStock":false},"0785":{"price":1540,"inStock":false},"0593":{"price":12800,"inStock":true},"0059":{"price":13140,"inStock":true},"0332":{"price":11000,"inStock":true},"0615":{"price":13140,"inStock":true},"0326":{"price":12720,"inStock":true},"0394":{"price":12720,"inStock":true},"0449":{"price":9300,"inStock":false},"0026":{"price":9300,"inStock":false},"0027":{"price":9300,"inStock":false},"0829":{"price":1390,"inStock":false},"0695":{"price":1540,"inStock":true},"00321":{"price":1390,"inStock":true},"0362":{"price":1390,"inStock":true},"0042":{"price":1540,"inStock":true},"0017":{"price":1540,"inStock":true},"0016":{"price":1540,"inStock":true},"0179":{"price":10900,"inStock":true},"0033":{"price":10500,"inStock":true},"0035":{"price":10500,"inStock":true},"0290":{"price":10500,"inStock":true},"0028":{"price":2100,"inStock":true},"0036":{"price":1480,"inStock":true},"00562":{"price":9500,"inStock":true},"0617":{"price":4200,"inStock":true},"0065":{"price":13950,"inStock":false},"0063":{"price":9720,"inStock":false},"0060":{"price":13900,"inStock":false},"0062":{"price":9720,"inStock":false},"0374":{"price":13900,"inStock":false},"0064":{"price":13900,"inStock":true},"0629":{"price":5900,"inStock":false},"0368":{"price":14200,"inStock":true},"0072":{"price":13900,"inStock":true},"0074":{"price":13900,"inStock":true},"0077":{"price":13900,"inStock":true},"0377":{"price":4500,"inStock":true},"0426":{"price":5700,"inStock":false},"0079":{"price":5040,"inStock":true},"0081":{"price":5040,"inStock":true},"0620":{"price":1050,"inStock":true},"0621":{"price":1200,"inStock":true},"0622":{"price":1690,"inStock":true},"0623":{"price":2050,"inStock":true},"0619":{"price":2200,"inStock":true},"0663":{"price":9400,"inStock":true},"0551":{"price":1440,"inStock":false},"0066":{"price":3100,"inStock":false},"0324":{"price":3400,"inStock":false},"0168":{"price":1990,"inStock":false},"0086":{"price":17900,"inStock":true},"0675":{"price":1080,"inStock":true},"0091":{"price":4680,"inStock":true},"0434":{"price":5500,"inStock":true},"099":{"price":5500,"inStock":true},"0265":{"price":5500,"inStock":true},"0786":{"price":5900,"inStock":true},"0090":{"price":4680,"inStock":true},"0088":{"price":4680,"inStock":true},"0092":{"price":4680,"inStock":true},"0633":{"price":790,"inStock":false},"0212":{"price":17800,"inStock":true},"0334":{"price":3800,"inStock":true},"0275":{"price":790,"inStock":false},"0095":{"price":3800,"inStock":true},"0093":{"price":4680,"inStock":true},"0096":{"price":4680,"inStock":true},"0101":{"price":11800,"inStock":true},"0726":{"price":11800,"inStock":true},"0298":{"price":11800,"inStock":true},"0103":{"price":11800,"inStock":true},"0425":{"price":1200,"inStock":true},"0626":{"price":1050,"inStock":true},"0627":{"price":1199,"inStock":true},"0369":{"price":4800,"inStock":false},"0529":{"price":2000,"inStock":true},"0122":{"price":590,"inStock":true},"0117":{"price":590,"inStock":true},"0118":{"price":590,"inStock":true},"0120":{"price":590,"inStock":true},"0810":{"price":590,"inStock":true},"0431":{"price":590,"inStock":true},"0188":{"price":899,"inStock":true},"0637":{"price":2600,"inStock":true},"0699":{"price":1540,"inStock":true},"0645":{"price":1540,"inStock":true},"0157":{"price":7900,"inStock":true},"0159":{"price":7900,"inStock":true},"0163":{"price":7900,"inStock":true},"0166":{"price":7900,"inStock":true},"0164":{"price":7900,"inStock":true},"0165":{"price":7900,"inStock":true},"0167":{"price":7900,"inStock":true},"0169":{"price":7900,"inStock":true},"0197":{"price":3500,"inStock":false},"0652":{"price":2100,"inStock":true},"0132":{"price":5300,"inStock":true},"0195":{"price":5300,"inStock":true},"00600":{"price":5300,"inStock":true},"0648":{"price":4100,"inStock":true},"0129":{"price":6900,"inStock":true},"0134":{"price":6900,"inStock":true},"0543":{"price":1050,"inStock":true},"0143":{"price":1890,"inStock":true},"0031":{"price":4200,"inStock":true},"0144":{"price":6500,"inStock":true},"0471":{"price":1500,"inStock":true},"0145":{"price":2600,"inStock":true},"0202":{"price":1800,"inStock":false},"0153":{"price":6900,"inStock":true},"0823":{"price":8500,"inStock":true},"0155":{"price":5200,"inStock":true},"0030":{"price":1200,"inStock":true},"0193":{"price":1140,"inStock":true},"0194":{"price":1140,"inStock":false},"0678":{"price":530,"inStock":true},"0208":{"price":1460,"inStock":true},"0209":{"price":990,"inStock":true},"0021":{"price":3900,"inStock":true},"0216":{"price":3900,"inStock":true},"0654":{"price":3900,"inStock":true},"0108":{"price":620,"inStock":true},"0658":{"price":1199,"inStock":true},"0521":{"price":1150,"inStock":true},"0272":{"price":1150,"inStock":true},"0583":{"price":1150,"inStock":true},"0009":{"price":25700,"inStock":false},"0227":{"price":699,"inStock":true},"0594":{"price":21900,"inStock":false},"0307":{"price":658,"inStock":true},"0322":{"price":890,"inStock":false},"0385":{"price":890,"inStock":false},"0278":{"price":3500,"inStock":true},"0243":{"price":3300,"inStock":false},"0245":{"price":3300,"inStock":true},"0246":{"price":3300,"inStock":true},"0242":{"price":3500,"inStock":true},"0759":{"price":6800,"inStock":true},"0518":{"price":6800,"inStock":true},"0135":{"price":3600,"inStock":true},"0327":{"price":6900,"inStock":true},"0253":{"price":7200,"inStock":true},"0257":{"price":7200,"inStock":true},"0256":{"price":7200,"inStock":true},"0258":{"price":7200,"inStock":true},"0040":{"price":7200,"inStock":true},"0628":{"price":990,"inStock":true},"0898":{"price":3100,"inStock":false},"0259":{"price":6900,"inStock":false},"0820":{"price":4900,"inStock":false},"0413":{"price":1430,"inStock":true},"0345":{"price":12000,"inStock":true},"0279":{"price":13900,"inStock":true},"0459":{"price":1590,"inStock":true},"0070":{"price":3000,"inStock":false},"0366":{"price":405,"inStock":true},"0011":{"price":405,"inStock":true},"0559":{"price":405,"inStock":true},"0297":{"price":34000,"inStock":true},"0161":{"price":1360,"inStock":true},"0288":{"price":1290,"inStock":true},"0325":{"price":1290,"inStock":true},"0474":{"price":1290,"inStock":true},"0317":{"price":490,"inStock":true},"0313":{"price":11700,"inStock":true},"0318":{"price":490,"inStock":true},"0315":{"price":11700,"inStock":true},"0316":{"price":12200,"inStock":true},"0330":{"price":880,"inStock":false},"0331":{"price":880,"inStock":false},"0335":{"price":880,"inStock":false},"0336":{"price":9800,"inStock":true},"0338":{"price":13800,"inStock":true},"0339":{"price":19600,"inStock":true},"0690":{"price":1480,"inStock":true},"0271":{"price":1990,"inStock":true},"0497":{"price":1190,"inStock":true},"0520":{"price":1190,"inStock":true},"0187":{"price":2640,"inStock":true},"0282":{"price":19800,"inStock":true},"0214":{"price":1599,"inStock":true},"0344":{"price":1360,"inStock":true},"0346":{"price":1360,"inStock":true},"0692":{"price":2600,"inStock":true},"0693":{"price":2600,"inStock":true},"0694":{"price":2600,"inStock":true},"0353":{"price":1299,"inStock":true},"0354":{"price":1299,"inStock":true},"0355":{"price":970,"inStock":true},"0356":{"price":970,"inStock":true},"0085":{"price":11900,"inStock":false},"0211":{"price":1740,"inStock":true},"0398":{"price":1740,"inStock":true},"0314":{"price":33492,"inStock":true},"0365":{"price":4200,"inStock":false},"0370":{"price":9600,"inStock":false},"0372":{"price":9600,"inStock":false},"0378":{"price":12800,"inStock":true},"0506":{"price":1150,"inStock":true},"0010":{"price":660,"inStock":true},"0783":{"price":1150,"inStock":true},"0740":{"price":5900,"inStock":true},"0773":{"price":14700,"inStock":true},"0682":{"price":1320,"inStock":true},"0781":{"price":960,"inStock":true},"0720":{"price":960,"inStock":true},"0013":{"price":880,"inStock":true},"0679":{"price":880,"inStock":true},"0397":{"price":6990,"inStock":true},"0631":{"price":14500,"inStock":true},"0580":{"price":1525,"inStock":true},"0123":{"price":1480,"inStock":true},"0407":{"price":12900,"inStock":true},"0110":{"price":6700,"inStock":true},"0309":{"price":6700,"inStock":true},"0410":{"price":4600,"inStock":true},"0408":{"price":4600,"inStock":true},"0411":{"price":4600,"inStock":true},"0412":{"price":4600,"inStock":true},"0002":{"price":4600,"inStock":true},"0415":{"price":9900,"inStock":true},"0414":{"price":4940,"inStock":true},"0203":{"price":810,"inStock":false},"0892":{"price":1430,"inStock":false},"0075":{"price":5000,"inStock":true},"0481":{"price":5000,"inStock":true},"0302":{"price":9900,"inStock":true},"0301":{"price":9900,"inStock":true},"0300":{"price":9900,"inStock":true},"0463":{"price":3705,"inStock":false},"0386":{"price":1550,"inStock":false},"0499":{"price":690,"inStock":true},"0435":{"price":690,"inStock":true},"0390":{"price":750,"inStock":true},"0672":{"price":690,"inStock":true},"0200":{"price":5900,"inStock":true},"0440":{"price":20800,"inStock":true},"0684":{"price":725,"inStock":false},"0428":{"price":7200,"inStock":true},"0515":{"price":12480,"inStock":false},"0752":{"price":5900,"inStock":true},"0395":{"price":9900,"inStock":true},"0226":{"price":4800,"inStock":true},"0811":{"price":980,"inStock":true},"0442":{"price":1240,"inStock":true},"0444":{"price":1990,"inStock":true},"0445":{"price":11000,"inStock":true},"0446":{"price":1030,"inStock":true},"0609":{"price":890,"inStock":true},"0190":{"price":7700,"inStock":true},"0618":{"price":420,"inStock":true},"0448":{"price":960,"inStock":true},"0451":{"price":960,"inStock":true},"0452":{"price":960,"inStock":true},"0453":{"price":960,"inStock":true},"0455":{"price":1560,"inStock":true},"0456":{"price":1260,"inStock":true},"0458":{"price":1560,"inStock":true},"0460":{"price":1260,"inStock":true},"0274":{"price":1590,"inStock":false},"0464":{"price":15000,"inStock":false},"0697":{"price":16500,"inStock":true},"0698":{"price":16500,"inStock":true},"0273":{"price":5900,"inStock":true},"0304":{"price":5900,"inStock":true},"0766":{"price":5900,"inStock":true},"0467":{"price":8200,"inStock":false},"0487":{"price":1040,"inStock":true},"0468":{"price":1040,"inStock":true},"0469":{"price":1040,"inStock":true},"0470":{"price":1040,"inStock":true},"0549":{"price":1040,"inStock":true},"0472":{"price":1040,"inStock":true},"0473":{"price":1040,"inStock":true},"0701":{"price":2400,"inStock":true},"0702":{"price":2400,"inStock":true},"0700":{"price":2400,"inStock":true},"0653":{"price":1150,"inStock":false},"0421":{"price":1150,"inStock":false},"0210":{"price":1740,"inStock":true},"0563":{"price":1740,"inStock":true},"0480":{"price":10788,"inStock":true},"0476":{"price":10400,"inStock":false},"0482":{"price":13900,"inStock":false},"0483":{"price":15360,"inStock":false},"0713":{"price":4200,"inStock":true},"0714":{"price":4200,"inStock":true},"0715":{"price":1290,"inStock":true},"0716":{"price":2600,"inStock":true},"0660":{"price":5400,"inStock":false},"0485":{"price":27200,"inStock":true},"0486":{"price":20200,"inStock":true},"0488":{"price":21600,"inStock":true},"0098":{"price":11900,"inStock":true},"0490":{"price":6500,"inStock":true},"0493":{"price":1150,"inStock":true},"00514":{"price":10800,"inStock":true},"0522":{"price":10800,"inStock":true},"0348":{"price":4900,"inStock":true},"0496":{"price":4900,"inStock":true},"0516":{"price":4900,"inStock":true},"0505":{"price":7200,"inStock":false},"0507":{"price":10500,"inStock":true},"0140":{"price":1920,"inStock":true},"0722":{"price":6900,"inStock":true},"0604":{"price":3100,"inStock":true},"0721":{"price":6900,"inStock":false},"0603":{"price":3100,"inStock":true},"0601":{"price":3100,"inStock":true},"0201":{"price":3100,"inStock":true},"0725":{"price":6900,"inStock":true},"0724":{"price":6900,"inStock":false},"0602":{"price":3100,"inStock":true},"094":{"price":799,"inStock":true},"0281":{"price":1980,"inStock":true},"0068":{"price":1800,"inStock":true},"0427":{"price":955,"inStock":true},"0687":{"price":955,"inStock":true},"0186":{"price":1980,"inStock":true},"0504":{"price":1980,"inStock":true},"0172":{"price":1990,"inStock":true},"0367":{"price":1990,"inStock":true},"0034":{"price":1980,"inStock":true},"0685":{"price":1625,"inStock":true},"0089":{"price":850,"inStock":true},"0391":{"price":1980,"inStock":true},"01021":{"price":1980,"inStock":true},"0517":{"price":1480,"inStock":false},"0734":{"price":3600,"inStock":true},"0735":{"price":3600,"inStock":true},"0639":{"price":3600,"inStock":true},"0519":{"price":7600,"inStock":true},"0523":{"price":2440,"inStock":false},"0524":{"price":2690,"inStock":true},"0513":{"price":2200,"inStock":true},"0029":{"price":3400,"inStock":true},"0501":{"price":3400,"inStock":true},"0526":{"price":7500,"inStock":false},"0558":{"price":7500,"inStock":false},"0527":{"price":7500,"inStock":false},"0528":{"price":7500,"inStock":true},"0525":{"price":7500,"inStock":false},"0531":{"price":7500,"inStock":true},"0532":{"price":7500,"inStock":true},"0533":{"price":7500,"inStock":true},"0534":{"price":7500,"inStock":false},"0535":{"price":7500,"inStock":false},"0536":{"price":7500,"inStock":true},"0537":{"price":7500,"inStock":true},"0538":{"price":7500,"inStock":false},"0541":{"price":8500,"inStock":true},"0387":{"price":2400,"inStock":true},"0542":{"price":12600,"inStock":true},"0545":{"price":12600,"inStock":true},"0544":{"price":12600,"inStock":true},"0546":{"price":12600,"inStock":false},"097":{"price":3800,"inStock":false},"0562":{"price":1140,"inStock":true},"0104":{"price":14400,"inStock":false},"0540":{"price":14400,"inStock":true},"0285":{"price":14400,"inStock":false},"0484":{"price":6720,"inStock":true},"0643":{"price":899,"inStock":true},"0015":{"price":1390,"inStock":true},"0189":{"price":1390,"inStock":true},"0561":{"price":770,"inStock":true},"0560":{"price":1940,"inStock":true},"0984":{"price":1390,"inStock":true},"0651":{"price":1390,"inStock":true},"0738":{"price":2290,"inStock":true},"095":{"price":890,"inStock":true},"0564":{"price":310,"inStock":true},"0037":{"price":10400,"inStock":false},"0567":{"price":8400,"inStock":false},"0080":{"price":8900,"inStock":false},"0569":{"price":11000,"inStock":true},"0625":{"price":9504,"inStock":true},"0574":{"price":2390,"inStock":true},"0575":{"price":890,"inStock":true},"085":{"price":1525,"inStock":true},"0371":{"price":11900,"inStock":true},"0775":{"price":2150,"inStock":false},"0666":{"price":2150,"inStock":true},"0751":{"price":1890,"inStock":true},"0745":{"price":1890,"inStock":true},"0585":{"price":3900,"inStock":true},"0787":{"price":5500,"inStock":true},"0264":{"price":5500,"inStock":true},"0514":{"price":5640,"inStock":false},"0039":{"price":6912,"inStock":true},"0586":{"price":5640,"inStock":true},"0711":{"price":5640,"inStock":true},"0587":{"price":5640,"inStock":true},"084":{"price":5640,"inStock":true},"093":{"price":5640,"inStock":true},"0466":{"price":4990,"inStock":false},"0287":{"price":599,"inStock":true},"0299":{"price":3900,"inStock":false}};

  const allBatches = [];
  for (let i = 1; i <= 100; i++) {
    const arr = window[`CATALOG_PRODUCTS_BATCH${i}`];
    if (Array.isArray(arr)) allBatches.push(arr);
  }

  const applyUpdate = (obj, code) => {
    const u = UPDATES_BY_CODE[String(code || "").trim()];
    if (!u) return false;
    if (typeof u.price === "number" && u.price > 0) {
      obj.price = u.price;
    }
    if (u.inStock === false) {
      obj.inStock = false;
    } else {
      delete obj.inStock;
    }
    return true;
  };

  // Primero aseguramos los 2 artículos agregados en 01/12 (523 y 0161) si no están todavía
  const allProducts = allBatches.flat();
  const pozoBudin = allProducts.find(p => p.id === "catalog-pozo-budines") ||
                    allProducts.find(p => Array.isArray(p.codes) && p.codes.includes("0653"));
  if (pozoBudin && Array.isArray(pozoBudin.variants) && !pozoBudin.codes.includes("523")) {
    pozoBudin.codes.push("523");
    pozoBudin.variants.push({
      name: "Vainilla Relleno Chocolate",
      code: "523",
      price: 1150,
      presentation: "Paquete 170 g · caja x 20",
      image: pozoBudin.image,
      inStock: true
    });
    pozoBudin.skuCount = pozoBudin.variants.length;
    pozoBudin.unit = `${pozoBudin.skuCount} opciones disponibles`;
  }

  const goodShow = allProducts.find(p => Array.isArray(p.codes) && p.codes.includes("0288"));
  const batch102 = [];
  if (goodShow && Array.isArray(goodShow.variants) && !goodShow.codes.includes("0161")) {
    goodShow.codes.push("0161");
    goodShow.variants.push({
      name: "Palitos Salados · 93 g",
      code: "0161",
      price: 1360,
      presentation: "Paquete 93 g · bulto x 12",
      image: goodShow.image,
      inStock: true
    });
    goodShow.skuCount = goodShow.variants.length;
    goodShow.unit = `${goodShow.skuCount} opciones disponibles`;
  } else if (!goodShow && !allProducts.some(p => p.code === "0161")) {
    batch102.push({
      id: "catalog-pdf-0161",
      code: "0161",
      codes: ["0161"],
      name: "Good Show Palitos Salados",
      category: "Almacén",
      price: 1360,
      unit: "Paquete 93 g · bulto x 12",
      image: "assets/catalog/good-show-palitos.webp",
      variants: [],
      catalog: true,
      skuCount: 1,
      inStock: true
    });
  }

  // Corregir códigos invertidos en Baggio 200 ml (0063 = Manzana 200 ml SIN STOCK, 0062 = Multifruta 200 ml CON STOCK)
  const baggio200 = allProducts.find(p => p.id === "catalog-baggio-200");
  if (baggio200 && Array.isArray(baggio200.variants)) {
    for (const v of baggio200.variants) {
      if (v.code === "0063" && /multifruta/i.test(v.name || "")) v.code = "0062";
      else if (v.code === "0062" && /manzana/i.test(v.name || "")) v.code = "0063";
    }
    baggio200.codes = baggio200.variants.map(v => v.code);
  }

  // Corregir imagen y limpiar coverImages viejas de Velas largas en Yummy Gomitas Croack (283)
  const croack = allProducts.find(p => p.id === "catalog-pdf-283");
  if (croack) {
    croack.image = "assets/catalog/variants/yummy-croack-500g-individual-20261013.png";
    delete croack.coverImages;
  }

  // Corregir foto de Galletitas La Providencia x 3 (189) que tenía la foto de Mediatarde
  const providencia = allProducts.find(p => p.id === "catalog-pdf-189" || p.code === "189");
  if (providencia) {
    providencia.image = "assets/catalog/galletitas-la-providencia-x3.webp";
    delete providencia.coverImages;
  }

  // Corregir foto de Budín Fantasía Nevares (0386) que tenía la foto de Budín Pozo Vainilla
  const budinNevares0386 = allProducts.find(p => p.id === "catalog-pdf-0386" || p.code === "0386");
  if (budinNevares0386) {
    budinNevares0386.image = "assets/catalog/budin-fantasia-nevares.webp";
    delete budinNevares0386.coverImages;
  }

  // Corregir imágenes y limpiar coverImages viejas en Nucita Bicolor (160) y Nucita Frutilla (0200)
  const nucitaBicolor = allProducts.find(p => p.id === "catalog-pdf-160" || p.code === "160");
  if (nucitaBicolor) {
    nucitaBicolor.name = "Nucita Bicolor";
    nucitaBicolor.unit = "Display x 48 unidades";
    nucitaBicolor.image = "assets/catalog/variants/nucita-bicolor-corregida-20261013.png";
    delete nucitaBicolor.coverImages;
  }
  const nucitaFrutilla = allProducts.find(p => p.id === "catalog-pdf-0200" || p.code === "0200");
  if (nucitaFrutilla) {
    nucitaFrutilla.name = "Nucita Frutilla";
    nucitaFrutilla.unit = "Display x 48 unidades";
    nucitaFrutilla.image = "assets/catalog/variants/nucita-frutilla-corregida-20261013.png";
    delete nucitaFrutilla.coverImages;
  }

  // El código 494 pasó en el PDF del 14/12 a Tocoñato Pepas c/Chips 400 g ($1.460);
  // mantener Pan Dulce Fantoche con Frutas en Sin stock ($3.990) y mover el código 494 a Tocoñato Pepas.
  const panFantoche = allProducts.find(p => p.id === "catalog-fantoche-pan-dulce-frutas");
  if (panFantoche) {
    panFantoche.code = "";
    panFantoche.codes = [];
    panFantoche.price = 3990;
    panFantoche.inStock = false;
  }
  const toconato = allProducts.find(p => p.id === "catalog-toconato-pepas");
  if (toconato && !toconato.codes.includes("494")) {
    toconato.name = "Tocoñato Pepas";
    toconato.code = "";
    toconato.codes = ["0562", "494"];
    toconato.variants = [
      {
        name: "Membrillo 400 g",
        code: "0562",
        price: 1140,
        presentation: "Bolsa 400 g · bulto x 12",
        image: toconato.image,
        inStock: true
      },
      {
        name: "Con chips de chocolate 400 g",
        code: "494",
        price: 1460,
        presentation: "Paquete 400 g · caja x 12",
        image: "assets/offers-20261214/52.jpg",
        inStock: true
      }
    ];
    toconato.skuCount = toconato.variants.length;
    toconato.unit = `${toconato.skuCount} opciones disponibles`;
  }

  // Aplicar precios y stock actualizados a todos los batches (1..100 + 102)
  for (const list of [...allBatches, batch102]) {
    for (const p of list) {
      if (Array.isArray(p.variants) && p.variants.length > 0) {
        for (const v of p.variants) {
          applyUpdate(v, v.code);
        }
        const anyInStock = p.variants.some(v => v.inStock !== false);
        if (!anyInStock) {
          p.inStock = false;
        } else {
          delete p.inStock;
        }
      } else {
        applyUpdate(p, p.code);
      }
    }
  }

  window.CATALOG_PRODUCTS_BATCH102 = batch102;
})();

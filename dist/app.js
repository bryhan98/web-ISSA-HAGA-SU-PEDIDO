const WHATSAPP_NUMBER = '5491168259465';
const OFFERS_FOLDER = 'assets/offers-20261130';
const PRODUCTS = [
  ["154","Masticable Misky x 800 g (Surtidos)","Golosinas",6990,"Bolsa x 800 g","misky_2.jpg"],
  ["175","Jugo Rinde Dos","Bebidas",5400,"Display x 10 · C/U $540","RINDE 2 JUGOS OK_2.jpg"],
  ["oferta-chupetin-boca-river","Chupetín Lheritier Boca y River x 24 un","Golosinas",3792,"Bolsa x 24 · 432 g ($158 c/u)","RIVERYBOCA_2.jpg"],
  ["oferta-saladix-estuches","Saladix Estuche 6 un x 100 g","Galletitas",10800,"Pack x 6 · $1.800 c/u","SALADIX ESTUCHES_2.jpg"],
  ["oferta-yerba-verdeflor","Yerba Verdeflor x 500 g","Almacén",1890,"C/U · 500 g","yerba verdeflor_2.jpg"],
  ["oferta-yummy-rollos","Yummy Rollo Surtido x 12 un (Billiken)","Golosinas",5500,"Caja x 12 · 12 g c/u ($458,33 c/u)","YUMMY ROLLOS_2.jpg"],
  ["oferta-yerba-don-arregui","Yerba Don Arregui x 500 g","Almacén",18300,"Pack x 12 · $1.525 c/u","don arregui_2.jpg"],
  ["oferta-full-mani","Georgalos Full Maní 15 un x 30 g","Golosinas",12000,"Display x 15 · $800 c/u (Ant. $14.900)","FULL MANI_2.jpg"],
  ["oferta-alfajor-jorgelin","Alfajor Jorgelín x 85 g","Alfajores",1299,"C/U · 85 g","jorgelin alfajores_2.jpg"],
  ["oferta-misky-rollo","Misky Rollo Surtido x 12 un","Golosinas",4920,"Caja x 12 · 420 g neto ($410 c/u)","MISKY ROLLO_2.jpg"],
  ["oferta-mediatarde-sandwich","Mediatarde Sandwich Tripack (Lia)","Galletitas",25440,"Caja x 16 · 321 g ($1.590 c/u)","MEDIATARDESAN_2.jpg"],
  ["oferta-pan-dulce-donsatur-frutas","Pan Dulce Don Satur c/Frutas x 400 g","Galletitas",22140,"Caja x 6 · $3.690 c/u","Oferta navideña de pan dulce Don Satur_2.png"],
  ["oferta-pan-dulce-donsatur-chips","Pan Dulce Don Satur c/Chips x 400 g","Galletitas",22740,"Caja x 6 · $3.790 c/u","Pan Dulce Don Satur con Chips_2.png"],
  ["oferta-budin-pozo","Pozo Budín x 170 g","Galletitas",1150,"C/U · Caja x 20 ($23.000)","POZO BUDINES X 170G PRECIO N_2.jpg"],
  ["oferta-mantecol-1","Mantecol x 111 g","Golosinas",2590,"C/U · 111 g","Promoción navideña de Mantecol con luces cálidas_2.png"],
  ["oferta-mantecol-2","Mantecol Clásico (41 g / 64 g)","Golosinas",0,"12 un x 41 g / 9 un x 64 g","Promoción navideña de Mantecol con regalos_2.png"],
  ["157","Pan Dulce Fantoche c/Chips 400 g","Galletitas",31920,"Caja x 8 · $3.990 c/u","063_Fantoche_cod_157_2.png"],
  ["oferta-nevares-budin","Nevares Budín Fantasía x 160 g","Galletitas",14700,"Caja x 10 · $1.470 c/u","159_2.jpg"],
  ["oferta-alfajor-jorgito","Alfajor Jorgito x 55 g","Alfajores",970,"C/U · Blanco 50 g / Negro 55 g","jorgito alfajor_2.jpg"],
  ["oferta-mediatarde","Mediatarde Clásica x 3 Tripack (Lia)","Galletitas",21350,"Caja x 14 · 315 g ($1.525 c/u)","MEDIATARDE_2.jpg"],
  ["oferta-billiken-masticables","Caramelos Masticables Billiken x 700 g","Golosinas",5200,"Bolsa x 700 g","165_2.jpg"],
  ["oferta-tosti-arroz","Tosti Galleta de Arroz x 110 g","Almacén",11280,"Pack x 12 · $940 c/u","166_2.jpg"],
  ["85","Tosti Tostadas Clásicas 200 g","Almacén",12960,"Caja x 12 · $1.080 c/u","167_2.jpg"],
  ["oferta-cilo-lenguitas","Cilo Galletita Lengüitas x 400 g","Galletitas",1540,"C/U · Caja x 12 ($18.480)","170_2.jpg"],
  ["oferta-cilo-300","Cilo Galletita x 300 g","Galletitas",1540,"C/U · Caja x 12 ($18.480)","171_2.jpg"],
  ["oferta-billiken-rollo","Billiken Rollo Surtido x 12 un","Golosinas",4920,"Display x 12 · 12 un x 25 g ($410 c/u)","BILLIKEN ROLLO.jpg"],
  ["oferta-bon-mase","Bon Mase Pionono Tradicional x 200 g","Galletitas",1990,"C/U · 200 g","BON MASE_2.jpg"],
  ["oferta-chupetin-evolution","Chupetín Mister Pops Evolution x 24 un (Arcor)","Golosinas",4900,"Bolsa x 24 · 432 g","CHUPETINEVOLUTION_2.jpg"],
  ["150","Ring Pop x 24 unidades","Golosinas",6720,"Display x 24 · $280 c/u","162_2.jpg"],
  ["100","Tocoñato Pepas (200 g / 400 g)","Galletitas",0,"Caja x 24 (200 g) / Caja x 12 (400 g)","163_2.jpg"],
  ["3","Monedas de Chocolate Bel x 100 un","Golosinas",14200,"Estuche x 100 · 370 g ($142 c/u)","075_Bel_cod_3_2.png"],
  ["oferta-mafaldas","Mafalda Bandeja x 150 g","Galletitas",960,"C/U · Caja x 18 ($17.280)","085_MAFALDAS_2.png"],
  ["oferta-turimar-chips","Turimar Galleta c/Chips x 150 g","Galletitas",980,"C/U · Caja x 36 ($35.280)","092_TURIMAR_2.jpg"],
  ["oferta-quesera","Queso Rallado La Quesera 20 un x 40 g","Almacén",13900,"Caja x 20 · $695 c/u","096_QUESERA_2.jpg"],
  ["oferta-puloil","Jabón Puloil x 150 g (en pan)","Hogar",590,"C/U · 150 g","099_puloil_2.jpg"],
  ["oferta-zupay","Zupay Oblea x 100 g","Galletitas",599,"C/U · 100 g","160_2.jpg"],
  ["oferta-pelotitas","Chupetín Lheritier Pelotitas x 50 un","Golosinas",2600,"Bolsa x 50 · 450 g","161_2.jpg"],
  ["86","Estrellitas Frutales x 100 un (Open Candy)","Golosinas",4900,"Display x 100 · 230 g ($49 c/u)","070_Open_Candy_cod_86_2.png"],
  ["oferta-bel-bombones","Bel Bombones Surtidos x 450 g","Golosinas",5900,"Bolsa x 450 g","074_bel_2.jpg"],
  ["67","TNT Sour Blocks Cubos Ácidos x 250 g (Riclan)","Golosinas",2800,"Bolsa x 250 g","050_Rican_cod_67.png"],
  ["8","Rompe Muelas x 50 unidades","Golosinas",4800,"Display x 50 · 550 g ($96 c/u)","053_Rompe_Muelas_cod_8.png"],
  ["131","Turimar Surtidas x 170 g","Galletitas",890,"C/U · Caja x 36 ($32.040)","058_Turimar_cod_131.png"],
  ["oferta-fierita-chicle","Fierita Chicle x 100 un (Open Candy)","Golosinas",3500,"Display x 100 · 300 g ($35 c/u)","065_FIERITA X 100.jpg"],
  ["oferta-fierita-relleno","Fierita Chicle Relleno x 50 un (Open Candy)","Golosinas",3300,"Display x 50 · 260 g ($66 c/u)","066_RELLENOS FIERITAS.jpg"],
  ["oferta-pinballs","Open Candy Pinballs Masticable x 200 un","Golosinas",4800,"Bolsa x 200","067_pinballs masticable.jpg"],
  ["oferta-maestros-chicle","Fierita Chicle Relleno Maestros del Terror x 50 un","Golosinas",3300,"Display x 50 · 260 g ($66 c/u)","069_FIERITA MAESTROS DEL TERROR X 50 UN.jpg"],
  ["oferta-fierita-tatto","Fierita Chupetín Tattoo x 50 un (Open Candy)","Golosinas",6800,"Display x 50 · 600 g ($136 c/u)","070_MAESTROS DEL TERRROR.jpg"],
  ["012","Cubanitos Oblita Marroc x 48 unidades","Golosinas",4100,"Display x 48 · 264 g neto ($85,42 c/u)","043_Oblita_cod_012.png"],
  ["33","Masticable Frutomila Relleno x 500 g (Peccin)","Golosinas",4800,"Bolsa x 500 g · Sortida","045_Peccin_cod_33.png"],
  ["oferta-misky-gomitas-1kg-2","Misky Gomitas x 1 kg","Golosinas",9900,"Bolsa x 1 kg","007_Arcor_cod_158.png"],
  ["80","Bull Dog Pastillas x 12 un","Golosinas",4680,"Display x 12 · 30 g c/u ($390 c/u)","013_Billiken_cod_80.png"],
  ["oferta-yummy-croack-2","Yummy Croack XL Aireado 20 g x 24 un","Golosinas",6912,"Display x 24 · 480 g neto ($288 c/u)","023_Billiken_cod_174.png"],
  ["115","Espirales Búho Repelente Mosquitos (7 hs)","Hogar",0,"Caja x 12 (150 g) / Paquete x 4 (50 g)","024_Buho_cod_115.jpg"],
  ["140","Encendedores Fuegolandia x 25 un","Hogar",5200,"Exhibidor x 25 · $208 c/u","030_Fuegolandia_cod_140.png"],
  ["130","Glin's Galletitas Rellenas Frutilla x 200 g","Galletitas",1590,"Paquete x 200 g","033_Glin_s_cod_130.png"],
  ["170","Mayonesa Natura","Almacén",13500,"Caja x 20 · 125 cm³ ($675 c/u)","039_Natura_cod_170.jpg"],
  ["011","Cubanitos Oblita Nougat x 48 unidades","Golosinas",4100,"Display x 48 · 264 g neto ($85,42 c/u)","042_Oblita_cod_011.jpg"],
  ["oferta-saladix","Saladix Tira x 6 un (40 g)","Galletitas",4900,"Tira x 6 · $816,66 c/u","003_SALADIX.jpg"],
  ["107","Misky Gomas x 500 g - Dientitos","Golosinas",5000,"C/U · Caja x 12 ($60.000)","004_Arcor_cod_107.jpg"],
  ["17","Alteza Chocolate Taza x 90 g","Almacén",1990,"C/U · 90 g","001_Alteza_cod_17.jpg"],
  ["129","Caramelos Arcor","Golosinas",0,"Menta Cristal 810 g / Miel & Menta 335 g","002_Arcor_cod_129.png"]
].map(([id,name,category,price,unit,file])=>({id,code:id.startsWith('oferta-')?'—':id,name,category,price,unit,image:`${OFFERS_FOLDER}/${encodeURIComponent(file)}`}));

const VARIANTS = {
  "175":[
    {name:"Naranja-Banana · Display x 10 ($540 c/u)",price:5400},
    {name:"Naranja-Durazno · Display x 10 ($540 c/u)",price:5400},
    {name:"Frutilla · Display x 10 ($540 c/u)",price:5400},
    {name:"Ananá · Display x 10 ($540 c/u)",price:5400},
    {name:"Pomelo Rosado · Display x 10 ($540 c/u)",price:5400},
    {name:"Mix Frutal · Display x 10 ($540 c/u)",price:5400},
    {name:"Limón · Display x 10 ($540 c/u)",price:5400},
    {name:"Durazno · Display x 10 ($540 c/u)",price:5400},
    {name:"Naranja · Display x 10 ($540 c/u)",price:5400},
    {name:"Naranja/Mango · Display x 10 ($540 c/u)",price:5400,inStock:false},
    {name:"Manzana · Display x 10 ($540 c/u)",price:5400,inStock:false},
    {name:"Pera · Display x 10 ($540 c/u)",price:5400,inStock:false}
  ],
  "oferta-chupetin-boca-river":[
    ["Boca · Bolsa x 24 · 432 g ($158 c/u)",3792],
    ["River · Bolsa x 24 · 432 g ($158 c/u)",3792]
  ],
  "oferta-saladix-estuches":[
    ["Pizza · Pack x 6 · 100 g ($1.800 c/u)",10800],
    ["Jamón · Pack x 6 · 100 g ($1.800 c/u)",10800],
    ["Calabresa · Pack x 6 · 100 g ($1.800 c/u)",10800],
    ["Cheddar (90 g) · Pack x 6 ($1.800 c/u)",10800]
  ],
  "oferta-yerba-verdeflor":[
    ["Naranja · 500 g",1890],
    ["Manzanilla · 500 g",1890],
    ["Boldo · 500 g",1890]
  ],
  "oferta-yerba-don-arregui":[
    ["Cedrón · Pack x 12 · 500 g ($1.525 c/u)",18300],
    ["Burrito · Pack x 12 · 500 g ($1.525 c/u)",18300],
    ["Menta · Pack x 12 · 500 g ($1.525 c/u)",18300],
    ["Té Verde y Burrito · Pack x 12 · 500 g ($1.525 c/u)",18300]
  ],
  "oferta-alfajor-jorgelin":[
    ["Blanco · 85 g",1299],
    ["Negro · 85 g",1299]
  ],
  "oferta-budin-pozo":[
    ["Vainilla · 170 g (Caja x 20 = $23.000)",1150],
    ["Marmolado · 170 g (Caja x 20 = $23.000)",1150],
    ["Frutas · 170 g (Caja x 20 = $23.000)",1150],
    ["c/Chips · 170 g (Caja x 20 = $23.000)",1150],
    ["Relleno Dulce de Leche · 170 g (Caja x 20 = $23.000)",1150],
    ["Vainilla Relleno Chocolate · 170 g (Caja x 20 = $23.000)",1150]
  ],
  "oferta-mantecol-2":[
    ["12 un x 41 g ($1.260 c/u)",15120],
    ["9 un x 64 g ($1.480 c/u)",13320]
  ],
  "oferta-nevares-budin":[
    ["Chocolate · Caja x 10 · 160 g ($1.470 c/u)",14700],
    ["Limón · Caja x 10 · 160 g ($1.470 c/u)",14700]
  ],
  "oferta-alfajor-jorgito":[
    ["Blanco · 50 g",970],
    ["Negro · 55 g",970]
  ],
  "oferta-billiken-masticables":[
    ["Dropsy Selva Masticable · Bolsa x 700 g",5200],
    ["Bull Dog Masticable · Bolsa x 700 g",5200]
  ],
  "oferta-cilo-300":[
    ["c/Chips · 300 g (Caja x 12 = $18.480)",1540],
    ["Topings · 300 g (Caja x 12 = $18.480)",1540]
  ],
  "100":[
    ["200 g · Caja x 24 ($660 c/u · Caja = $15.840)",15840],
    ["400 g · Caja x 12 ($1.140 c/u)",13680]
  ],
  "oferta-mafaldas":[
    ["Triángulo (Hojaldre) · 150 g (Caja x 18 = $17.280)",960],
    ["Larguitas (Hojaldre) · 150 g (Caja x 18 = $17.280)",960]
  ],
  "oferta-zupay":[
    ["Frutilla · 100 g",599],
    ["Chocolate · 100 g",599],
    ["Vainilla · 100 g",599]
  ],
  "oferta-pelotitas":[
    ["Frutal · Bolsa x 50 · 450 g",2600],
    ["Dulce de Leche · Bolsa x 50 · 450 g",2600]
  ],
  "oferta-fierita-chicle":[
    ["Menta · Display x 100 · 300 g ($35 c/u)",3500],
    ["Uva · Display x 100 · 300 g ($35 c/u)",3500],
    ["Banana · Display x 100 · 300 g ($35 c/u)",3500],
    ["Tutti Frutti · Display x 100 · 300 g ($35 c/u)",3500],
    ["Frutilla · Display x 100 · 300 g ($35 c/u)",3500]
  ],
  "oferta-fierita-relleno":[
    ["Menta · Display x 50 · 260 g ($66 c/u)",3300],
    ["Frutilla · Display x 50 · 260 g ($66 c/u)",3300],
    ["Tutti Frutti · Display x 50 · 260 g ($66 c/u)",3300]
  ],
  "oferta-maestros-chicle":[
    ["Arándano · Display x 50 · 260 g ($66 c/u)",3300],
    ["Frutilla · Display x 50 · 260 g ($66 c/u)",3300],
    ["Mandarina · Display x 50 · 260 g ($66 c/u)",3300]
  ],
  "oferta-fierita-tatto":[
    ["Maestros del Terror (Multifruta) · Display x 50 ($136 c/u)",6800],
    ["Frutilla · Display x 50 ($136 c/u)",6800]
  ],
  "oferta-misky-gomitas-1kg-2":[
    ["Eucalipto · Bolsa x 1 kg",9900],
    ["Fantasía · Bolsa x 1 kg",9900],
    ["Jelly Roll · Bolsa x 1 kg",9900]
  ],
  "80":[
    ["Tutti · Display x 12 · 30 g ($390 c/u)",4680],
    ["Uva/Mandarina · Display x 12 · 30 g ($390 c/u)",4680],
    ["Uva · Display x 12 · 30 g ($390 c/u)",4680],
    ["Tutti/Limón · Display x 12 · 30 g ($390 c/u)",4680],
    ["Sandía · Display x 12 · 30 g ($390 c/u)",4680],
    ["Sandía/Manzana · Display x 12 · 30 g ($390 c/u)",4680]
  ],
  "115":[
    ["Caja x 12 un · 150 g (7 hs)",1690],
    ["Paquete x 4 un · 50 g C/U (7 hs)",620]
  ],
  "oferta-saladix":[
    ["Jamón · Tira x 6 un · 40 g ($816,66 c/u)",4900],
    ["Pizza · Tira x 6 un · 40 g ($816,66 c/u)",4900]
  ],
  "129":[
    ["Menta Cristal · 810 g",12900],
    ["Miel & Menta · 335 g",4940]
  ]
};
PRODUCTS.forEach(p=>{p.price=Number(p.price)||0;p.variants=(VARIANTS[p.id]||[]).map(v=>typeof v==='string'?{name:v,price:0}:Array.isArray(v)?{name:v[0],price:Number(v[1])||0}:{name:v.name,price:Number(v.price)||0,inStock:v.inStock,presentation:v.presentation,saleUnit:v.saleUnit,code:v.code,image:v.image,imageCrop:v.imageCrop||v.crop})});
const BATCH_LIST=Array.from({length:100},(_,idx)=>window[`CATALOG_PRODUCTS_BATCH${idx+1}`]||[]);
const BATCH1_CATALOG_PRODUCTS=BATCH_LIST[0];
const BATCH2_CATALOG_PRODUCTS=BATCH_LIST[1];
const BATCH3_CATALOG_PRODUCTS=BATCH_LIST[2];
const BATCH4_CATALOG_PRODUCTS=BATCH_LIST[3];
const BATCH5_CATALOG_PRODUCTS=BATCH_LIST[4];
const BATCH6_CATALOG_PRODUCTS=BATCH_LIST[5];
const BATCH7_CATALOG_PRODUCTS=BATCH_LIST[6];
const BATCH8_CATALOG_PRODUCTS=BATCH_LIST[7];
const BATCH9_CATALOG_PRODUCTS=BATCH_LIST[8];
const BATCH10_CATALOG_PRODUCTS=BATCH_LIST[9];
const BATCH11_CATALOG_PRODUCTS=BATCH_LIST[10];
const BATCH12_CATALOG_PRODUCTS=BATCH_LIST[11];
const BATCH13_CATALOG_PRODUCTS=BATCH_LIST[12];
const BATCH14_CATALOG_PRODUCTS=BATCH_LIST[13];
const BATCH15_CATALOG_PRODUCTS=BATCH_LIST[14];
const BATCH16_CATALOG_PRODUCTS=BATCH_LIST[15];
const BATCH17_CATALOG_PRODUCTS=BATCH_LIST[16];
const BATCH18_CATALOG_PRODUCTS=BATCH_LIST[17];
const BATCH19_CATALOG_PRODUCTS=BATCH_LIST[18];
const BATCH20_CATALOG_PRODUCTS=BATCH_LIST[19];
const BATCH21_CATALOG_PRODUCTS=BATCH_LIST[20];
const BATCH22_CATALOG_PRODUCTS=BATCH_LIST[21];
const BATCH23_CATALOG_PRODUCTS=BATCH_LIST[22];
const BATCH24_CATALOG_PRODUCTS=BATCH_LIST[23];
const BATCH25_CATALOG_PRODUCTS=BATCH_LIST[24];
const BATCH26_CATALOG_PRODUCTS=BATCH_LIST[25];
const BATCH27_CATALOG_PRODUCTS=BATCH_LIST[26];
const SUPPLIER_CATALOG_PRODUCTS=BATCH_LIST.slice(1).flat();
const CATALOG_SECTIONS = [
  {name:'Galletitas y panificados',ids:['catalog-amor-galletitas','catalog-bon-mase-pionono','catalog-chocolinas','catalog-merengadas','catalog-glins-frutilla','catalog-mafalda-mini-bizcochos','catalog-lia-surtido','catalog-pdf-96352','catalog-terepin-pepas','catalog-toconato-pepas','catalog-tosti','catalog-trio-galletitas','catalog-turimar',...BATCH24_CATALOG_PRODUCTS.filter(p=>p.category==='Galletitas y panificados').map(p=>p.id),...BATCH25_CATALOG_PRODUCTS.filter(p=>p.category==='Galletitas y panificados').map(p=>p.id),...BATCH26_CATALOG_PRODUCTS.filter(p=>p.category==='Galletitas y panificados').map(p=>p.id),...BATCH27_CATALOG_PRODUCTS.filter(p=>p.category==='Galletitas y panificados').map(p=>p.id)]},
  {name:'Obleas, turrones y bocaditos',ids:['catalog-cubanitos-oblita','catalog-fantoche-oblea-big','catalog-oblea-bonobon','catalog-oblita-obleas','catalog-oblita-oblibon','catalog-turron-oblita','catalog-zupay-obleas']},
  {name:'Alfajores',ids:[...BATCH1_CATALOG_PRODUCTS.filter(p=>p.category==='Alfajores').map(p=>p.id),...BATCH24_CATALOG_PRODUCTS.filter(p=>p.category==='Alfajores').map(p=>p.id),...BATCH25_CATALOG_PRODUCTS.filter(p=>p.category==='Alfajores').map(p=>p.id),...BATCH26_CATALOG_PRODUCTS.filter(p=>p.category==='Alfajores').map(p=>p.id),...BATCH27_CATALOG_PRODUCTS.filter(p=>p.category==='Alfajores').map(p=>p.id)]},
  {name:'Jugos y bebidas',ids:['catalog-baggio-200','catalog-rinde-dos','catalog-tang']},
  {name:'Café, té y yerba',ids:['catalog-dolca-50','catalog-te-taragui','catalog-yerba-don-arregui','catalog-yerba-insignia','catalog-yerba-mananita','catalog-yerba-taragui','catalog-yerba-union','catalog-yerba-verdeflor-manzanilla']},
  ...['Cereales y galletitas','Golosinas y chocolates','Almacén','Limpieza y hogar','Cuidado personal'].map(name=>({name,ids:SUPPLIER_CATALOG_PRODUCTS.filter(p=>p.category===name).map(p=>p.id)}))
];
const CATALOG_SECTION_BY_ID=Object.fromEntries(CATALOG_SECTIONS.flatMap(section=>section.ids.map(id=>[id,section.name])));
const CATALOG_PRODUCTS=BATCH_LIST.flat().map(p=>({...p,category:p.pdfCategory||CATALOG_SECTION_BY_ID[p.id]||p.category,price:Number(p.price)||0,variants:(p.variants||[]).map(v=>({...v,price:Number(v.price)||0}))}));
const ALL_PRODUCTS=[...PRODUCTS,...CATALOG_PRODUCTS];
ALL_PRODUCTS.forEach(p=>{
  if(Array.isArray(p.variants)){p.variants.forEach(v=>Object.freeze(v));Object.freeze(p.variants)}
  if(Array.isArray(p.coverImages)){p.coverImages.forEach(img=>Object.freeze(img));Object.freeze(p.coverImages)}
  Object.freeze(p);
});
Object.freeze(ALL_PRODUCTS);

const $ = s => document.querySelector(s);
const formatMoney = n => new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(Number.isFinite(Number(n))?Number(n):0);
const normalize = s => (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const pdfText = s => (s||'').replace(/[·—–]/g,' - ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x20-\x7E]/g,'').replace(/\s+/g,' ').trim();
const CUSTOMER_LIMITS={seller:60,name:100,business:100,phone:50,city:100,address:250,notes:500};
const cleanText=(value,max=500)=>typeof value==='string'?value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').slice(0,max):'';
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=url=>{const clean=cleanText(url,500).trim();return (!clean||/^(?:javascript|vbscript|data):/i.test(clean))?'':clean};
const cssUrl=url=>safeUrl(url).replace(/['"()\\]/g,c=>`%${c.charCodeAt(0).toString(16).toUpperCase()}`);
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function readStored(key){try{const value=JSON.parse(localStorage.getItem(key)||'{}');return isRecord(value)?value:{}}catch{return {}}}
function writeStored(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function cleanCustomer(value){return Object.fromEntries(Object.entries(CUSTOMER_LIMITS).map(([key,max])=>[key,cleanText(value?.[key],max).trim()]))}
function cleanCart(value){
  const result={};
  let count=0;
  for(const [rawId,item] of Object.entries(value)){
    if(count>=250)break;
    const id=cleanText(rawId,120);
    if(!id||['__proto__','constructor','prototype'].includes(id)||!isRecord(item))continue;
    const entry={id,qty:Math.min(999,safeQty(item.qty,0)),note:cleanText(item.note,500)};
    if(isRecord(item.variants))entry.variants=Object.fromEntries(Object.entries(item.variants).slice(0,100).map(([rawName,qty])=>[cleanText(rawName,200),Math.min(999,safeQty(qty,0))]).filter(([name])=>name&&!['__proto__','constructor','prototype'].includes(name)));
    result[id]=entry;
    count++;
  }
  return result;
}
let cart = cleanCart(readStored('issa-cart-v1'));
let activeCategory = 'Todos';
let activeCatalogCategory = 'Todos';
let toastTimer;
let activeVariantId = null;

function productById(id){return ALL_PRODUCTS.find(p=>p.id===id)}
function safeQty(value,fallback=0){const n=Number(value);return Number.isFinite(n)&&n>0?Math.floor(n):fallback}
let migratedCart=false;CATALOG_PRODUCTS.forEach(p=>{(p.migratedVariantsFrom||[]).forEach(source=>{const sourceItem=cart[source.id],quantity=safeQty(sourceItem?.variants?.[source.sourceVariant],0);if(!quantity)return;const current=cart[p.id]||{qty:0,variants:{},note:sourceItem.note||''};if(!current.variants)current.variants={};current.variants[source.variant]=safeQty(current.variants[source.variant],0)+quantity;current.qty=Object.values(current.variants).reduce((sum,n)=>sum+safeQty(n,0),0);cart[p.id]=current;delete sourceItem.variants[source.sourceVariant];sourceItem.qty=Object.values(sourceItem.variants).reduce((sum,n)=>sum+safeQty(n,0),0);migratedCart=true});(p.migratedFrom||[]).forEach(source=>{const old=cart[source.id];if(!old||(source.id===p.id&&old.variants))return;const amount=safeQty(old.qty,0);if(!amount)return;const current=cart[p.id]||{qty:0,variants:{},note:old.note||''};if(!current.variants)current.variants={};current.variants[source.variant]=(safeQty(current.variants[source.variant],0)+amount);current.qty=Object.values(current.variants).reduce((a,n)=>a+safeQty(n,0),0);cart[p.id]=current;if(source.id!==p.id)delete cart[source.id];else if(old.variants){}else cart[p.id].qty=amount;migratedCart=true})});if(migratedCart)writeStored('issa-cart-v1',cart);
Object.keys(cart).forEach(id=>{const item=cart[id],p=productById(id);if(!p||!item||p.inStock===false){delete cart[id];return}if(item.variants){Object.keys(item.variants).forEach(name=>{if(!variantFor(p,name)||variantFor(p,name).inStock===false)delete item.variants[name]});const qty=selectedVariants(item).reduce((sum,[,amount])=>sum+amount,0);item.qty=qty;if(!qty)delete cart[id];return}item.qty=safeQty(item.qty,0);if(!item.qty)delete cart[id]});
function saveCart(){writeStored('issa-cart-v1',cart);renderCart();updateCounts()}
function updateCounts(){const count=Object.values(cart).reduce((a,x)=>a+safeQty(x.qty,0),0);$('#cartCount').textContent=count;$('#mobileCartCount').textContent=count;$('#mobileCart').hidden=count===0;const offerCount=$('#offerCount');if(offerCount)offerCount.textContent=PRODUCTS.length}
function variantFor(p,name){return p?.variants?.find(v=>v.name===name)}
function selectedVariants(item){return Object.entries(item?.variants||{}).map(([name,qty])=>[name,safeQty(qty,0)]).filter(([,qty])=>qty>0)}
function variantPresentation(p,name){const variant=variantFor(p,name);if(variant?.presentation)return variant.presentation;return /\d+\s*(?:g|kg|ml|un)\b|\bx\s*\d+|caja|pack|paquete|bolsa|display/i.test(name)?'':p.unit}
function itemTotal(item,p=productById(item.id)){
  if(!p)return 0;
  const selected=selectedVariants(item);
  if(selected.length)return selected.reduce((sum,[name,qty])=>sum+(Number(variantFor(p,name)?.price)||0)*qty,0);
  return (Number(p.price)||0)*safeQty(item.qty,0);
}
function itemHasPending(item,p=productById(item.id)){
  if(!p)return true;
  const selected=selectedVariants(item);
  if(p.variants.length&&selected.length)return selected.some(([name])=>!(Number(variantFor(p,name)?.price)>0));
  return !(Number(p.price)>0);
}
function displayPrice(p){
  if(!p.variants.length)return p.price?formatMoney(p.price):'Ver imagen';
  const prices=[...new Set(p.variants.map(v=>Number(v.price)||0).filter(Boolean))];
  if(!prices.length)return 'A confirmar';
  if(prices.length===1)return formatMoney(prices[0]);
  return `${formatMoney(Math.min(...prices))} – ${formatMoney(Math.max(...prices))}`;
}
function orderLines(){
  const lines=[];
  Object.values(cart).forEach(item=>{
    const p=productById(item.id);if(!p)return;
    const selected=selectedVariants(item);
    if(selected.length){
      selected.forEach(([name,qty])=>{const variant=variantFor(p,name),price=Number(variant?.price)||0;lines.push({code:variant?.code||p.code||p.id,name:p.name,detail:name,presentation:variantPresentation(p,name),qty,saleUnit: saleUnit(p,name),price,subtotal:price*qty,note:item.note||''})});
    }else{
      const qty=safeQty(item.qty,0),price=Number(p.price)||0;if(qty)lines.push({code:p.code||p.id,name:p.name,detail:p.variants.length?'Sin gustos especificados':p.unit,qty,saleUnit: saleUnit(p),price,subtotal:price*qty,note:item.note||''});
    }
  });
  return lines;
}
function createOrderMeta(){
  const now=new Date(),invoiceLines=orderLines();
  return {
    now,
    code:`ISSA-${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`,
    total:invoiceLines.reduce((sum,line)=>sum+(Number(line.subtotal)||0),0),
    hasPending:invoiceLines.some(line=>!(Number(line.price)>0))
  };
}
function renderChips(){const cats=['Todos',...new Set(PRODUCTS.map(p=>p.category))];$('#categoryChips').innerHTML=cats.map(c=>`<button class="chip ${c===activeCategory?'active':''}" data-category="${escapeHTML(c)}" type="button">${escapeHTML(c)}</button>`).join('')}
function renderCatalogChips(){const cats=['Todos',...new Set(CATALOG_PRODUCTS.map(p=>p.category))];$('#catalogCategoryChips').innerHTML=cats.map(c=>`<button class="chip ${c===activeCatalogCategory?'active':''}" data-catalog-category="${escapeHTML(c)}" type="button">${escapeHTML(c)}</button>`).join('')}
function coverGalleryItems(p){
  if(p.coverImages?.length)return p.coverImages;
  if(p.variants?.length>1){
    const items=p.variants.map(v=>({src:v.image||p.image,label:v.name,imageCrop:v.imageCrop||v.crop}));
    const key=item=>`${item.src}|${item.imageCrop?`${item.imageCrop.cols||1}x${item.imageCrop.rows||1}:${item.imageCrop.index||0}`:''}`;
    if(items.every(item=>item.src&&(item.imageCrop||p.variants.find(v=>v.name===item.label)?.image))&&new Set(items.map(key)).size===items.length)return items;
  }
  return null;
}
function variantIsUnavailable(p,v){return p.inStock===false||v?.inStock===false}
function coverGalleryMarkup(p){
  const items=coverGalleryItems(p);
  const safeImg=escapeHTML(safeUrl(p.image));
  const safeName=escapeHTML(p.name);
  const safeCode=escapeHTML(p.code==='—'?'OFERTA':p.catalog&&p.skuCount>1?`${p.skuCount} VARIEDADES`:`CÓD. ${p.code||p.id}`);
  if(!items)return `<img class="product-image" src="${safeImg}" alt="${safeName}" loading="lazy" decoding="async" data-zoom="${safeImg}" role="button" tabindex="0" aria-label="Ampliar foto de ${safeName}"><span class="code-badge">${safeCode}</span><button class="zoom-button" data-zoom="${safeImg}" aria-label="Ampliar imagen" type="button">↗</button>`;
  const columns=Math.min(4,Math.ceil(Math.sqrt(items.length)));
  return `<div class="cover-image-gallery" style="--cover-columns:${columns}" aria-label="Variedades de ${safeName}">${items.map(item=>{const crop=item.imageCrop||item.crop;const cropAttrs=crop?`data-zoom-cols="${Number(crop.cols)||1}" data-zoom-rows="${Number(crop.rows)||1}" data-zoom-index="${Number(crop.index)||0}"`:'';const itemImg=escapeHTML(safeUrl(item.src));const itemLabel=escapeHTML(item.label);const visual=crop?`<span class="cover-image-crop" style="background-image:url('${cssUrl(item.src)}');background-size:${((Number(crop.cols)||1)*100)}% ${((Number(crop.rows)||1)*100)}%;background-position:${(Number(crop.cols)||1)===1?0:(Number(crop.index)||0)%(Number(crop.cols)||1)/((Number(crop.cols)||1)-1)*100}% ${Math.floor((Number(crop.index)||0)/(Number(crop.cols)||1))===0?0:Math.floor((Number(crop.index)||0)/(Number(crop.cols)||1))/((Number(crop.rows)||1)-1)*100}%"></span>`:`<img src="${itemImg}" alt="${itemLabel}" loading="lazy" decoding="async">`;const variant=p.variants.find(v=>v.name===item.label),unavailable=variant&&variantIsUnavailable(p,variant);return `<button class="cover-image-choice ${unavailable?'is-sold-out':''}" data-zoom="${itemImg}" ${cropAttrs} aria-label="Ampliar ${itemLabel}${unavailable?' · sin stock':''}" type="button">${visual}<span>${itemLabel}</span>${unavailable?'<b class="cover-image-stock">Sin stock</b>':''}</button>`}).join('')}</div>`;
}
function variantImageMarkup(p,v){
  const rawImage=v.image||(p.catalog&&v.code?`assets/catalog/variants/${v.code}.webp`:p.image);
  const safeImg=escapeHTML(safeUrl(rawImage));
  const safeAlt=escapeHTML(`${p.name} ${v.name}`);
  const crop=v.imageCrop||v.crop;
  if(crop){const cols=Number(crop.cols)||1,rows=Number(crop.rows)||1,index=Number(crop.index)||0,col=index%cols,row=Math.floor(index/cols),x=cols===1?0:col/(cols-1)*100,y=rows===1?0:row/(rows-1)*100;return `<button class="variant-row-thumb variant-row-crop" type="button" data-zoom="${safeImg}" data-zoom-cols="${cols}" data-zoom-rows="${rows}" data-zoom-index="${index}" aria-label="Ampliar foto de ${safeAlt}" style="background-image:url('${cssUrl(rawImage)}');background-size:${cols*100}% ${rows*100}%;background-position:${x}% ${y}%"></button>`}
  if(v.imageUnavailable)return `<span class="variant-row-thumb variant-row-no-image" role="img" aria-label="Foto no disponible para ${safeAlt}">Foto no disponible</span>`;
  return `<img class="variant-row-thumb" src="${safeImg}" alt="${safeAlt}" loading="lazy" decoding="async" data-zoom="${safeImg}" role="button" tabindex="0" aria-label="Ampliar foto de ${safeAlt}">`;
}
function productCardMarkup(p){
  const added=cart[p.id]?.qty||0;
  const availableVariantCount=p.variants.filter(v=>!variantIsUnavailable(p,v)).length;
  const controls=p.variants.length
    ? `<div class="variant-hint">${p.variants.length} ${p.catalog?'variedades':'gustos / presentaciones'} · ${availableVariantCount} disponibles${availableVariantCount===0?' · Sin stock':''}</div><div class="variant-add"><button class="variant-button" type="button" data-configure><span>${availableVariantCount?'Elegir variedad y cantidad':'Ver variedades'}</span><b>${added?`${added} elegidos`:availableVariantCount?'Elegir':'Sin stock'}</b></button></div>`
    : p.inStock===false?`<div class="out-of-stock">Sin stock</div>`:`<div class="qty-add"><div class="qty-control"><button type="button" data-minus aria-label="Restar">−</button><input type="number" value="${added||1}" min="1" max="999" inputmode="numeric" aria-label="Cantidad"><button type="button" data-plus aria-label="Sumar">+</button></div><button class="add-button" type="button" data-add>${added?`En pedido: ${added}`:'Agregar'}</button></div>`;
  return `<article class="product-card ${p.catalog?'catalog-card':''} ${added?'added':''}" data-id="${escapeHTML(p.id)}">
    <div class="product-image-wrap">${coverGalleryMarkup(p)}</div>
    <div class="product-info"><h3>${escapeHTML(p.name)}</h3><div class="product-meta"><span>${escapeHTML(p.unit)}</span><strong>${displayPrice(p)}</strong></div>
    ${controls}</div></article>`;
}
function renderProducts(){
  const term=normalize($('#searchInput').value);
  const items=PRODUCTS.filter(p=>(activeCategory==='Todos'||p.category===activeCategory)&&normalize(`${p.name} ${p.category} ${p.id} ${p.variants.map(v=>v.name).join(' ')}`).includes(term));
  $('#resultsCount').textContent=`${items.length} ${items.length===1?'producto':'productos'}`;
  $('#clearSearch').hidden=!term&&activeCategory==='Todos';$('#emptyState').hidden=items.length>0;
  $('#productGrid').innerHTML=items.map(productCardMarkup).join('');
}
function renderCatalogProducts(){
  const totalCatalogCodes=CATALOG_PRODUCTS.reduce((sum,p)=>sum+(Number(p.skuCount)||1),0);
  const totalCatalogFamilies=CATALOG_PRODUCTS.length;
  const totalCatalogCategories=new Set(CATALOG_PRODUCTS.map(p=>p.category)).size;
  document.querySelectorAll('[data-catalog-total]').forEach(el=>el.textContent=totalCatalogCodes);
  document.querySelectorAll('[data-catalog-families]').forEach(el=>el.textContent=totalCatalogFamilies);
  document.querySelectorAll('[data-catalog-categories]').forEach(el=>el.textContent=totalCatalogCategories);
  const term=normalize($('#catalogSearchInput').value);
  const items=CATALOG_PRODUCTS.filter(p=>(activeCatalogCategory==='Todos'||p.category===activeCatalogCategory)&&normalize(`${p.name} ${p.category} ${(p.codes||[]).join(' ')} ${p.variants.map(v=>`${v.name} ${v.code||''} ${v.presentation||''}`).join(' ')}`).includes(term));
  const codeCount=items.reduce((sum,p)=>sum+(p.skuCount||1),0);
  $('#catalogResultsCount').textContent=`${codeCount} ${codeCount===1?'producto disponible':'productos disponibles'} en ${items.length} ${items.length===1?'ficha':'fichas'}`;
  $('#clearCatalogSearch').hidden=!term&&activeCatalogCategory==='Todos';$('#catalogEmptyState').hidden=items.length>0;
  const visibleSections=CATALOG_SECTIONS.map(section=>section.name).filter(name=>activeCatalogCategory==='Todos'||name===activeCatalogCategory);
  $('#catalogProductGrid').innerHTML=visibleSections.map(section=>{
    const sectionItems=items.filter(p=>p.category===section);
    if(!sectionItems.length)return '';
    const sectionCount=sectionItems.reduce((sum,p)=>sum+(p.skuCount||1),0);
    const sectionSlug=normalize(section).replace(/[^a-z0-9]+/g,'-');
    return `<section class="catalog-group" aria-labelledby="catalog-${sectionSlug}"><div class="catalog-group-heading"><div><span>CATEGORÍA</span><h3 id="catalog-${sectionSlug}">${escapeHTML(section)}</h3></div><p><b>${sectionCount}</b> ${sectionCount===1?'producto':'productos'} · ${sectionItems.length} ${sectionItems.length===1?'ficha':'fichas'}</p></div><div class="product-grid catalog-group-grid">${sectionItems.map(productCardMarkup).join('')}</div></section>`;
  }).join('');
}
function renderCart(){
  const entries=Object.values(cart);$('#cartEmpty').hidden=entries.length>0;$('#cartFooter').hidden=entries.length===0;
  $('#cartItems').innerHTML=entries.map(item=>{
    const p=productById(item.id),selected=selectedVariants(item),subtotal=itemTotal(item,p),pending=itemHasPending(item,p);
    const details=p.variants.length
      ? `<div class="cart-variant-list">${selected.length?selected.map(([name,qty])=>{const variant=variantFor(p,name);return `<div class="cart-variant-line"><span>${escapeHTML(name)}${variant?.code?` · Cód. ${escapeHTML(variant.code)}`:''}</span><b>${quantityLabel(qty,saleUnit(p,name))}</b></div>`}).join(''):`<div class="cart-variant-line missing-variants"><span>Falta elegir opciones</span><b>x ${safeQty(item.qty,0)}</b></div>`}<button class="edit-variants" data-edit-variants type="button">Editar opciones y cantidades</button></div>`
      : '';
    const controls=p.variants.length?'':`<div class="cart-item-controls"><button data-cart-minus type="button">−</button><b>${quantityLabel(item.qty,saleUnit(p))}</b><button data-cart-plus type="button">+</button></div>`;
    return `<div class="cart-item" data-id="${escapeHTML(p.id)}"><img class="${p.catalog?'catalog-cart-image':''}" src="${escapeHTML(safeUrl(p.image))}" alt=""><div><h3>${escapeHTML(p.name)}</h3><span class="cart-item-price">${pending?'Precio a confirmar':`Subtotal ${formatMoney(subtotal)}`}</span>${controls}</div><button class="remove-item" data-remove type="button" aria-label="Quitar">×</button>${details}<input class="line-note" data-note maxlength="500" value="${escapeHTML(cleanText(item.note,500))}" placeholder="Otra aclaración opcional"></div>`;
  }).join('');
  const total=entries.reduce((sum,i)=>sum+itemTotal(i),0);const uncertain=entries.some(i=>itemHasPending(i));
  $('#cartTotal').textContent=formatMoney(total);$('#priceNote').textContent=uncertain?'Hay productos con variantes: el total final será confirmado por el vendedor.':'El vendedor confirmará disponibilidad y precio final.';
}
function changeProductQty(card,delta){const input=card.querySelector('input');input.value=Math.max(1,Math.min(999,(parseInt(input.value)||1)+delta))}
function addFromCard(card){const id=card.dataset.id;if(!productById(id))return;const qty=Math.max(1,Math.min(999,parseInt(card.querySelector('input').value)||1));cart[id]={id,qty:Math.min(999,(cart[id]?.qty||0)+qty),note:cart[id]?.note||''};saveCart();renderProducts();renderCatalogProducts();showToast(`${productById(id).name} agregado`)}
function updateVariantTotal(){
  const p=productById(activeVariantId),quantities={};
  [...$('#variantList').querySelectorAll('.variant-row')].forEach(row=>{const v=p?.variants[Number(row.dataset.variantIndex)],qty=safeQty(row.querySelector('input').value,0);if(qty){const unit=saleUnit(p,v?.name);quantities[unit]=(quantities[unit]||0)+qty}});
  $('#variantTotalQty').textContent=Object.entries(quantities).map(([unit,qty])=>quantityLabel(qty,unit)).join(' + ')||'Sin selección';
}
function openVariantPicker(id){
  const p=productById(id);if(!p?.variants.length)return;activeVariantId=id;const item=cart[id]||{variants:{},note:''};
  const availableVariantCount=p.variants.filter(v=>!variantIsUnavailable(p,v)).length;
  $('#variantProductName').textContent=p.name;$('#variantCode').textContent=`${p.variants.length} VARIEDADES · ${availableVariantCount} DISPONIBLES`;$('#variantProductUnit').textContent=`${p.unit} · Las agotadas aparecen marcadas como “Sin stock”.`;$('#variantImage').src=safeUrl(p.image);$('#variantImage').alt=p.name;$('#variantNote').value=cleanText(item.note,500);
  $('#variantList').innerHTML=p.variants.map((v,index)=>{const unavailable=variantIsUnavailable(p,v),details=[v.presentation,v.price?formatMoney(v.price):'Precio a confirmar'].filter(Boolean).join(' · '),quantity=unavailable?0:safeQty(item.variants?.[v.name],0);return `<div class="variant-row ${unavailable?'is-sold-out':''}" data-variant-index="${index}"${unavailable?' aria-disabled="true"':''}>${variantImageMarkup(p,v)}<div class="variant-row-info"><strong>${escapeHTML(v.name)}</strong><div class="variant-row-detail">${v.code?`<span class="variant-code">Cód. ${escapeHTML(v.code)}</span>`:''}<small>${escapeHTML(details)}</small>${unavailable?'<b class="variant-stock-status">Sin stock</b>':''}</div></div><div class="variant-stepper"><button data-variant-minus type="button" aria-label="Restar"${unavailable?' disabled':''}>−</button><input type="number" min="0" max="999" value="${quantity}" inputmode="numeric" aria-label="Cantidad de ${escapeHTML(v.name)}"${unavailable?' disabled':''}><button data-variant-plus type="button" aria-label="Sumar"${unavailable?' disabled':''}>+</button></div></div>`}).join('');
  $('#saveVariants').disabled=availableVariantCount===0;$('#saveVariants').innerHTML=availableVariantCount?'Guardar en mi pedido <span>→</span>':'Sin stock';
  updateVariantTotal();$('#variantModal').showModal();
}
function saveVariantSelection(){
  const p=productById(activeVariantId);if(!p)return;const variants={};let qty=0;
  [...$('#variantList').querySelectorAll('.variant-row')].forEach(row=>{const v=p.variants[Number(row.dataset.variantIndex)],amount=variantIsUnavailable(p,v)?0:Math.min(999,safeQty(row.querySelector('input').value,0));if(amount){variants[v.name]=amount;qty+=amount}});
  if(!qty){showToast('Elegí al menos un gusto o presentación');return}
  cart[p.id]={id:p.id,qty,variants,note:cleanText($('#variantNote').value,500).trim()};saveCart();renderProducts();renderCatalogProducts();$('#variantModal').close();showToast(`${qty} opciones agregadas al pedido`);
}
function openCart(){renderCart();$('#cartDrawer').classList.add('open');$('#cartDrawer').setAttribute('aria-hidden','false');$('#backdrop').hidden=false;document.body.classList.add('locked')}
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#cartDrawer').setAttribute('aria-hidden','true');$('#backdrop').hidden=true;document.body.classList.remove('locked')}
function showToast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
function showImage(src,crop){
  const cleanSrc=safeUrl(src);if(!cleanSrc)return;
  const modal=document.createElement('div');modal.className='image-modal';
  const closeBtn=document.createElement('button');closeBtn.setAttribute('aria-label','Cerrar');closeBtn.type='button';closeBtn.textContent='×';
  modal.appendChild(closeBtn);
  if(crop){
    const cols=Number(crop.cols)||1,rows=Number(crop.rows)||1,index=Number(crop.index)||0,col=index%cols,row=Math.floor(index/cols),x=cols===1?0:col/(cols-1)*100,y=rows===1?0:row/(rows-1)*100;
    const div=document.createElement('div');div.className='image-modal-crop';div.setAttribute('role','img');div.setAttribute('aria-label','Vista ampliada del producto');
    div.style.backgroundImage=`url("${cssUrl(cleanSrc)}")`;div.style.backgroundSize=`${cols*100}% ${rows*100}%`;div.style.backgroundPosition=`${x}% ${y}%`;
    modal.appendChild(div);
  }else{
    const img=document.createElement('img');img.src=cleanSrc;img.alt='Vista ampliada del producto';
    modal.appendChild(img);
  }
  modal.addEventListener('click',e=>{if(e.target===modal||e.target.tagName==='BUTTON')modal.remove()});
  document.body.appendChild(modal);
}
function showImageFromTarget(target){const crop=target.dataset.zoomCols?{cols:Number(target.dataset.zoomCols),rows:Number(target.dataset.zoomRows),index:Number(target.dataset.zoomIndex)}:null;showImage(target.dataset.zoom,crop)}
function orderData(){const fd=new FormData($('#checkoutForm'));return cleanCustomer(Object.fromEntries(fd.entries()))}
function validateForm(){const form=$('#checkoutForm'),data=orderData();Object.entries(data).forEach(([key,value])=>{form.elements.namedItem(key).value=value});return form.reportValidity()}
function wrapText(text,max=63){const words=pdfText(text).split(/\s+/);const lines=[];let line='';for(const word of words){if((line+' '+word).trim().length>max){lines.push(line);line=word}else line=(line+' '+word).trim()}if(line)lines.push(line);return lines}
function saleUnit(p,name){
  const variant=variantFor(p,name);
  if(variant?.saleUnit||p?.saleUnit)return variant?.saleUnit||p.saleUnit;
  const namedPresentation=/^(?:bolsas?|cajas?|displays?|paquetes?|packs?|tiras?|estuches?|unidad(?:es)?|c\/u)\b/i.test(name||'')?name:'';
  const presentation=normalize(variant?.presentation||namedPresentation||p?.unit||'').split('·')[0].trim();
  if(/^(?:c\/u|unidad|fraccionad)/.test(presentation))return 'unidad';
  const firstPack=presentation.match(/\b(bolsas?|cajas?|displays?|paquetes?|packs?|tiras?|estuches?|bultos?)\b/);
  if(!firstPack)return 'unidad';
  return firstPack[1].replace(/s$/,'');
}
function quantityLabel(qty,unit='unidad'){
  const amount=safeQty(qty,0),plural={unidad:'unidades',bolsa:'bolsas',caja:'cajas',display:'displays',paquete:'paquetes',pack:'packs',tira:'tiras',estuche:'estuches',bulto:'bultos'};
  return `${amount} ${amount===1?unit:(plural[unit]||unit)}`;
}
async function generatePDF(download=true,orderMeta=null){
  const data=orderData();const {PDFDocument,StandardFonts,rgb}=PDFLib;const doc=await PDFDocument.create();const regular=await doc.embedFont(StandardFonts.Helvetica);const bold=await doc.embedFont(StandardFonts.HelveticaBold);const gold=rgb(.66,.45,.18),dark=rgb(.08,.08,.08),muted=rgb(.38,.38,.38),line=rgb(.78,.76,.72),soft=rgb(.97,.96,.94),white=rgb(1,1,1);const A4=[595.28,841.89];let page,y;
  const addPage=()=>{page=doc.addPage(A4);y=800;page.drawRectangle({x:0,y:786,width:A4[0],height:56,color:dark});page.drawText('ISSA',{x:38,y:807,size:22,font:bold,color:rgb(.91,.72,.36)});page.drawText('DISTRIBUIDORA  |  PEDIDO MAYORISTA',{x:104,y:812,size:9,font:bold,color:white});page.drawText('Pedido sujeto a revision y confirmacion del vendedor',{x:104,y:798,size:7,font:regular,color:rgb(.72,.72,.72)});page.drawText('Esta boleta no es una factura. Precios y disponibilidad sujetos a confirmacion.',{x:38,y:28,size:7,font:regular,color:muted});y=760};
  const tableColumns=[35,74,360,421,490,560];
  const drawRight=(text,right,yPos,size,font,color)=>page.drawText(text,{x:right-font.widthOfTextAtSize(text,size),y:yPos,size,font,color});
  const drawTableHeader=()=>{
    const height=25,bottom=y-height;
    page.drawRectangle({x:tableColumns[0],y:bottom,width:tableColumns[tableColumns.length-1]-tableColumns[0],height,color:dark,borderColor:dark,borderWidth:1});
    tableColumns.slice(1,-1).forEach(x=>page.drawLine({start:{x,y:bottom},end:{x,y},thickness:.6,color:rgb(.35,.35,.35)}));
    page.drawText('COD.',{x:40,y:bottom+9,size:7,font:bold,color:white});
    page.drawText('PRODUCTO / GUSTO O PRESENTACION',{x:80,y:bottom+9,size:7,font:bold,color:white});
    page.drawText('CANTIDAD',{x:366,y:bottom+9,size:7,font:bold,color:white});
    page.drawText('PRECIO UNIT.',{x:427,y:bottom+9,size:6.5,font:bold,color:white});
    page.drawText('SUBTOTAL',{x:500,y:bottom+9,size:7,font:bold,color:white});
    y=bottom;
  };
  addPage();
  const meta=orderMeta||createOrderMeta(),now=meta.now,code=meta.code;
  page.drawText(`Vendedor: ${pdfText(data.seller||'-').slice(0,60)}`,{x:38,y,size:11,font:bold,color:dark});y-=24;
  page.drawText(`BOLETA DE PEDIDO  ${code}`,{x:38,y,size:13,font:bold,color:dark});page.drawText(now.toLocaleString('es-AR'),{x:430,y,size:8,font:regular,color:muted});y-=28;
  const info=[['Cliente',data.name],['Comercio',data.business],['Telefono',data.phone],['Localidad',data.city],['Direccion',data.address||'-']];for(let i=0;i<info.length;i++){const [k,v]=info[i];const x=i%2?310:38;if(i&&i%2===0)y-=22;page.drawText(`${k}:`,{x,y,size:8,font:bold,color:muted});page.drawText(pdfText(v).slice(0,39),{x:x+55,y,size:9,font:regular,color:dark})}y-=31;
  drawTableHeader();
  const invoiceLines=orderLines();let total=Number(meta.total)||0,hasPending=Boolean(meta.hasPending);
  invoiceLines.forEach((item,index)=>{
    const detail=[item.detail,item.presentation].filter(Boolean).join(' - '),desc=`${item.name} - ${detail}${item.note?` | ${item.note}`:''}`,descriptionLines=wrapText(desc,47),height=Math.max(35,descriptionLines.length*10+15);
    if(y-height<72){addPage();drawTableHeader()}
    const top=y,bottom=y-height,fill=index%2?white:soft;
    page.drawRectangle({x:tableColumns[0],y:bottom,width:tableColumns[tableColumns.length-1]-tableColumns[0],height,color:fill,borderColor:line,borderWidth:.7});
    tableColumns.slice(1,-1).forEach(x=>page.drawLine({start:{x,y:bottom},end:{x,y:top},thickness:.6,color:line}));
    page.drawText(item.code,{x:40,y:top-20,size:7.5,font:bold,color:gold});
    descriptionLines.forEach((text,index)=>page.drawText(text,{x:80,y:top-16-index*10,size:7.6,font:regular,color:dark}));
    const qtyText=pdfText(quantityLabel(item.qty,item.saleUnit));drawRight(qtyText,416,top-20,6.8,bold,dark);
    const unitPrice=item.price?pdfText(formatMoney(Number(item.price)||0)):'A confirmar';drawRight(unitPrice,485,top-20,7,bold,item.price?dark:muted);
    const subtotal=item.price?pdfText(formatMoney(Number(item.subtotal)||0)):'A confirmar';drawRight(subtotal,555,top-20,7,bold,item.price?dark:muted);
    y=bottom;
  });
  const noteLines=data.notes?wrapText(data.notes,96).slice(0,5):[];const summarySpace=95+(noteLines.length*11);if(y-summarySpace<45)addPage();y-=18;
  page.drawRectangle({x:350,y:y-58,width:210,height:58,color:soft,borderColor:gold,borderWidth:1.2});
  page.drawText('TOTAL GENERAL ESTIMADO',{x:363,y:y-20,size:8,font:bold,color:muted});drawRight(pdfText(formatMoney(total)),548,y-45,17,bold,gold);y-=68;
  if(hasPending){page.drawText('* El total no incluye productos marcados A confirmar.',{x:350,y,size:7,font:regular,color:muted});y-=15}
  if(noteLines.length){y-=13;page.drawText('OBSERVACIONES',{x:38,y,size:8,font:bold,color:gold});y-=14;noteLines.forEach(text=>{page.drawText(text,{x:38,y,size:8,font:regular,color:dark});y-=11})}
  const bytes=await doc.save();const blob=new Blob([bytes],{type:'application/pdf'});const filename=`Pedido_${pdfText(data.business||data.name).replace(/\s+/g,'_')}_${code}.pdf`;if(download)downloadBlob(blob,filename);return {blob,code,total,hasPending,filename};
}
function downloadBlob(blob,filename){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function whatsappMessage(data,meta){
  const lines=orderLines().flatMap((item,index)=>{
    const detail=[item.detail,item.presentation].filter(Boolean).join(' · '),product=`*${index+1}. ${item.name} — ${detail}*\nCódigo ISSA: *${item.code}*${item.note?`\nAclaración: ${item.note}`:''}`;
    const price=item.price?formatMoney(item.price):'A confirmar',subtotal=item.price?formatMoney(item.subtotal):'A confirmar';
    return [product,`Cantidad: *${quantityLabel(item.qty,item.saleUnit)}*`,`Precio unitario: *${price}*`,`Subtotal: *${subtotal}*`,''];
  });
  return `*NUEVO PEDIDO ISSA*\n${meta.code}\n\n*Vendedor:* ${data.seller||'-'}\n*Cliente:* ${data.name}\n*Comercio:* ${data.business}\n*Teléfono:* ${data.phone}\n*Localidad:* ${data.city}\n*Dirección:* ${data.address||'-'}\n\n*DETALLE DEL PEDIDO*\n\n${lines.join('\n').trim()}\n\n*TOTAL GENERAL ESTIMADO: ${formatMoney(Number(meta.total)||0)}*${meta.hasPending?'\n+ Productos con precio a confirmar':''}\n\n${data.notes?`*Observaciones:* ${data.notes}\n\n`:''}Pedido generado desde el catálogo web de Distribuidora ISSA. Por favor revisar disponibilidad y total final.`;
}

async function shareOrderPDF(){
  if(!validateForm())return;
  if(!orderLines().length){showToast('Tu pedido está vacío');return}
  const button=$('#sharePdf'),original=button.innerHTML;button.disabled=true;button.textContent='Preparando boleta PDF…';
  try{
    const data=orderData(),meta=createOrderMeta(),pdf=await generatePDF(false,meta);writeStored('issa-customer-v1',data);
    const file=typeof File==='function'?new File([pdf.blob],pdf.filename,{type:'application/pdf'}):null;let canShareFiles=false;
    if(file&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'){try{canShareFiles=navigator.canShare({files:[file]})}catch{}}
    if(canShareFiles){
      await navigator.share({files:[file],title:`Boleta de pedido ${pdf.code}`,text:`Pedido de ${data.business||data.name} para Distribuidora ISSA`});
      showToast('Boleta PDF lista para enviar');
    }else{
      downloadBlob(pdf.blob,pdf.filename);showToast('Este dispositivo no permite compartir archivos: se descargó la boleta');
    }
  }catch(error){if(error?.name!=='AbortError'){console.error(error);showToast('No se pudo compartir la boleta PDF')}}finally{button.disabled=false;button.innerHTML=original}
}

$('#categoryChips').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;renderChips();renderProducts()});
$('#searchInput').addEventListener('input',renderProducts);$('#clearSearch').addEventListener('click',()=>{$('#searchInput').value='';activeCategory='Todos';renderChips();renderProducts()});
$('#catalogCategoryChips').addEventListener('click',e=>{const b=e.target.closest('[data-catalog-category]');if(!b)return;activeCatalogCategory=b.dataset.catalogCategory;renderCatalogChips();renderCatalogProducts()});
$('#catalogSearchInput').addEventListener('input',renderCatalogProducts);$('#clearCatalogSearch').addEventListener('click',()=>{$('#catalogSearchInput').value='';activeCatalogCategory='Todos';renderCatalogChips();renderCatalogProducts()});
function handleProductGridClick(e){const card=e.target.closest('.product-card');if(!card)return;if(e.target.closest('[data-minus]'))changeProductQty(card,-1);if(e.target.closest('[data-plus]'))changeProductQty(card,1);if(e.target.closest('[data-add]'))addFromCard(card);if(e.target.closest('[data-configure]'))openVariantPicker(card.dataset.id);const zoom=e.target.closest('[data-zoom]');if(zoom)showImageFromTarget(zoom)}
function handleZoomClick(e){const zoom=e.target.closest('[data-zoom]');if(zoom)showImageFromTarget(zoom)}
function handleZoomKeydown(e){if(!['Enter',' '].includes(e.key))return;const zoom=e.target.closest('[data-zoom][role="button"]');if(!zoom)return;e.preventDefault();showImageFromTarget(zoom)}
function handleProductGridChange(e){if(e.target.matches('input[type=number]'))e.target.value=Math.max(1,Math.min(999,parseInt(e.target.value)||1))}
$('#productGrid').addEventListener('click',handleProductGridClick);$('#catalogProductGrid').addEventListener('click',handleProductGridClick);
$('#productGrid').addEventListener('keydown',handleZoomKeydown);$('#catalogProductGrid').addEventListener('keydown',handleZoomKeydown);$('#variantList').addEventListener('click',handleZoomClick);$('#variantList').addEventListener('keydown',handleZoomKeydown);
$('#productGrid').addEventListener('change',handleProductGridChange);$('#catalogProductGrid').addEventListener('change',handleProductGridChange);
['#openCart','#heroCart','#mobileCart'].forEach(s=>$(s).addEventListener('click',openCart));$('#closeCart').addEventListener('click',closeCart);$('#backdrop').addEventListener('click',closeCart);$('#goCatalog').addEventListener('click',()=>{closeCart();$('#catalogo').scrollIntoView()});
$('#cartItems').addEventListener('click',e=>{const item=e.target.closest('.cart-item');if(!item)return;const id=item.dataset.id;if(!cart[id])return;if(e.target.closest('[data-cart-minus]')){cart[id].qty=safeQty(cart[id].qty,1)-1;if(cart[id].qty<=0)delete cart[id];saveCart();renderProducts();renderCatalogProducts()}if(e.target.closest('[data-cart-plus]')){cart[id].qty=Math.min(999,safeQty(cart[id].qty,0)+1);saveCart();renderProducts();renderCatalogProducts()}if(e.target.closest('[data-edit-variants]'))openVariantPicker(id);if(e.target.closest('[data-remove]')){delete cart[id];saveCart();renderProducts();renderCatalogProducts()}});
$('#cartItems').addEventListener('input',e=>{if(e.target.matches('[data-note]')){const id=e.target.closest('.cart-item')?.dataset.id;if(cart[id]){cart[id].note=cleanText(e.target.value,500);writeStored('issa-cart-v1',cart)}}});
$('#clearCart').addEventListener('click',()=>{cart={};saveCart();renderProducts();renderCatalogProducts();showToast('Pedido vaciado')});
$('#variantList').addEventListener('click',e=>{const row=e.target.closest('.variant-row');if(!row)return;const input=row.querySelector('input');if(input.disabled)return;if(e.target.closest('[data-variant-minus]'))input.value=Math.max(0,safeQty(input.value,0)-1);if(e.target.closest('[data-variant-plus]'))input.value=Math.min(999,safeQty(input.value,0)+1);updateVariantTotal()});
$('#variantList').addEventListener('input',e=>{if(e.target.matches('input')&&!e.target.disabled){e.target.value=Math.max(0,Math.min(999,Number(e.target.value)||0));updateVariantTotal()}});
$('#closeVariants').addEventListener('click',()=>$('#variantModal').close());$('#saveVariants').addEventListener('click',saveVariantSelection);
$('#openCheckout').addEventListener('click',()=>{closeCart();$('#checkoutModal').showModal()});$('#closeCheckout').addEventListener('click',()=>$('#checkoutModal').close());
$('#sharePdf').addEventListener('click',shareOrderPDF);
$('#downloadPdfOnly').addEventListener('click',async()=>{if(!validateForm())return;if(!orderLines().length){showToast('Tu pedido está vacío');return}await generatePDF(true);showToast('Boleta PDF descargada')});
$('#checkoutForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!validateForm())return;
  if(!orderLines().length){showToast('Tu pedido está vacío');return}
  const data=orderData(),meta=createOrderMeta(),msg=whatsappMessage(data,meta),url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  const whatsappTab=window.open(url,'_blank','noopener,noreferrer');if(whatsappTab)whatsappTab.opener=null;else window.location.href=url;
  writeStored('issa-customer-v1',data);showToast('WhatsApp abierto con precios y subtotales');
});
const savedCustomer=cleanCustomer(readStored('issa-customer-v1'));Object.entries(savedCustomer).forEach(([key,value])=>{const field=$('#checkoutForm').elements.namedItem(key);if(field)field.value=value});
Object.entries(CUSTOMER_LIMITS).forEach(([key,max])=>{$('#checkoutForm').elements.namedItem(key).maxLength=max});
$('#variantNote').maxLength=500;
$('#clearSavedData').addEventListener('click',()=>$('#clearDataModal').showModal());
$('#cancelClearData').addEventListener('click',()=>$('#clearDataModal').close());
$('#confirmClearData').addEventListener('click',()=>{
  try{localStorage.removeItem('issa-customer-v1');localStorage.removeItem('issa-cart-v1')}catch{}
  cart={};$('#checkoutForm').reset();$('#clearDataModal').close();$('#checkoutModal').close();renderCart();updateCounts();renderProducts();renderCatalogProducts();showToast('Datos y pedido guardados borrados de este dispositivo');
});
renderChips();renderProducts();renderCatalogChips();renderCatalogProducts();renderCart();updateCounts();
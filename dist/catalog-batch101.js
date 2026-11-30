// Ofertas semanales válidas del 30/11 al 04/12 inclusive (61 placas).
// Carpeta de imágenes: assets/offers-20261130/ con nombres originales exactos.
(() => {
  const BASE_DIR = "assets/offers-20261130/";

  const weeklyOffers = [
    {
      id: "oferta-20261130-01",
      code: "misky-800",
      codes: ["misky-800"],
      name: "Masticable Misky x 800 g (Surtidos)",
      category: "Golosinas",
      price: 6990,
      unit: "Bolsa x 800 g",
      image: BASE_DIR + "misky_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-02",
      code: "rinde-2",
      codes: ["rinde-2"],
      name: "Jugo Rinde Dos",
      category: "Bebidas",
      price: 5400,
      unit: "C/U $540 — Display x 10 · Sin stock: Naranja/Mango, Manzana, Pera",
      image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Naranja-Banana", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Naranja-Durazno", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Frutilla", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Ananá", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Pomelo Rosado", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Mix Frutal", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Limón", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Durazno", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" },
        { name: "Naranja", code: "rinde-2", price: 5400, presentation: "Display x 10 ($540 c/u)", image: BASE_DIR + "RINDE 2 JUGOS OK_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-03",
      code: "lheritier-br",
      codes: ["lheritier-br"],
      name: "Chupetín Lheritier Boca y River x 24 un",
      category: "Golosinas",
      price: 3792,
      unit: "C/U $158 — Bolsa x 24 / 432 g · Boca / River",
      image: BASE_DIR + "RIVERYBOCA_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Boca", code: "lheritier-br", price: 3792, presentation: "Bolsa x 24 / 432 g ($158 c/u)", image: BASE_DIR + "RIVERYBOCA_2.jpg" },
        { name: "River", code: "lheritier-br", price: 3792, presentation: "Bolsa x 24 / 432 g ($158 c/u)", image: BASE_DIR + "RIVERYBOCA_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-04",
      code: "saladix-est",
      codes: ["saladix-est"],
      name: "Saladix Estuche 6 un x 100 g (Cheddar x 90 g)",
      category: "Galletitas y Snacks",
      price: 10800,
      unit: "C/U $1.800 — Pack x 6 · Pizza, Jamón, Calabresa, Cheddar (90 g)",
      image: BASE_DIR + "SALADIX ESTUCHES_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Pizza", code: "saladix-est", price: 10800, presentation: "Pack x 6 ($1.800 c/u)", image: BASE_DIR + "SALADIX ESTUCHES_2.jpg" },
        { name: "Jamón", code: "saladix-est", price: 10800, presentation: "Pack x 6 ($1.800 c/u)", image: BASE_DIR + "SALADIX ESTUCHES_2.jpg" },
        { name: "Calabresa", code: "saladix-est", price: 10800, presentation: "Pack x 6 ($1.800 c/u)", image: BASE_DIR + "SALADIX ESTUCHES_2.jpg" },
        { name: "Cheddar (90 g)", code: "saladix-est", price: 10800, presentation: "Pack x 6 ($1.800 c/u)", image: BASE_DIR + "SALADIX ESTUCHES_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-05",
      code: "verdeflor-500",
      codes: ["verdeflor-500"],
      name: "Yerba Verdeflor x 500 g",
      category: "Bebidas",
      price: 1890,
      unit: "C/U · Naranja, Manzanilla, Boldo",
      image: BASE_DIR + "yerba verdeflor_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Naranja", code: "verdeflor-500", price: 1890, presentation: "Paquete 500 g C/U", image: BASE_DIR + "yerba verdeflor_2.jpg" },
        { name: "Manzanilla", code: "verdeflor-500", price: 1890, presentation: "Paquete 500 g C/U", image: BASE_DIR + "yerba verdeflor_2.jpg" },
        { name: "Boldo", code: "verdeflor-500", price: 1890, presentation: "Paquete 500 g C/U", image: BASE_DIR + "yerba verdeflor_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-06",
      code: "yummy-rollo",
      codes: ["yummy-rollo"],
      name: "Yummy Rollo Surtido x 12 un (Billiken)",
      category: "Golosinas",
      price: 5500,
      unit: "C/U $458,33 — Caja x 12 / 12 g c/u",
      image: BASE_DIR + "YUMMY ROLLOS_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-07",
      code: "don-arregui-500",
      codes: ["don-arregui-500"],
      name: "Yerba Don Arregui x 500 g (Pack x 12 un)",
      category: "Bebidas",
      price: 18300,
      unit: "C/U $1.525 — Pack x 12 · Cedrón, Burrito, Menta, Té Verde y Burrito",
      image: BASE_DIR + "don arregui_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Cedrón", code: "don-arregui-500", price: 18300, presentation: "Pack x 12 ($1.525 c/u)", image: BASE_DIR + "don arregui_2.jpg" },
        { name: "Burrito", code: "don-arregui-500", price: 18300, presentation: "Pack x 12 ($1.525 c/u)", image: BASE_DIR + "don arregui_2.jpg" },
        { name: "Menta", code: "don-arregui-500", price: 18300, presentation: "Pack x 12 ($1.525 c/u)", image: BASE_DIR + "don arregui_2.jpg" },
        { name: "Té Verde y Burrito", code: "don-arregui-500", price: 18300, presentation: "Pack x 12 ($1.525 c/u)", image: BASE_DIR + "don arregui_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-08",
      code: "full-mani-15",
      codes: ["full-mani-15"],
      name: "Georgalos Full Maní 15 un x 30 g",
      category: "Golosinas",
      price: 12000,
      unit: "C/U $800 — Display x 15 (Antes $14.900)",
      image: BASE_DIR + "FULL MANI_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-09",
      code: "jorgelin-85",
      codes: ["jorgelin-85"],
      name: "Alfajor Jorgelín x 85 g",
      category: "Alfajores",
      price: 1299,
      unit: "C/U · Blanco, Negro",
      image: BASE_DIR + "jorgelin alfajores_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Blanco", code: "jorgelin-85", price: 1299, presentation: "85 g C/U", image: BASE_DIR + "jorgelin alfajores_2.jpg" },
        { name: "Negro", code: "jorgelin-85", price: 1299, presentation: "85 g C/U", image: BASE_DIR + "jorgelin alfajores_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-10",
      code: "misky-rollo-12",
      codes: ["misky-rollo-12"],
      name: "Misky Rollo Surtido x 12 un",
      category: "Golosinas",
      price: 4920,
      unit: "C/U $410 — Caja x 12 / 420 g neto",
      image: BASE_DIR + "MISKY ROLLO_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-11",
      code: "mediatardesan-16",
      codes: ["mediatardesan-16"],
      name: "Mediatarde Sandwich Tripack (Caja x 16 un) (Lia, 321 g)",
      category: "Galletitas y Snacks",
      price: 25440,
      unit: "C/U $1.590 — Caja x 16",
      image: BASE_DIR + "MEDIATARDESAN_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-12",
      code: "donsatur-frutas-6",
      codes: ["donsatur-frutas-6"],
      name: "Pan Dulce Don Satur c/Frutas x 400 g (Caja x 6 un)",
      category: "Navidad y Pan Dulce",
      price: 22140,
      unit: "C/U $3.690 — Caja x 6",
      image: BASE_DIR + "Oferta navideña de pan dulce Don Satur_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-13",
      code: "donsatur-chips-6",
      codes: ["donsatur-chips-6"],
      name: "Pan Dulce Don Satur c/Chips x 400 g (Caja x 6 un)",
      category: "Navidad y Pan Dulce",
      price: 22740,
      unit: "C/U $3.790 — Caja x 6",
      image: BASE_DIR + "Pan Dulce Don Satur con Chips_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-14",
      code: "pozo-budin-170",
      codes: ["pozo-budin-170"],
      name: "Pozo Budín x 170 g (Caja x 20 un)",
      category: "Budines y Repostería",
      price: 23000,
      unit: "C/U $1.150 (Caja x 20 = $23.000)",
      image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Vainilla", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" },
        { name: "Marmolado", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" },
        { name: "Frutas", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" },
        { name: "c/Chips", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" },
        { name: "Relleno Dulce de Leche", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" },
        { name: "Vainilla Relleno Chocolate", code: "pozo-budin-170", price: 23000, presentation: "Caja x 20 ($1.150 c/u)", image: BASE_DIR + "POZO BUDINES X 170G PRECIO N_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-15",
      code: "mantecol-111",
      codes: ["mantecol-111"],
      name: "Mantecol x 111 g",
      category: "Golosinas",
      price: 2590,
      unit: "C/U",
      image: BASE_DIR + "Promoción navideña de Mantecol con luces cálidas_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-16",
      code: "mantecol-clasico",
      codes: ["mantecol-clasico"],
      name: "Mantecol Clásico (41 g / 64 g)",
      category: "Golosinas",
      price: 15120,
      unit: "12 un x 41 g ($15.120 · $1.260 c/u) · 9 un x 64 g ($13.320 · $1.480 c/u)",
      image: BASE_DIR + "Promoción navideña de Mantecol con regalos_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "12 un x 41 g", code: "mantecol-clasico", price: 15120, presentation: "12 un x 41 g ($1.260 c/u)", image: BASE_DIR + "Promoción navideña de Mantecol con regalos_2.png" },
        { name: "9 un x 64 g", code: "mantecol-clasico", price: 13320, presentation: "9 un x 64 g ($1.480 c/u)", image: BASE_DIR + "Promoción navideña de Mantecol con regalos_2.png" }
      ]
    },
    {
      id: "oferta-20261130-17",
      code: "157",
      codes: ["157", "0157"],
      name: "Pan Dulce Fantoche c/Chips 400 g (Caja x 8 un)",
      category: "Navidad y Pan Dulce",
      price: 31920,
      unit: "C/U $3.990 — Caja x 8",
      image: BASE_DIR + "063_Fantoche_cod_157_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-18",
      code: "159",
      codes: ["159", "0159"],
      name: "Nevares Budín Fantasía x 160 g (Caja x 10 un)",
      category: "Budines y Repostería",
      price: 14700,
      unit: "C/U $1.470 — Caja x 10 · Chocolate, Limón",
      image: BASE_DIR + "159_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Chocolate", code: "159", price: 14700, presentation: "Caja x 10 ($1.470 c/u)", image: BASE_DIR + "159_2.jpg" },
        { name: "Limón", code: "159", price: 14700, presentation: "Caja x 10 ($1.470 c/u)", image: BASE_DIR + "159_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-19",
      code: "jorgito-55",
      codes: ["jorgito-55"],
      name: "Alfajor Jorgito x 55 g (Blanco 50 g / Negro 55 g)",
      category: "Alfajores",
      price: 970,
      unit: "C/U · Blanco (50 g), Negro (55 g)",
      image: BASE_DIR + "jorgito alfajor_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Blanco (50 g)", code: "jorgito-55", price: 970, presentation: "50 g C/U", image: BASE_DIR + "jorgito alfajor_2.jpg" },
        { name: "Negro (55 g)", code: "jorgito-55", price: 970, presentation: "55 g C/U", image: BASE_DIR + "jorgito alfajor_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-20",
      code: "mediatarde-14",
      codes: ["mediatarde-14"],
      name: "Mediatarde Clásica x 3 Tripack (Caja x 14 un) (Lia, 315 g)",
      category: "Galletitas y Snacks",
      price: 21350,
      unit: "C/U $1.525 — Caja x 14",
      image: BASE_DIR + "MEDIATARDE_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-21",
      code: "165",
      codes: ["165", "0165"],
      name: "Caramelos Masticables Billiken (Dropsy Selva / Bull Dog) x 700 g",
      category: "Golosinas",
      price: 5200,
      unit: "Bolsa x 700 g · Dropsy Selva Masticable, Bull Dog Masticable",
      image: BASE_DIR + "165_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Dropsy Selva Masticable", code: "165", price: 5200, presentation: "Bolsa x 700 g", image: BASE_DIR + "165_2.jpg" },
        { name: "Bull Dog Masticable", code: "165", price: 5200, presentation: "Bolsa x 700 g", image: BASE_DIR + "165_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-22",
      code: "166",
      codes: ["166", "0166"],
      name: "Tosti Galleta de Arroz x 110 g",
      category: "Galletitas y Snacks",
      price: 11280,
      unit: "C/U $940 — Pack x 12",
      image: BASE_DIR + "166_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-23",
      code: "167",
      codes: ["167", "0167"],
      name: "Tosti Tostadas Clásicas 200 g (Caja x 12 unidades)",
      category: "Galletitas y Snacks",
      price: 12960,
      unit: "C/U $1.080 — Caja x 12",
      image: BASE_DIR + "167_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-24",
      code: "170",
      codes: ["170", "0170"],
      name: "Cilo Galletita Lengüitas x 400 g (Caja x 12 un)",
      category: "Galletitas y Snacks",
      price: 18480,
      unit: "C/U $1.540 (Caja x 12 = $18.480)",
      image: BASE_DIR + "170_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-25",
      code: "171",
      codes: ["171", "0171"],
      name: "Cilo Galletita x 300 g (Caja x 12 un)",
      category: "Galletitas y Snacks",
      price: 18480,
      unit: "C/U $1.540 (Caja x 12 = $18.480) · c/Chips, Topings",
      image: BASE_DIR + "171_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "c/Chips", code: "171", price: 18480, presentation: "Caja x 12 ($1.540 c/u)", image: BASE_DIR + "171_2.jpg" },
        { name: "Topings", code: "171", price: 18480, presentation: "Caja x 12 ($1.540 c/u)", image: BASE_DIR + "171_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-26",
      code: "billiken-rollo-12",
      codes: ["billiken-rollo-12"],
      name: "Billiken Rollo Surtido x 12 un (Frutales, 12 un x 25 g)",
      category: "Golosinas",
      price: 4920,
      unit: "C/U $410 — Display x 12",
      image: BASE_DIR + "BILLIKEN ROLLO_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-27",
      code: "bon-mase-200",
      codes: ["bon-mase-200"],
      name: "Bon Mase Pionono Tradicional x 200 g",
      category: "Budines y Repostería",
      price: 1990,
      unit: "C/U",
      image: BASE_DIR + "BON MASE_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-28",
      code: "mister-pops-evo",
      codes: ["mister-pops-evo"],
      name: "Chupetín Mister Pops Evolution Surtidos x 24 un (Arcor, 432 g)",
      category: "Golosinas",
      price: 4900,
      unit: "Bolsa x 24",
      image: BASE_DIR + "CHUPETINEVOLUTION_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-29",
      code: "162",
      codes: ["162", "0162"],
      name: "Ring Pop x 24 unidades",
      category: "Golosinas",
      price: 6720,
      unit: "C/U $280 — Display x 24",
      image: BASE_DIR + "162_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-30",
      code: "163",
      codes: ["163", "0163"],
      name: "Tocoñato Pepas (200 g / 400 g)",
      category: "Galletitas y Snacks",
      price: 15840,
      unit: "200 g Caja x 24 ($15.840 · $660 c/u) · 400 g Caja x 12 ($13.680 · $1.140 c/u)",
      image: BASE_DIR + "163_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "200 g (Caja x 24 un)", code: "163", price: 15840, presentation: "Caja x 24 ($660 c/u)", image: BASE_DIR + "163_2.jpg" },
        { name: "400 g (Caja x 12 un)", code: "163", price: 13680, presentation: "Caja x 12 ($1.140 c/u)", image: BASE_DIR + "163_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-31",
      code: "3",
      codes: ["3", "003"],
      name: "Monedas de Chocolate Bel (Estuche x 100 un) (370 g)",
      category: "Golosinas",
      price: 14200,
      unit: "C/U $142,00 — Estuche x 100",
      image: BASE_DIR + "075_Bel_cod_3_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-32",
      code: "085",
      codes: ["085"],
      name: "Mafalda Bandeja x 150 g (Caja x 18 un)",
      category: "Galletitas y Snacks",
      price: 17280,
      unit: "C/U $960 (Caja x 18 = $17.280) · Triángulo (Hojaldre), Larguitas (Hojaldre)",
      image: BASE_DIR + "085_MAFALDAS_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Triángulo (Hojaldre)", code: "085", price: 17280, presentation: "Caja x 18 ($960 c/u)", image: BASE_DIR + "085_MAFALDAS_2.png" },
        { name: "Larguitas (Hojaldre)", code: "085", price: 17280, presentation: "Caja x 18 ($960 c/u)", image: BASE_DIR + "085_MAFALDAS_2.png" }
      ]
    },
    {
      id: "oferta-20261130-33",
      code: "092",
      codes: ["092"],
      name: "Turimar Galleta c/Chips x 150 g (Caja x 36 un)",
      category: "Galletitas y Snacks",
      price: 35280,
      unit: "C/U $980 (Caja x 36 = $35.280)",
      image: BASE_DIR + "092_TURIMAR_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-34",
      code: "096",
      codes: ["096"],
      name: "Queso Rallado La Quesera 20 un x 40 g",
      category: "Almacén",
      price: 13900,
      unit: "C/U $695 — Caja x 20",
      image: BASE_DIR + "096_QUESERA_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-35",
      code: "099",
      codes: ["099"],
      name: "Jabón Puloil x 150 g (en pan)",
      category: "Limpieza y Hogar",
      price: 590,
      unit: "C/U",
      image: BASE_DIR + "099_puloil_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-36",
      code: "160",
      codes: ["160", "0160"],
      name: "Zupay Oblea x 100 g",
      category: "Golosinas",
      price: 599,
      unit: "C/U · Frutilla, Chocolate, Vainilla",
      image: BASE_DIR + "160_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Frutilla", code: "160", price: 599, presentation: "100 g C/U", image: BASE_DIR + "160_2.jpg" },
        { name: "Chocolate", code: "160", price: 599, presentation: "100 g C/U", image: BASE_DIR + "160_2.jpg" },
        { name: "Vainilla", code: "160", price: 599, presentation: "100 g C/U", image: BASE_DIR + "160_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-37",
      code: "161",
      codes: ["161", "0161"],
      name: "Chupetín Lheritier Pelotitas x 50 un (450 g)",
      category: "Golosinas",
      price: 2600,
      unit: "Bolsa x 50 · Frutal, Dulce de Leche",
      image: BASE_DIR + "161_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Frutal", code: "161", price: 2600, presentation: "Bolsa x 50 (450 g)", image: BASE_DIR + "161_2.jpg" },
        { name: "Dulce de Leche", code: "161", price: 2600, presentation: "Bolsa x 50 (450 g)", image: BASE_DIR + "161_2.jpg" }
      ]
    },
    {
      id: "oferta-20261130-38",
      code: "86",
      codes: ["86", "086"],
      name: "Estrellitas Frutales x 100 unidades (Open Candy, Tutti Frutti, 230 g)",
      category: "Golosinas",
      price: 4900,
      unit: "C/U $49,00 — Display x 100",
      image: BASE_DIR + "070_Open_Candy_cod_86_2.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-39",
      code: "074",
      codes: ["074"],
      name: "Bel Bombones Surtidos x 450 g (Uva, Coco, Leite Condensado, Chocolate, Moranguete)",
      category: "Golosinas",
      price: 5900,
      unit: "Bolsa x 450 g",
      image: BASE_DIR + "074_bel_2.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-40",
      code: "67",
      codes: ["67", "067"],
      name: "TNT Sour Blocks Cubos Ácidos x 250 g (Riclan)",
      category: "Golosinas",
      price: 2800,
      unit: "Bolsa x 250 g",
      image: BASE_DIR + "050_Rican_cod_67.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-41",
      code: "8",
      codes: ["8", "008"],
      name: "Rompe Muelas x 50 unidades (Chicle de bola Tutti Frutti, 550 g)",
      category: "Golosinas",
      price: 4800,
      unit: "C/U $96,00 — Display x 50",
      image: BASE_DIR + "053_Rompe_Muelas_cod_8.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-42",
      code: "131",
      codes: ["131", "0131"],
      name: "Turimar Surtidas x 170 g (Caja x 36 un)",
      category: "Galletitas y Snacks",
      price: 32040,
      unit: "C/U $890 (Caja x 36 = $32.040)",
      image: BASE_DIR + "058_Turimar_cod_131.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-43",
      code: "065",
      codes: ["065"],
      name: "Fierita Chicle x 100 un (Open Candy, 300 g)",
      category: "Golosinas",
      price: 3500,
      unit: "C/U $35,00 — Display x 100 · Menta, Uva, Banana, Tutti Frutti, Frutilla",
      image: BASE_DIR + "065_FIERITA X 100.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Menta", code: "065", price: 3500, presentation: "Display x 100 ($35 c/u)", image: BASE_DIR + "065_FIERITA X 100.jpg" },
        { name: "Uva", code: "065", price: 3500, presentation: "Display x 100 ($35 c/u)", image: BASE_DIR + "065_FIERITA X 100.jpg" },
        { name: "Banana", code: "065", price: 3500, presentation: "Display x 100 ($35 c/u)", image: BASE_DIR + "065_FIERITA X 100.jpg" },
        { name: "Tutti Frutti", code: "065", price: 3500, presentation: "Display x 100 ($35 c/u)", image: BASE_DIR + "065_FIERITA X 100.jpg" },
        { name: "Frutilla", code: "065", price: 3500, presentation: "Display x 100 ($35 c/u)", image: BASE_DIR + "065_FIERITA X 100.jpg" }
      ]
    },
    {
      id: "oferta-20261130-44",
      code: "066",
      codes: ["066"],
      name: "Fierita Chicle Relleno x 50 un (Recargado, Open Candy, 260 g)",
      category: "Golosinas",
      price: 3300,
      unit: "C/U $66,00 — Display x 50 · Menta, Frutilla, Tutti Frutti",
      image: BASE_DIR + "066_RELLENOS FIERITAS.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Menta", code: "066", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "066_RELLENOS FIERITAS.jpg" },
        { name: "Frutilla", code: "066", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "066_RELLENOS FIERITAS.jpg" },
        { name: "Tutti Frutti", code: "066", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "066_RELLENOS FIERITAS.jpg" }
      ]
    },
    {
      id: "oferta-20261130-45",
      code: "067",
      codes: ["067"],
      name: "Open Candy Pinballs Masticable x 200 un",
      category: "Golosinas",
      price: 4800,
      unit: "Bolsa x 200",
      image: BASE_DIR + "067_pinballs masticable.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-46",
      code: "069",
      codes: ["069"],
      name: "Fierita Chicle Relleno Maestros del Terror x 50 un (Open Candy, 260 g)",
      category: "Golosinas",
      price: 3300,
      unit: "C/U $66,00 — Display x 50 · Arándano, Frutilla, Mandarina",
      image: BASE_DIR + "069_FIERITA MAESTROS DEL TERROR X 50 UN.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Arándano", code: "069", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "069_FIERITA MAESTROS DEL TERROR X 50 UN.jpg" },
        { name: "Frutilla", code: "069", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "069_FIERITA MAESTROS DEL TERROR X 50 UN.jpg" },
        { name: "Mandarina", code: "069", price: 3300, presentation: "Display x 50 ($66 c/u)", image: BASE_DIR + "069_FIERITA MAESTROS DEL TERROR X 50 UN.jpg" }
      ]
    },
    {
      id: "oferta-20261130-47",
      code: "070",
      codes: ["070"],
      name: "Fierita Chupetín Tattoo x 50 un (Super Tattoo, Open Candy, 600 g)",
      category: "Golosinas",
      price: 6800,
      unit: "C/U $136 — Display x 50 · Maestros del Terror (Multifruta), Frutilla",
      image: BASE_DIR + "070_MAESTROS DEL TERRROR.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Maestros del Terror (Multifruta)", code: "070", price: 6800, presentation: "Display x 50 ($136 c/u)", image: BASE_DIR + "070_MAESTROS DEL TERRROR.jpg" },
        { name: "Frutilla", code: "070", price: 6800, presentation: "Display x 50 ($136 c/u)", image: BASE_DIR + "070_MAESTROS DEL TERRROR.jpg" }
      ]
    },
    {
      id: "oferta-20261130-48",
      code: "012",
      codes: ["012"],
      name: "Cubanitos Oblita Marroc x 48 unidades (264 g neto)",
      category: "Golosinas",
      price: 4100,
      unit: "C/U $85,42 — Display x 48",
      image: BASE_DIR + "043_Oblita_cod_012.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-49",
      code: "33",
      codes: ["33", "033"],
      name: "Masticable Frutomila Relleno x 500 g (Peccin, Sortida)",
      category: "Golosinas",
      price: 4800,
      unit: "Bolsa x 500 g",
      image: BASE_DIR + "045_Peccin_cod_33.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-50",
      code: "158",
      codes: ["158", "0158"],
      name: "Misky Gomitas x 1 kg",
      category: "Golosinas",
      price: 9900,
      unit: "Bolsa x 1 kg · Eucalipto, Fantasía, Jelly Roll",
      image: BASE_DIR + "007_Arcor_cod_158.png",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Eucalipto", code: "158", price: 9900, presentation: "Bolsa x 1 kg", image: BASE_DIR + "007_Arcor_cod_158.png" },
        { name: "Fantasía", code: "158", price: 9900, presentation: "Bolsa x 1 kg", image: BASE_DIR + "007_Arcor_cod_158.png" },
        { name: "Jelly Roll", code: "158", price: 9900, presentation: "Bolsa x 1 kg", image: BASE_DIR + "007_Arcor_cod_158.png" }
      ]
    },
    {
      id: "oferta-20261130-51",
      code: "80",
      codes: ["80", "080"],
      name: "Bull Dog Pastillas x 12 un (30 g c/u)",
      category: "Golosinas",
      price: 4680,
      unit: "C/U $390 — Display x 12 · Tutti, Uva/Mandarina, Uva, Tutti/Limón, Sandía, Sandía/Manzana",
      image: BASE_DIR + "013_Billiken_cod_80.png",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Tutti", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" },
        { name: "Uva/Mandarina", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" },
        { name: "Uva", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" },
        { name: "Tutti/Limón", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" },
        { name: "Sandía", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" },
        { name: "Sandía/Manzana", code: "80", price: 4680, presentation: "Display x 12 ($390 c/u)", image: BASE_DIR + "013_Billiken_cod_80.png" }
      ]
    },
    {
      id: "oferta-20261130-52",
      code: "174",
      codes: ["174", "0174"],
      name: "Yummy Croack XL Aireado 20 g x 24 un (480 g neto)",
      category: "Golosinas",
      price: 6912,
      unit: "C/U $288,00 — Display x 24",
      image: BASE_DIR + "023_Billiken_cod_174.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-53",
      code: "115",
      codes: ["115", "0115"],
      name: "Espirales Búho Repelente Mosquitos (7 horas de duración)",
      category: "Limpieza y Hogar",
      price: 1690,
      unit: "Caja x 12 un 150 g ($1.690) · Paquete x 4 un 50 g ($620 c/u)",
      image: BASE_DIR + "024_Buho_cod_115.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Caja x 12 un (150 g)", code: "115", price: 1690, presentation: "Caja x 12 un (150 g)", image: BASE_DIR + "024_Buho_cod_115.jpg" },
        { name: "Paquete x 4 un (50 g)", code: "115", price: 620, presentation: "Paquete x 4 un (50 g) C/U", image: BASE_DIR + "024_Buho_cod_115.jpg" }
      ]
    },
    {
      id: "oferta-20261130-54",
      code: "140",
      codes: ["140", "0140"],
      name: "Encendedores Fuegolandia x 25 un (Clásicos descartables)",
      category: "Kiosco y Bazar",
      price: 5200,
      unit: "C/U $208,00 — Exhibidor x 25",
      image: BASE_DIR + "030_Fuegolandia_cod_140.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-55",
      code: "130",
      codes: ["130", "0130"],
      name: "Glin's Galletitas Rellenas Sabor Frutilla x 200 g",
      category: "Galletitas y Snacks",
      price: 1590,
      unit: "Paquete x 200 g",
      image: BASE_DIR + "033_Glin_s_cod_130.png",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-56",
      code: "170-natura",
      codes: ["170-natura"],
      name: "Mayonesa Natura (Caja x 20 unidades de 125 cm³)",
      category: "Almacén",
      price: 13500,
      unit: "C/U $675 — Caja x 20",
      image: BASE_DIR + "039_Natura_cod_170.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-57",
      code: "011",
      codes: ["011"],
      name: "Cubanitos Oblita Nougat x 48 unidades (264 g neto)",
      category: "Golosinas",
      price: 4100,
      unit: "C/U $85,42 — Display x 48",
      image: BASE_DIR + "042_Oblita_cod_011.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-58",
      code: "saladix-tira-6",
      codes: ["saladix-tira-6"],
      name: "Saladix Tira x 6 un (40 g)",
      category: "Galletitas y Snacks",
      price: 4900,
      unit: "C/U $816,66 — Tira x 6 · Jamón, Pizza",
      image: BASE_DIR + "003_SALADIX.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Jamón", code: "saladix-tira-6", price: 4900, presentation: "Tira x 6 ($816,66 c/u)", image: BASE_DIR + "003_SALADIX.jpg" },
        { name: "Pizza", code: "saladix-tira-6", price: 4900, presentation: "Tira x 6 ($816,66 c/u)", image: BASE_DIR + "003_SALADIX.jpg" }
      ]
    },
    {
      id: "oferta-20261130-59",
      code: "107",
      codes: ["107", "0107"],
      name: "Misky Gomas x 500 g - Dientitos (Caja x 12 un)",
      category: "Golosinas",
      price: 60000,
      unit: "C/U $5.000 (Caja x 12 = $60.000)",
      image: BASE_DIR + "004_Arcor_cod_107.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-60",
      code: "17",
      codes: ["17", "017", "0017"],
      name: "Alteza Chocolate Taza x 90 g (Tableta para el hogar)",
      category: "Golosinas",
      price: 1990,
      unit: "C/U",
      image: BASE_DIR + "001_Alteza_cod_17.jpg",
      offerWeek: "30/11 al 04/12",
      inStock: true
    },
    {
      id: "oferta-20261130-61",
      code: "129",
      codes: ["129", "0129"],
      name: "Caramelos Arcor (Menta Cristal / Miel Cristal c/Menta)",
      category: "Golosinas",
      price: 12900,
      unit: "Menta Cristal x 810 g ($12.900) · Miel & Menta x 335 g ($4.940)",
      image: BASE_DIR + "002_Arcor_cod_129.png",
      offerWeek: "30/11 al 04/12",
      inStock: true,
      variants: [
        { name: "Menta Cristal x 810 g", code: "129", price: 12900, presentation: "Bolsa 810 g", image: BASE_DIR + "002_Arcor_cod_129.png" },
        { name: "Miel & Menta x 335 g", code: "129", price: 4940, presentation: "Bolsa 335 g", image: BASE_DIR + "002_Arcor_cod_129.png" }
      ]
    }
  ];

  const uniqueOffers = weeklyOffers.map((item, index) => ({
    ...item,
    id: `oferta-20261130-${String(index + 1).padStart(2, "0")}`
  }));

  window.CATALOG_PRODUCTS_BATCH101 = uniqueOffers;
  window.WEEKLY_OFFERS_20261130 = uniqueOffers;
})();
// Actualización automática de precios, stock y novedades - PDF 01/12/2026
(() => {
  const UPDATES_BY_CODE = {
    // Subas y bajas de precio
    "0449": { price: 9300, inStock: true },
    "0026": { price: 9300, inStock: true },
    "0027": { price: 9300, inStock: true },
    "182":  { price: 490,  inStock: true },
    "183":  { price: 490,  inStock: true },
    "0617": { price: 4200, inStock: false },
    "273":  { price: 4920, inStock: true },
    "6690": { price: 1350, inStock: true },
    "309":  { price: 1980, inStock: true },
    "13004":{ price: 690,  inStock: true },
    "0529": { price: 2000, inStock: true },
    "0143": { price: 1890, inStock: true },
    "6686": { price: 2480, inStock: true },
    "122":  { price: 4900, inStock: true },
    "6672": { price: 1290, inStock: true },
    "349":  { price: 1290, inStock: true },
    "0208": { price: 1460, inStock: true },
    "0209": { price: 990,  inStock: true },
    "327":  { price: 4600, inStock: true },
    "96370":{ price: 19300,inStock: true },
    "0282": { price: 19300,inStock: true },
    "0353": { price: 1299, inStock: true },
    "0354": { price: 1299, inStock: true },
    "0355": { price: 970,  inStock: true },
    "0356": { price: 970,  inStock: true },
    "0682": { price: 1320, inStock: true },
    "96346":{ price: 2600, inStock: true },
    "356":  { price: 15120,inStock: true },
    "432":  { price: 13320,inStock: true },
    "218":  { price: 2590, inStock: true },
    "12000":{ price: 12800,inStock: false },
    "96368":{ price: 12800,inStock: true },
    "89031":{ price: 19000,inStock: true },
    "0580": { price: 1525, inStock: true },
    "96352":{ price: 1590, inStock: true },
    "6696": { price: 4920, inStock: true },
    "0445": { price: 9800, inStock: true },
    "239":  { price: 1290, inStock: true },
    "0653": { price: 1150, inStock: true },
    "6680": { price: 1150, inStock: true },
    "0421": { price: 1150, inStock: true },
    "300":  { price: 1150, inStock: true },
    "96342":{ price: 1150, inStock: true },
    "336":  { price: 4200, inStock: true },
    "337":  { price: 4200, inStock: true },
    "0713": { price: 4200, inStock: true },
    "0714": { price: 4200, inStock: true },
    "341":  { price: 4200, inStock: true },
    "338":  { price: 4200, inStock: true },
    "340":  { price: 4200, inStock: true },
    "0716": { price: 2500, inStock: true },
    "0098": { price: 11500,inStock: true },
    "0493": { price: 1150, inStock: true },
    "00514":{ price: 10800,inStock: true },
    "0522": { price: 10800,inStock: true },
    "284":  { price: 10800,inStock: true },
    "0348": { price: 4900, inStock: true },
    "0496": { price: 4900, inStock: true },
    "0516": { price: 4900, inStock: true },
    "0524": { price: 2690, inStock: true },
    "0513": { price: 2200, inStock: true },
    "302":  { price: 1499, inStock: true },
    "0561": { price: 770,  inStock: true },
    "0560": { price: 1940, inStock: true },
    "0567": { price: 8400, inStock: true },
    "0575": { price: 890,  inStock: true },
    "307":  { price: 1525, inStock: true },
    "6682": { price: 1525, inStock: true },
    "394":  { price: 1890, inStock: true },
    "0745": { price: 1890, inStock: true },
    "379":  { price: 5500, inStock: true },

    // Reingresos de stock (sin cambio de precio)
    "96395":{ inStock: true },
    "96404":{ inStock: true },
    "96387":{ inStock: true },
    "325":  { inStock: true },
    "157":  { inStock: true },

    // Bajas de stock (pasan a SIN STOCK)
    "243":  { inStock: false },
    "0179": { inStock: false },
    "0212": { inStock: false },
    "0163": { inStock: false },
    "6685": { inStock: false },
    "0134": { inStock: false },
    "0194": { inStock: false },
    "316":  { inStock: false },
    "260":  { inStock: false },
    "0452": { inStock: false },
    "0472": { inStock: false },
    "0473": { inStock: false },
    "0586": { inStock: false },
    "0466": { inStock: false },

    // Cambios de variante / descripción sobre mismo código
    "0075": { name: "Sandía · 500 g", price: 5000, inStock: true },
    "0140": { fullName: "Secador de Piso Goma Negro Nº 50", price: 1920, inStock: true },
    "085":  { name: "Con Menta", price: 1525, inStock: true },
    "529":  { name: "Té Verde y Burrito", price: 1525, inStock: true },
    "0751": { name: "Boldo", price: 1890, inStock: true },

    // Corrección página 9 del PDF (desfase de precios)
    "105":  { price: 4720, inStock: false },
    "0752": { price: 5900, inStock: true },
    "434":  { price: 4900, inStock: true },
    "0395": { price: 9900, inStock: true },
    "0226": { price: 4800, inStock: true },
    "0811": { price: 825,  inStock: true },
    "0442": { price: 1080, inStock: true },
    "0444": { price: 1990, inStock: true },
    "96406":{ price: 3790, inStock: true },
    "499":  { price: 3690, inStock: true },
    "0510": { price: 3990, inStock: true },
    "494":  { price: 3990, inStock: false },
    "0446": { price: 1030, inStock: true },
    "0609": { price: 890,  inStock: true }
  };

  // Recorrer todos los lotes cargados (1 a 100) y aplicar cambios
  for (let i = 1; i <= 100; i++) {
    const batch = window[`CATALOG_PRODUCTS_BATCH${i}`];
    if (!Array.isArray(batch)) continue;

    for (let j = batch.length - 1; j >= 0; j--) {
      const item = batch[j];

      // Eliminar productos dados de baja del catálogo (Fideos Mostachol 0161 y Jorgito Choc Blanco 523)
      if (item.code === "0161" || item.code === "523") {
        batch.splice(j, 1);
        continue;
      }

      // Si tiene variantes (familia de productos)
      if (Array.isArray(item.variants) && item.variants.length > 0) {
        for (let k = item.variants.length - 1; k >= 0; k--) {
          const v = item.variants[k];
          if (v.code === "0161" || v.code === "523") {
            item.variants.splice(k, 1);
            item.codes = (item.codes || []).filter(c => c !== v.code);
            item.skuCount = item.variants.length;
            continue;
          }
          const upd = UPDATES_BY_CODE[v.code];
          if (upd) {
            if (upd.price !== undefined) v.price = upd.price;
            if (upd.inStock !== undefined) v.inStock = upd.inStock;
            if (upd.name) v.name = upd.name;
          }
        }
      } else {
        // Producto individual
        const upd = UPDATES_BY_CODE[item.code];
        if (upd) {
          if (upd.price !== undefined) item.price = upd.price;
          if (upd.inStock !== undefined) item.inStock = upd.inStock;
          if (upd.fullName) item.name = upd.fullName;
        }
      }
    }
  }

  // Agregar los 2 artículos nuevos del PDF 01/12
  const batch1 = window.CATALOG_PRODUCTS_BATCH1 || [];
  const pozoBudin = batch1.find(p => p.id === "catalog-pozo-budines") ||
                    Array.from({ length: 100 }, (_, i) => window[`CATALOG_PRODUCTS_BATCH${i + 1}`] || [])
                         .flat()
                         .find(p => Array.isArray(p.codes) && p.codes.includes("0653"));

  if (pozoBudin && !pozoBudin.codes.includes("523")) {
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

  const goodShow = Array.from({ length: 100 }, (_, i) => window[`CATALOG_PRODUCTS_BATCH${i + 1}`] || [])
                        .flat()
                        .find(p => Array.isArray(p.codes) && p.codes.includes("0288"));

  const batch102 = [];
  if (goodShow && !goodShow.codes.includes("0161")) {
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
  } else if (!goodShow) {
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

  window.CATALOG_PRODUCTS_BATCH102 = batch102;
})();
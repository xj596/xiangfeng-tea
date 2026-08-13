/* ============================================================
   Xiangfeng Tea Group — Product Data & Search Engine
   ============================================================
   - 32 product entries (incl. matcha merged into Green)
   - Structured images: images[standard].{dry,liquor} for
     conventional / eu / organic standards
   - helper accessors: getName, getProductImages, getPrimaryImage,
     getLiquorImage, hasLiquor
   - filterProducts / getProductById / getRelatedProducts /
     featured carousel (startCarousel)
   ============================================================ */

const XF_Products = (() => {
  /* ---------- Full Product Array ---------- */
  const products = [

    {
      id: "green-gunpowder",
      name: { en: "Gunpowder Tea (Zhu Cha)", zh: "\u73e0\u8336" },
      nameKey: "Gunpowder Tea (Zhu Cha)",
      catKey: "products.catGreen",
      region: "products.regionZhejiang",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf75",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Gunpowder tea (Zhu Cha) is a classic Chinese green tea rolled into small pellets. Available grades: 3505 A05, 3505AAA, 3505AA, 3505A, 3505B, 9372, 9373, 9374, 9375, 9501, 9502.", zh: "\u73e0\u8336\uff08Gunpowder\uff09\u662f\u4e2d\u56fd\u7ecf\u5178\u7eff\u8336\uff0c\u5916\u5f62\u5377\u66f2\u5982\u9897\u7c92\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a3505 A05\u30013505AAA\u30013505AA\u30013505A\u30013505B\u30019372\u30019373\u30019374\u30019375\u30019501\u30019502\u3002" },
      descriptionKey: "Gunpowder tea (Zhu Cha) is a classic Chinese green tea rolled into small pellets. Available grades: 3505 A05, 3505AAA, 3505AA, 3505A, 3505B, 9372, 9373, 9374, 9375, 9501, 9502.",
      specs: {
        origin: "Zhejiang, China",
        packaging: "25kg/bag, 1kg/foil bag",
        minOrder: "100kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["green-chummee", "green-xiumei"]
    },

    {
      id: "green-chummee",
      name: { en: "Chun Mee (Mei Cha)", zh: "\u7709\u8336" },
      nameKey: "Chun Mee (Mei Cha)",
      catKey: "products.catGreen",
      region: "products.regionZhejiang",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf43",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Chun Mee (Mei Cha) is a popular eyebrow-shaped green tea. Available grades: 41022AAA, 41022AA, 41022A, 9371AA, 9371A, 9370, 9369, 9368, 9367, 9366, 3010, 3008.", zh: "\u7709\u8336\uff08Chun Mee / Mei Cha\uff09\u662f\u5e7f\u53d7\u6b22\u8fce\u7684\u7709\u5f62\u7eff\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a41022AAA\u300141022AA\u300141022A\u30019371AA\u30019371A\u30019370\u30019369\u30019368\u30019367\u30019366\u30013010\u30013008\u3002" },
      descriptionKey: "Chun Mee (Mei Cha) is a popular eyebrow-shaped green tea. Available grades: 41022AAA, 41022AA, 41022A, 9371AA, 9371A, 9370, 9369, 9368, 9367, 9366, 3010, 3008.",
      specs: {
        origin: "Zhejiang, China",
        packaging: "25kg/bag, 1kg/foil bag",
        minOrder: "100kg",
        certifications: "EU Organic"
      },
      relatedIds: ["green-gunpowder", "green-xiumei"]
    },

    {
      id: "green-xiumei",
      name: { en: "Xiu Mei Green Tea", zh: "\u79c0\u7709" },
      nameKey: "Xiu Mei Green Tea",
      catKey: "products.catGreen",
      region: "products.regionZhejiang",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf3f",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Xiu Mei is a fine-leaf green tea. Available grades: Xiu Mei A, Xiu Mei.", zh: "\u79c0\u7709\u4e3a\u7ec6\u5ae9\u7eff\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u79c0\u7709 A\u3001\u79c0\u7709\u3002" },
      descriptionKey: "Xiu Mei is a fine-leaf green tea. Available grades: Xiu Mei A, Xiu Mei.",
      specs: {
        origin: "Zhejiang, China",
        packaging: "25kg/bag, 1kg/bag",
        minOrder: "100kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["green-gunpowder", "green-chummee"]
    },

    {
      id: "green-snail",
      name: { en: "Green Snail (Bi Luo Chun)", zh: "\u7eff\u87ba" },
      nameKey: "Green Snail (Bi Luo Chun)",
      catKey: "products.catGreen",
      region: "products.regionHunan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf00",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Green Snail (Bi Luo Chun) is a spiral-rolled green tea. Available grades: Green Snail 3A, Green Snail 2A, Green Snail A.", zh: "\u7eff\u87ba\uff08\u78a7\u87ba\u6625\uff09\u4e3a\u87ba\u65cb\u5377\u66f2\u5f62\u7eff\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u7eff\u87ba 3A\u3001\u7eff\u87ba 2A\u3001\u7eff\u87ba A\u3002" },
      descriptionKey: "Green Snail (Bi Luo Chun) is a spiral-rolled green tea. Available grades: Green Snail 3A, Green Snail 2A, Green Snail A.",
      specs: {
        origin: "Hunan, China",
        packaging: "20kg/bag, 500g/box",
        minOrder: "100kg",
        certifications: "EU Organic"
      },
      relatedIds: ["green-gunpowder", "green-sencha"]
    },

    {
      id: "green-fanning",
      name: { en: "Green Tea Fanning", zh: "\u7eff\u788e" },
      nameKey: "Green Tea Fanning",
      catKey: "products.catGreen",
      region: "products.regionHunan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83d\udd2c",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Green Tea Fanning is broken-leaf green tea ideal for tea bags. Available grades: Green Tea Fanning 3A, 2A, 2A, Fanning, Fanning.", zh: "\u7eff\u788e\u4e3a Broken-leaf \u7eff\u8336\uff0c\u9002\u5408\u888b\u6ce1\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u7eff\u788e 3A\u30012A\u30012A\u3001\u788e\u3001\u788e\u3002" },
      descriptionKey: "Green Tea Fanning is broken-leaf green tea ideal for tea bags. Available grades: Green Tea Fanning 3A, 2A, 2A, Fanning, Fanning.",
      specs: {
        origin: "Hunan, China",
        packaging: "25kg/bag",
        minOrder: "100kg",
        certifications: "HACCP, ISO 22000"
      },
      relatedIds: ["green-chummee", "green-xiumei"]
    },

    {
      id: "green-wulu",
      name: { en: "Wulu Tea (Xiang Cha)", zh: "\u9999\u8336" },
      nameKey: "Wulu Tea (Xiang Cha)",
      catKey: "products.catGreen",
      region: "products.regionHunan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\u2601\ufe0f",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["organic"],
      description: { en: "Wulu (Xiang Cha) is a fragrant green tea. Available grades: WULU AAA, WULU AA, WULU.", zh: "\u9999\u8336\uff08Wulu / Xiang Cha\uff09\u4e3a\u6e05\u9999\u578b\u7eff\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1aWULU AAA\u3001WULU AA\u3001WULU\u3002" },
      descriptionKey: "Wulu (Xiang Cha) is a fragrant green tea. Available grades: WULU AAA, WULU AA, WULU.",
      specs: {
        origin: "Hunan, China",
        packaging: "25kg/bag, 500g/box",
        minOrder: "100kg",
        certifications: "USDA Organic"
      },
      relatedIds: ["green-snail", "green-sencha"]
    },

    {
      id: "green-sencha",
      name: { en: "Sencha (Zheng Qing)", zh: "\u84b8\u9752" },
      nameKey: "Sencha (Zheng Qing)",
      catKey: "products.catGreen",
      region: "products.regionZhejiang",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf8b",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Steamed green tea (Sencha / Zheng Qing) using Japanese-style steam processing. Available grades: Sencha 3A, 3A, 2A, 2A, A, Sencha.", zh: "\u84b8\u9752\uff08Sencha / Zheng Qing\uff09\u91c7\u7528\u65e5\u5f0f\u84b8\u6c7d\u6740\u9752\u5de5\u827a\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u84b8\u9752 3A\u30013A\u30012A\u30012A\u3001A\u3001Sencha\u3002" },
      descriptionKey: "Steamed green tea (Sencha / Zheng Qing) using Japanese-style steam processing. Available grades: Sencha 3A, 3A, 2A, 2A, A, Sencha.",
      specs: {
        origin: "Zhejiang, China",
        packaging: "20kg/bag, 200g/box",
        minOrder: "100kg",
        certifications: "EU Organic, JAS Organic"
      },
      relatedIds: ["green-wulu", "green-premium"]
    },

    {
      id: "green-premium",
      name: { en: "Premium Famous Green Teas", zh: "\u540d\u4f18\u7eff\u8336" },
      nameKey: "Premium Famous Green Teas",
      catKey: "products.catGreen",
      region: "products.regionHunan",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\u2b50",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Premium famous green teas from top regions. Available varieties: Maofeng No.1, Xiangxi Maojian A, Xiangxi Maojian, Luosi Maojian, Maojian, Anji White Tea, Golden Tea, Longjing AA, Longjing A, Longjing.", zh: "\u540d\u4f18\u7eff\u8336\u7cbe\u9009\u81ea\u6838\u5fc3\u4ea7\u533a\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u6bdb\u5cf01\u53f7\u3001\u6e58\u897f\u6bdb\u5c16\u5355\u82bd\u3001\u6e58\u897f\u6bdb\u5c16\u4e00\u82bd\u4e00\u53f6\u3001\u87ba\u4e1d\u6bdb\u5c16\u3001\u6bdb\u5c16\u3001\u5b89\u5409\u767d\u8336\u3001\u9ec4\u91d1\u8336\u3001\u9f99\u4e95\u7279\u7ea7\u3001\u9f99\u4e95\u4e00\u7ea7\u3001\u9f99\u4e95\u3002" },
      descriptionKey: "Premium famous green teas from top regions. Available varieties: Maofeng No.1, Xiangxi Maojian A, Xiangxi Maojian, Luosi Maojian, Maojian, Anji White Tea, Golden Tea, Longjing AA, Longjing A, Longjing.",
      specs: {
        origin: "Hunan / Zhejiang, China",
        packaging: "20kg/bag, 250g/tin",
        minOrder: "100kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["green-sencha", "green-others"]
    },

    {
      id: "green-others",
      name: { en: "Other Green Teas", zh: "\u5176\u4ed6\u7eff\u8336" },
      nameKey: "Other Green Teas",
      catKey: "products.catGreen",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf43",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Other specialty green teas. Available varieties: Xiao Maojian No.1, Stir-fried Green Tea Super Premium, Stir-fried Green Tea A, Yunnan Baked Xiao Maojian, Yunnan Straight-Leaf Green Tea, Yunnan Straight-Leaf Green Tea Grade 1, 8810, 4011.", zh: "\u5176\u4ed6\u7279\u8272\u7eff\u8336\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u5c0f\u6bdb\u5c161\u53f7\u3001\u7092\u7eff\u7279\u4f18\u7ea7\u3001\u7092\u7effA\u3001\u4e91\u5357\u70d8\u9752\u5c0f\u6bdb\u5c16\u3001\u4e91\u5357\u76f4\u6761\u3001\u4e91\u5357\u76f4\u6761\u4e00\u7ea7\u30018810\u30014011\u3002" },
      descriptionKey: "Other specialty green teas. Available varieties: Xiao Maojian No.1, Stir-fried Green Tea Super Premium, Stir-fried Green Tea A, Yunnan Baked Xiao Maojian, Yunnan Straight-Leaf Green Tea, Yunnan Straight-Leaf Green Tea Grade 1, 8810, 4011.",
      specs: {
        origin: "Yunnan / Hunan, China",
        packaging: "25kg/bag, 500g/bag",
        minOrder: "100kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["green-premium", "green-fanning"]
    },

    {
      id: "green-matcha",
      name: { en: "Matcha", zh: "\u62b9\u8336" },
      nameKey: "Matcha",
      catKey: "products.catGreen",
      region: "products.regionZhejiang",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf75",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Stone-ground matcha from shade-grown tea leaves. Available grades: Matcha 5A, Matcha 4A, Matcha 3A, Matcha A. (No tea soup image.)", zh: "\u62b9\u8336\u7531\u906e\u836b\u683d\u57f9\u8336\u53f6\u77f3\u78e8\u7814\u78e8\u800c\u6210\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u62b9\u8336 5A\u30014A\u30013A\u3001A\u3002\uff08\u65e0\u8336\u6c64\uff09" },
      descriptionKey: "Stone-ground matcha from shade-grown tea leaves. Available grades: Matcha 5A, Matcha 4A, Matcha 3A, Matcha A. (No tea soup image.)",
      specs: {
        origin: "Zhejiang, China",
        packaging: "20kg/bag, 30g/can, 100g/bag",
        minOrder: "50kg",
        certifications: "EU Organic, USDA Organic, JAS Organic"
      },
      relatedIds: ["green-sencha", "green-premium"]
    },

    {
      id: "black-fanning",
      name: { en: "Black Tea Fanning", zh: "\u7ea2\u788e" },
      nameKey: "Black Tea Fanning",
      catKey: "products.catBlack",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83d\udd34",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic", "conventional"],
      description: { en: "Broken-leaf black tea ideal for tea bags and blending. Available grades: Black Tea Fanning 2A, A, A, Fanning, Fanning, Black Tea CTC, Black Tea CTC.", zh: "\u7ea2\u788e\u4e3a Broken-leaf \u7ea2\u8336\uff0c\u9002\u5408\u888b\u6ce1\u4e0e\u62fc\u914d\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u7ea2\u788e 2A\u3001A\u3001A\u3001\u788e\u3001\u788e\u3001\u7ea2CTC\u3001\u7ea2CTC\u3002" },
      descriptionKey: "Broken-leaf black tea ideal for tea bags and blending. Available grades: Black Tea Fanning 2A, A, A, Fanning, Fanning, Black Tea CTC, Black Tea CTC.",
      specs: {
        origin: "Yunnan, China",
        packaging: "30kg/bag",
        minOrder: "100kg",
        certifications: "EU Organic, Rainforest Alliance"
      },
      relatedIds: ["black-tea", "black-premium"]
    },

    {
      id: "black-tea",
      name: { en: "Black Tea (Hong Tiao Cha)", zh: "\u7ea2\u6761\u8336" },
      nameKey: "Black Tea (Hong Tiao Cha)",
      catKey: "products.catBlack",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83e\uded5",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic", "conventional"],
      description: { en: "Whole-leaf black tea (Hong Tiao Cha). Available varieties: Premium Dian Hong Black Tea, Black Tea OP, Black Tea Grade 5, 4, 3, 2, 1, 1.", zh: "\u7ea2\u6761\u8336\uff08Hong Tiao Cha\uff09\u4e3a\u6574\u53f6\u7ea2\u8336\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u6ec7\u7ea2\u7279\u7ea7\u3001\u7ea2OP\u3001\u7ea2\u8336\u4e94\u7ea7\u3001\u56db\u7ea7\u3001\u4e09\u7ea7\u3001\u4e8c\u7ea7\u3001\u4e00\u7ea7\u3001\u4e00\u7ea7\u3002" },
      descriptionKey: "Whole-leaf black tea (Hong Tiao Cha). Available varieties: Premium Dian Hong Black Tea, Black Tea OP, Black Tea Grade 5, 4, 3, 2, 1, 1.",
      specs: {
        origin: "Yunnan, China",
        packaging: "25kg/bag, 500g/box",
        minOrder: "100kg",
        certifications: "EU Organic, ISO 22000"
      },
      relatedIds: ["black-fanning", "black-premium"]
    },

    {
      id: "black-premium",
      name: { en: "Premium Famous Black Teas", zh: "\u540d\u4f18\u7ea2\u8336" },
      nameKey: "Premium Famous Black Teas",
      catKey: "products.catBlack",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83c\udfc6",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Premium famous black teas. Available varieties: Red Maofeng, Golden Needle Black Tea, Floral Souchong, Golden Peony No.1.", zh: "\u540d\u4f18\u7ea2\u8336\u7cbe\u9009\u81ea\u4f18\u8d28\u4ea7\u533a\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u7ea2\u6bdb\u5cf0\u3001\u91d1\u9488\u7ea2\u8336\u3001\u82b1\u9999\u5c0f\u79cd\u3001\u91d1\u7261\u4e391\u53f7\u3002" },
      descriptionKey: "Premium famous black teas. Available varieties: Red Maofeng, Golden Needle Black Tea, Floral Souchong, Golden Peony No.1.",
      specs: {
        origin: "Fujian / Yunnan, China",
        packaging: "20kg/bag, 250g/tin",
        minOrder: "100kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["black-tea", "black-fanning"]
    },

    {
      id: "puer-fanning",
      name: { en: "Pu'er Tea Fanning", zh: "\u666e\u6d31\u788e" },
      nameKey: "Pu'er Tea Fanning",
      catKey: "products.catPuer",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83d\udfe4",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Fermented Pu-erh tea fanning (broken-leaf) for tea bags and blending. Ripened and aged for deep, earthy flavor.", zh: "\u666e\u6d31\u788e\uff08\u719f\u788e\u76ee\u8336\uff09\u4e3a\u53d1\u9175\u666e\u6d31\u7684\u788e\u8336\uff0c\u9002\u5408\u888b\u6ce1\u4e0e\u62fc\u914d\uff0c\u9648\u9999\u9187\u539a\u3002" },
      descriptionKey: "Fermented Pu-erh tea fanning (broken-leaf) for tea bags and blending. Ripened and aged for deep, earthy flavor.",
      specs: {
        origin: "Yunnan, China",
        packaging: "25kg/bag",
        minOrder: "100kg",
        certifications: "HACCP, ISO 22000"
      },
      relatedIds: ["puer-fermented", "puer-fossil"]
    },

    {
      id: "puer-fermented",
      name: { en: "Fermented Pu'er (Shou Pu)", zh: "\u719f\u666e" },
      nameKey: "Fermented Pu'er (Shou Pu)",
      catKey: "products.catPuer",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf42",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Fermented (ripe) Pu-erh tea with rich, mellow taste. Wet-pile fermented for smooth, earthy character with sweet aftertaste.", zh: "\u719f\u666e\uff08Shou Pu\uff09\u7ecf\u6e25\u5806\u53d1\u9175\uff0c\u6ecb\u5473\u9187\u539a\u987a\u6ed1\uff0c\u5e26\u751c\u6da6\u56de\u7518\u3002" },
      descriptionKey: "Fermented (ripe) Pu-erh tea with rich, mellow taste. Wet-pile fermented for smooth, earthy character with sweet aftertaste.",
      specs: {
        origin: "Yunnan, China",
        packaging: "40kg/bag, 357g/cake",
        minOrder: "100kg",
        certifications: "Rainforest Alliance"
      },
      relatedIds: ["puer-fanning", "puer-fossil"]
    },

    {
      id: "puer-fossil",
      name: { en: "Tea Fossil (Cha Hua Shi)", zh: "\u8336\u5316\u77f3" },
      nameKey: "Tea Fossil (Cha Hua Shi)",
      catKey: "products.catPuer",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\u2728",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Tea Fossil (Cha Hua Shi) is a premium-grade Pu-erh made from ancient tree buds, naturally crystallized during fermentation. Exceptionally smooth and sweet.", zh: "\u8336\u5316\u77f3\uff08Cha Hua Shi\uff09\u4ee5\u53e4\u6811\u82bd\u5934\u5236\u6210\uff0c\u53d1\u9175\u4e2d\u81ea\u7136\u7ed3\u6676\uff0c\u6c64\u611f\u6781\u987a\u6ed1\u7518\u751c\u3002" },
      descriptionKey: "Tea Fossil (Cha Hua Shi) is a premium-grade Pu-erh made from ancient tree buds, naturally crystallized during fermentation. Exceptionally smooth and sweet.",
      specs: {
        origin: "Yunnan, China",
        packaging: "20kg/bag, 200g/box",
        minOrder: "100kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["puer-fermented", "puer-cake"]
    },

    {
      id: "puer-cake",
      name: { en: "Pu'er Tea Cakes", zh: "\u666e\u6d31\u997c" },
      nameKey: "Pu'er Tea Cakes",
      catKey: "products.catPuer",
      region: "products.regionYunnan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83e\uded4",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Compressed Pu-erh tea cakes, available in 3 varieties. Aged for depth and complexity. Traditional stone-pressed cakes. (No tea soup image.)", zh: "\u666e\u6d31\u997c\u4e3a\u7d27\u538b\u666e\u6d31\u8336\u997c\uff0c\u5171 3 \u6b3e\uff0c\u8d8a\u9648\u8d8a\u9999\uff0c\u4f20\u7edf\u77f3\u6a21\u538b\u5236\u3002\uff08\u65e0\u8336\u6c64\uff09" },
      descriptionKey: "Compressed Pu-erh tea cakes, available in 3 varieties. Aged for depth and complexity. Traditional stone-pressed cakes. (No tea soup image.)",
      specs: {
        origin: "Yunnan, China",
        packaging: "357g/cake, 5 cakes/stack",
        minOrder: "100kg",
        certifications: "HACCP"
      },
      relatedIds: ["puer-fossil", "puer-fanning"]
    },

    {
      id: "white-silver-needle",
      name: { en: "Silver Needle (Bai Hao Yin Zhen)", zh: "\u767d\u6beb\u94f6\u9488" },
      nameKey: "Silver Needle (Bai Hao Yin Zhen)",
      catKey: "products.catWhite",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83e\udd0d",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Silver Needle (Bai Hao Yin Zhen) \u2014 premium white tea made entirely of buds. Available grades: Silver Needle AA, Silver Needle A, Silver Needle.", zh: "\u767d\u6beb\u94f6\u9488\u4e3a\u5168\u82bd\u767d\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u94f6\u9488 AA\u3001\u94f6\u9488 A\u3001\u94f6\u9488\u3002" },
      descriptionKey: "Silver Needle (Bai Hao Yin Zhen) \u2014 premium white tea made entirely of buds. Available grades: Silver Needle AA, Silver Needle A, Silver Needle.",
      specs: {
        origin: "Fujian, China",
        packaging: "15kg/bag, 100g/box",
        minOrder: "100kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["white-peony", "white-dragon-pearl"]
    },

    {
      id: "white-peony",
      name: { en: "White Peony (Bai Mu Dan)", zh: "\u767d\u7261\u4e39" },
      nameKey: "White Peony (Bai Mu Dan)",
      catKey: "products.catWhite",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf3a",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "White Peony (Bai Mu Dan) \u2014 white tea with buds and leaves. Available grades: White Peony AA, White Peony A, White Peony.", zh: "\u767d\u7261\u4e39\u4e3a\u542b\u82bd\u5e26\u53f6\u7684\u767d\u8336\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u767d\u7261\u4e39 AA\u3001\u767d\u7261\u4e39 A\u3001\u767d\u7261\u4e39\u3002" },
      descriptionKey: "White Peony (Bai Mu Dan) \u2014 white tea with buds and leaves. Available grades: White Peony AA, White Peony A, White Peony.",
      specs: {
        origin: "Fujian, China",
        packaging: "20kg/bag, 250g/box",
        minOrder: "100kg",
        certifications: "EU Organic"
      },
      relatedIds: ["white-silver-needle", "white-dragon-pearl"]
    },

    {
      id: "white-dragon-pearl",
      name: { en: "White Dragon Pearl", zh: "\u767d\u9f99\u73e0" },
      nameKey: "White Dragon Pearl",
      catKey: "products.catWhite",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83d\udc09",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "White Dragon Pearl \u2014 hand-rolled white tea pearls. Delicate, sweet, and smooth with a floral aroma.", zh: "\u767d\u9f99\u73e0\u4e3a\u624b\u5de5\u63c9\u637b\u7684\u767d\u8336\u73e0\uff0c\u6e05\u751c\u987a\u6ed1\uff0c\u82b1\u9999\u660e\u663e\u3002" },
      descriptionKey: "White Dragon Pearl \u2014 hand-rolled white tea pearls. Delicate, sweet, and smooth with a floral aroma.",
      specs: {
        origin: "Fujian, China",
        packaging: "10kg/bag, 100g/jar",
        minOrder: "50kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["white-silver-needle", "white-peony"]
    },

    {
      id: "white-fanning",
      name: { en: "White Tea Fanning", zh: "\u767d\u8336\u788e" },
      nameKey: "White Tea Fanning",
      catKey: "products.catWhite",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf3f",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Broken-leaf white tea fanning for tea bags. Available grades: White Tea Fanning A, White Tea Fanning.", zh: "\u767d\u8336\u788e\u4e3a Broken-leaf \u767d\u8336\uff0c\u9002\u5408\u888b\u6ce1\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u767d\u8336\u788e A\u3001\u767d\u8336\u788e\u3002" },
      descriptionKey: "Broken-leaf white tea fanning for tea bags. Available grades: White Tea Fanning A, White Tea Fanning.",
      specs: {
        origin: "Fujian, China",
        packaging: "25kg/bag",
        minOrder: "100kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["white-peony", "white-silver-needle"]
    },

    {
      id: "flower-large-leaf",
      name: { en: "Large-leaf Scented Tea", zh: "\u5927\u53f6\u79cd\u82b1\u8336" },
      nameKey: "Large-leaf Scented Tea",
      catKey: "products.catFlower",
      region: "products.regionHunan",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf38",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Large-leaf scented tea \u2014 a fragrant flower tea made from large-leaf tea base. Aromatic and smooth.", zh: "\u5927\u53f6\u79cd\u82b1\u8336\u4ee5\u5927\u53f6\u8336\u4e3a\u576f\uff0c\u9999\u6c14\u99a5\u90c1\uff0c\u6ecb\u5473\u67d4\u987a\u3002" },
      descriptionKey: "Large-leaf scented tea \u2014 a fragrant flower tea made from large-leaf tea base. Aromatic and smooth.",
      specs: {
        origin: "Hunan, China",
        packaging: "25kg/bag, 500g/box",
        minOrder: "100kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["flower-jasmine", "flower-jasmine-pearl"]
    },

    {
      id: "flower-jasmine",
      name: { en: "Jasmine Tea", zh: "\u8309\u8389\u82b1\u8336" },
      nameKey: "Jasmine Tea",
      catKey: "products.catFlower",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf3c",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic", "conventional"],
      description: { en: "Classic jasmine tea, scented with fresh jasmine blossoms. Available varieties: Jasmine Tea No.1, Jasmine Tea No.3.", zh: "\u8309\u8389\u82b1\u8336\u4ee5\u65b0\u9c9c\u8309\u8389\u9c9c\u82b1\u7aa8\u5236\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u8309\u8389\u82b1\u83361\u53f7\u3001\u8309\u8389\u82b1\u83363\u53f7\u3002" },
      descriptionKey: "Classic jasmine tea, scented with fresh jasmine blossoms. Available varieties: Jasmine Tea No.1, Jasmine Tea No.3.",
      specs: {
        origin: "Fujian, China",
        packaging: "25kg/bag, 500g/jar",
        minOrder: "100kg",
        certifications: "EU Organic, ISO 22000"
      },
      relatedIds: ["flower-large-leaf", "flower-jasmine-pearl"]
    },

    {
      id: "flower-jasmine-pearl",
      name: { en: "Jasmine Dragon Pearl", zh: "\u8309\u8389\u9f99\u73e0" },
      nameKey: "Jasmine Dragon Pearl",
      catKey: "products.catFlower",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83d\udc32",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Jasmine Dragon Pearl \u2014 hand-rolled tea pearls scented with jasmine. Delicate, sweet, and intensely fragrant.", zh: "\u8309\u8389\u9f99\u73e0\u4e3a\u624b\u5de5\u63c9\u637b\u3001\u8309\u8389\u7aa8\u5236\u7684\u8336\u73e0\uff0c\u6e05\u751c\u9999\u6d53\u3002" },
      descriptionKey: "Jasmine Dragon Pearl \u2014 hand-rolled tea pearls scented with jasmine. Delicate, sweet, and intensely fragrant.",
      specs: {
        origin: "Fujian, China",
        packaging: "10kg/bag, 100g/jar",
        minOrder: "50kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["flower-jasmine", "flower-blooming"]
    },

    {
      id: "flower-blooming",
      name: { en: "Blooming Tea (Gong Yi Hua Cha)", zh: "\u5de5\u827a\u82b1\u8336" },
      nameKey: "Blooming Tea (Gong Yi Hua Cha)",
      catKey: "products.catFlower",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83c\udf37",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Artisan blooming tea (Gong Yi Hua Cha) \u2014 hand-tied tea balls that bloom in water. Available varieties: Daqian Rihong Lychee, Golden Altar (Jin Zhan Yin Tan), Dragon Pearl (Shuang Long Xi Zhu), Lily Fairy (Jasmine & Lily).", zh: "\u5de5\u827a\u82b1\u8336\u4e3a\u624b\u5de5\u6346\u624e\u3001\u5165\u6c34\u7efd\u653e\u7684\u827a\u672f\u8336\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u5927\u5343\u65e5\u7ea2\u8354\u679d\u3001\u91d1\u76cf\u94f6\u575b\u3001\u53cc\u9f99\u620f\u73e0\u3001\u767e\u5408\u4ed9\u5b50\uff08\u8309\u8389\u767e\u5408\uff09\u3002" },
      descriptionKey: "Artisan blooming tea (Gong Yi Hua Cha) \u2014 hand-tied tea balls that bloom in water. Available varieties: Daqian Rihong Lychee, Golden Altar (Jin Zhan Yin Tan), Dragon Pearl (Shuang Long Xi Zhu), Lily Fairy (Jasmine & Lily).",
      specs: {
        origin: "Fujian, China",
        packaging: "5kg/box, 10 balls/box",
        minOrder: "50kg",
        certifications: "ISO 22000, HACCP"
      },
      relatedIds: ["flower-jasmine-pearl", "flower-jasmine"]
    },

    {
      id: "oolong-minbei",
      name: { en: "Minbei Oolong", zh: "\u95fd\u5317\u4e4c\u9f99" },
      nameKey: "Minbei Oolong",
      catKey: "products.catOolong",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf42",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic", "conventional"],
      description: { en: "Minbei (Northern Fujian) Oolong \u2014 rock tea from Wuyi Mountains. Available varieties: Floral Da Hong Pao A, Floral Da Hong Pao, Da Hong Pao No.2, Da Hong Pao No.1.", zh: "\u95fd\u5317\u4e4c\u9f99\uff08\u6b66\u5937\u5ca9\u8336\uff09\u98ce\u5473\u9187\u539a\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u82b1\u9999\u5927\u7ea2\u888dA\u7ea7\u3001\u82b1\u9999\u5927\u7ea2\u888d\u3001\u5927\u7ea2\u888d2\u53f7\u3001\u5927\u7ea2\u888d1\u53f7\u3002" },
      descriptionKey: "Minbei (Northern Fujian) Oolong \u2014 rock tea from Wuyi Mountains. Available varieties: Floral Da Hong Pao A, Floral Da Hong Pao, Da Hong Pao No.2, Da Hong Pao No.1.",
      specs: {
        origin: "Fujian, China",
        packaging: "20kg/bag, 250g/box",
        minOrder: "100kg",
        certifications: "EU Organic, ISO 22000"
      },
      relatedIds: ["oolong-minnan", "oolong-milk"]
    },

    {
      id: "oolong-minnan",
      name: { en: "Minnan Oolong", zh: "\u95fd\u5357\u4e4c\u9f99" },
      nameKey: "Minnan Oolong",
      catKey: "products.catOolong",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83c\udf00",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Minnan (Southern Fujian) Oolong \u2014 including Tieguanyin and Dongding. Available varieties: Dongding Oolong, Floral Tieguanyin A, Floral Tieguanyin, Green Oolong AA, Green Oolong, Rich Aroma Oolong.", zh: "\u95fd\u5357\u4e4c\u9f99\u542b\u94c1\u89c2\u97f3\u4e0e\u51bb\u9876\u3002\u53ef\u4f9b\u54c1\u79cd\uff1a\u51bb\u9876\u4e4c\u9f99\u3001\u82b1\u9999\u94c1\u89c2\u97f3A\u7ea7\u3001\u82b1\u9999\u94c1\u89c2\u97f3\u3001\u7eff\u4e4c\u9f99AA\u3001\u7eff\u4e4c\u9f99\u3001\u6d53\u9999\u4e4c\u9f99\u3002" },
      descriptionKey: "Minnan (Southern Fujian) Oolong \u2014 including Tieguanyin and Dongding. Available varieties: Dongding Oolong, Floral Tieguanyin A, Floral Tieguanyin, Green Oolong AA, Green Oolong, Rich Aroma Oolong.",
      specs: {
        origin: "Fujian, China",
        packaging: "20kg/bag, 250g/box",
        minOrder: "100kg",
        certifications: "EU Organic, USDA Organic"
      },
      relatedIds: ["oolong-minbei", "oolong-milk"]
    },

    {
      id: "oolong-milk",
      name: { en: "Milk Oolong (Nai Xiang)", zh: "\u5976\u9999\u4e4c\u9f99" },
      nameKey: "Milk Oolong (Nai Xiang)",
      catKey: "products.catOolong",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83e\udd5b",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["eu", "organic"],
      description: { en: "Milk Oolong (Nai Xiang) \u2014 naturally creamy and smooth oolong with a sweet, buttery aroma. No artificial flavoring.", zh: "\u5976\u9999\u4e4c\u9f99\uff08Nai Xiang\uff09\u5929\u7136\u5976\u9999\u987a\u6ed1\uff0c\u5e26\u751c\u6da6\u5976\u6cb9\u9999\uff0c\u65e0\u4eba\u5de5\u6dfb\u52a0\u3002" },
      descriptionKey: "Milk Oolong (Nai Xiang) \u2014 naturally creamy and smooth oolong with a sweet, buttery aroma. No artificial flavoring.",
      specs: {
        origin: "Fujian, China",
        packaging: "15kg/bag, 150g/box",
        minOrder: "50kg",
        certifications: "EU Organic"
      },
      relatedIds: ["oolong-minnan", "oolong-ginseng"]
    },

    {
      id: "oolong-ginseng",
      name: { en: "Ginseng Oolong (Ren Shen)", zh: "\u4eba\u53c2\u4e4c\u9f99" },
      nameKey: "Ginseng Oolong (Ren Shen)",
      catKey: "products.catOolong",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample", "products.orderSpecial"],
      emoji: "\ud83e\udeda",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Ginseng Oolong (Ren Shen Wu Long) \u2014 oolong tea rolled with ginseng powder. Energizing and naturally sweet.", zh: "\u4eba\u53c2\u4e4c\u9f99\uff08Ren Shen\uff09\u4e3a\u4e4c\u9f99\u8336\u4e0e\u53c2\u7c89\u63c9\u5236\uff0c\u63d0\u795e\u6e05\u751c\u3002" },
      descriptionKey: "Ginseng Oolong (Ren Shen Wu Long) \u2014 oolong tea rolled with ginseng powder. Energizing and naturally sweet.",
      specs: {
        origin: "Fujian, China",
        packaging: "15kg/bag, 200g/box",
        minOrder: "50kg",
        certifications: "ISO 22000"
      },
      relatedIds: ["oolong-milk", "oolong-fanning"]
    },

    {
      id: "oolong-fanning",
      name: { en: "Oolong Tea Fanning", zh: "\u4e4c\u9f99\u788e" },
      nameKey: "Oolong Tea Fanning",
      catKey: "products.catOolong",
      region: "products.regionFujian",
      orderTypes: ["products.orderBulk", "products.orderSample"],
      emoji: "\ud83d\udd2c",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Broken-leaf oolong tea fanning for tea bags. Available grades: Oolong Tea Fanning A, Oolong Tea Fanning.", zh: "\u4e4c\u9f99\u788e\u4e3a Broken-leaf \u4e4c\u9f99\uff0c\u9002\u5408\u888b\u6ce1\u3002\u53ef\u4f9b\u7b49\u7ea7\uff1a\u4e4c\u9f99\u788e A\u3001\u4e4c\u9f99\u788e\u3002" },
      descriptionKey: "Broken-leaf oolong tea fanning for tea bags. Available grades: Oolong Tea Fanning A, Oolong Tea Fanning.",
      specs: {
        origin: "Fujian, China",
        packaging: "25kg/bag",
        minOrder: "100kg",
        certifications: "HACCP, ISO 22000"
      },
      relatedIds: ["oolong-minnan", "oolong-ginseng"]
    },

    {
      id: "oem-custom-blend",
      name: { en: "OEM Custom Blend", zh: "OEM \u5b9a\u5236\u62fc\u914d" },
      nameKey: "OEM Custom Blend",
      catKey: "products.catOEM",
      region: "products.regionHunan",
      orderTypes: ["products.orderOEM"],
      emoji: "\ud83e\uddea",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Custom tea blending service \u2014 we create unique tea blends tailored to your brand specifications. Choose from our full range of green, black, white, oolong, dark, and flower teas.", zh: "\u5b9a\u5236\u62fc\u914d\u670d\u52a1\u2014\u2014\u6839\u636e\u54c1\u724c\u9700\u6c42\u6253\u9020\u4e13\u5c5e\u8336\u914d\u65b9\uff0c\u53ef\u9009\u7eff\u8336\u3001\u7ea2\u8336\u3001\u767d\u8336\u3001\u4e4c\u9f99\u3001\u9ed1\u8336\u3001\u82b1\u8336\u7b49\u5168\u7cfb\u5217\u3002" },
      descriptionKey: "Custom tea blending service \u2014 we create unique tea blends tailored to your brand specifications. Choose from our full range of green, black, white, oolong, dark, and flower teas.",
      specs: {
        origin: "Hunan / Custom, China",
        packaging: "Custom private label packaging",
        minOrder: "500kg",
        certifications: "As per client requirement"
      },
      relatedIds: ["oem-private-label"]
    },

    {
      id: "oem-private-label",
      name: { en: "OEM Private Label", zh: "OEM \u8d34\u724c" },
      nameKey: "OEM Private Label",
      catKey: "products.catOEM",
      region: "products.regionHunan",
      orderTypes: ["products.orderOEM"],
      emoji: "\ud83c\udff7\ufe0f",
      images: {
        conventional: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        eu: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" },
        organic: { dry: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_1.jpg", liquor: "https://ik.imagekit.io/Lemon/%E5%A4%96%E8%B4%B8-%E7%BB%BF%E8%8C%B6-3505-1_2.jpg" }
      },
      has_liquor: true,
      certTags: ["conventional"],
      description: { en: "Full-service private label tea packaging \u2014 from blend selection to packaging design, branding, and certification. We handle every step of your brand creation.", zh: "\u4e00\u7ad9\u5f0f\u8d34\u724c\u5305\u88c5\u2014\u2014\u4ece\u914d\u65b9\u9009\u62e9\u5230\u5305\u88c5\u8bbe\u8ba1\u3001\u54c1\u724c\u4e0e\u8ba4\u8bc1\uff0c\u5168\u7a0b\u4ee3\u5de5\u6253\u9020\u60a8\u7684\u54c1\u724c\u3002" },
      descriptionKey: "Full-service private label tea packaging \u2014 from blend selection to packaging design, branding, and certification. We handle every step of your brand creation.",
      specs: {
        origin: "Multi-region, China",
        packaging: "Fully customizable packaging & branding",
        minOrder: "500kg",
        certifications: "All major certifications available"
      },
      relatedIds: ["oem-custom-blend"]
    }


  ];

  /* ---------- Helper: resolve category/region key to display string ---------- */
  function resolve(key) {
    if (typeof XF_i18n !== 'undefined' && XF_i18n.t) {
      const val = XF_i18n.t(key);
      if (val !== key) return val;
    }
    return key;
  }

  /* ---------- Helper: product display name by current language ---------- */
  function getName(p, lang) {
    if (!p) return '';
    const l = lang || (typeof XF_i18n !== 'undefined' && XF_i18n.getLang ? XF_i18n.getLang() : 'en');
    if (p.name && typeof p.name === 'object') {
      if (p.name[l]) return p.name[l];
      if (l !== 'en' && p.name.en) return p.name.en;
    }
    if (p.nameKey) return p.nameKey;
    return '';
  }

  /* ---------- Helper: structured image block for a standard ---------- */
  function getProductImages(p, std) {
    if (!p || !p.images) return { dry: '', liquor: '' };
    const s = (std && p.images[std]) ? std : 'conventional';
    return p.images[s] || { dry: '', liquor: '' };
  }

  /* ---------- Helper: primary (dry) image ---------- */
  function getPrimaryImage(p, std) {
    const blk = getProductImages(p, std);
    return blk.dry || blk.liquor || '';
  }

  /* ---------- Helper: liquor (tea soup) image ---------- */
  function getLiquorImage(p, std) {
    return getProductImages(p, std).liquor || '';
  }

  /* ---------- Helper: whether product has a tea soup image ---------- */
  function hasLiquor(p) {
    return p && p.has_liquor !== false;
  }

  /* ---------- Helper: description by current language ---------- */
  function getDesc(p, lang) {
    if (!p) return '';
    const l = lang || (typeof XF_i18n !== 'undefined' && XF_i18n.getLang ? XF_i18n.getLang() : 'en');
    const d = p.description || p.desc;
    if (d && typeof d === 'object') {
      if (d[l]) return d[l];
      if (l !== 'en' && d.en) return d.en;
    }
    if (p.descriptionKey) return p.descriptionKey;
    return '';
  }

  /* ---------- Helper: generic four-language text field (req lang -> EN -> '') ---------- */
  function getLangField(obj, field, lang) {
    if (!obj) return '';
    const l = lang || (typeof XF_i18n !== 'undefined' && XF_i18n.getLang ? XF_i18n.getLang() : 'en');
    const v = obj[field];
    if (v && typeof v === 'object') {
      if (v[l]) return v[l];
      if (l !== 'en' && v.en) return v.en;
    }
    if (typeof v === 'string') return v;
    return '';
  }
  function getStandard(p, lang) { return getLangField(p, 'standard', lang); }
  function getSpec(p, lang) { return getLangField(p, 'spec', lang); }
  function getOrigin(p, lang) { return getLangField(p, 'origin', lang); }

  /* ---------- filterProducts ---------- */
  function filterProducts(category, region, orderType, searchText) {
    return products.filter(p => {
      if (category && category !== 'all' && p.catKey !== category) return false;
      if (region && region !== 'all' && p.region !== region) return false;
      if (orderType && orderType !== 'all' && !p.orderTypes.includes(orderType)) return false;
      if (searchText) {
        const q = searchText.toLowerCase();
        const haystack = [
          getName(p),
          (p.name && (p.name.en || '')) + ' ' + (p.name && (p.name.zh || '')),
          resolve(p.catKey),
          resolve(p.region),
          ...p.orderTypes.map(resolve)
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  /* ---------- getProductById ---------- */
  function getProductById(id) {
    return products.find(p => p.id === id) || null;
  }

  /* ---------- getRelatedProducts ---------- */
  function getRelatedProducts(id) {
    const product = getProductById(id);
    if (!product) return [];
    return (product.relatedIds || [])
      .map(rid => getProductById(rid))
      .filter(Boolean);
  }

  /* ---------- Featured Products (Carousel) ---------- */
  const featuredIds = [
    "green-gunpowder",
    "black-tea",
    "oolong-minbei",
    "white-silver-needle",
    "puer-fermented",
    "green-matcha",
    "flower-jasmine",
    "black-premium"
  ];

  function getFeaturedProducts() {
    return featuredIds
      .map(id => getProductById(id))
      .filter(Boolean);
  }

  /* ---------- Carousel Controller ---------- */
  let carouselInterval = null;
  let currentSlide = 0;

  function startCarousel(containerSelector, options = {}) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const items = getFeaturedProducts();
    const autoRotate = options.autoRotate !== false;
    const intervalMs = options.intervalMs || 4000;

    function render() {
      const html = items.map((item, i) => {
        const active = i === currentSlide ? 'active' : '';
        const img = getPrimaryImage(item) || 'images/placeholder-dry.svg';
        return `
          <div class="carousel-slide ${active}" data-index="${i}">
            <div class="carousel-card">
              <div class="carousel-img-wrap">
                <img src="${img}" alt="${getName(item)}" loading="lazy">
                <span class="carousel-emoji">${item.emoji}</span>
              </div>
              <div class="carousel-info">
                <h3>${getName(item)}</h3>
                <p class="carousel-cat">${resolve(item.catKey)}</p>
                <p class="carousel-region">${resolve(item.region)}</p>
                <a href="product-detail.html?id=${item.id}" class="carousel-btn" data-i18n="products.viewDetails">${resolve('products.viewDetails')}</a>
              </div>
            </div>
          </div>`;
      }).join('');

      const dots = items.map((_, i) =>
        `<span class="carousel-dot ${i === currentSlide ? 'active' : ''}" data-index="${i}"></span>`
      ).join('');

      container.innerHTML = `
        <div class="carousel-track">
          ${html}
        </div>
        <button class="carousel-prev" aria-label="Previous">‹</button>
        <button class="carousel-next" aria-label="Next">›</button>
        <div class="carousel-dots">${dots}</div>`;

      container.querySelector('.carousel-prev').addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetAutoRotate();
      });
      container.querySelector('.carousel-next').addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetAutoRotate();
      });
      container.querySelectorAll('.carousel-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          goToSlide(parseInt(dot.dataset.index, 10));
          resetAutoRotate();
        });
      });
    }

    function goToSlide(index) {
      const track = container.querySelector('.carousel-track');
      if (!track) return;
      currentSlide = ((index % items.length) + items.length) % items.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      container.querySelectorAll('.carousel-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
      container.querySelectorAll('.carousel-slide').forEach((s, i) => {
        s.classList.toggle('active', i === currentSlide);
      });
    }

    function resetAutoRotate() {
      if (!autoRotate) return;
      clearInterval(carouselInterval);
      carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, intervalMs);
    }

    render();
    if (autoRotate) {
      carouselInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, intervalMs);
    }
  }

  function stopCarousel() {
    clearInterval(carouselInterval);
  }

  /* ---------- Public API ---------- */
  return {
    products,
    getName,
    getDesc,
    getStandard,
    getSpec,
    getOrigin,
    getProductImages,
    getPrimaryImage,
    getLiquorImage,
    hasLiquor,
    filterProducts,
    getProductById,
    getRelatedProducts,
    getFeaturedProducts,
    startCarousel,
    stopCarousel,
    resolve
  };
})();

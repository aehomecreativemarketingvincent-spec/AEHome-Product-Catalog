/** AE HOME GADGET CATALOG — Google Apps Script backend
 * Uses the existing AE Home Gadget Catalog spreadsheet.
 * In Script Properties, set ADMIN_EMAIL and ADMIN_PASSWORD.
 * Run setupCatalog() once, authorize, then deploy as Web app.
 */
const SHEET_ID = '1CA6VTBRzVAVQ8mv2jBnyUwb3SNZ8h_pbmGn8tuiYGRs';
const SETTINGS_SHEET = 'Settings';
const LOG_SHEET = 'Activity Logs';
const PRODUCT_SHEET = 'Products';
const CATEGORY_SHEET = 'Categories';
const IMAGE_FOLDER_NAME = 'AE Home Gadget Catalog Images';
const HEADERS = ['ID','Brand','Category','Model','Variants','Photo','Verified','Price','Note','Updated At','Featured'];
const DEFAULT_CATEGORIES = ["Smartphones", "Tablets", "Laptops", "Keypad Phones", "Accessories", "Smartwatches", "Audio Devices", "Gaming Devices", "Computer Accessories", "Other Gadgets", "Home Appliances", "Refrigerators", "Air Conditioners", "Washing Machines", "Electric Fans", "Kitchen Appliances", "Small Appliances", "Furniture & Bedding", "Sala Sets", "Dining Sets", "Bed Frames", "Foams & Mattresses", "Sofa Beds", "Tables & Chairs", "Cabinets", "Solar Products", "Home & Kitchen", "Housewares", "Kitchenwares", "Plastic Wares", "Home Decors", "Floormats", "Gift Sets", "Towels", "Tools & Hardware", "Power Tools", "Hand Tools", "Pipes", "Electrical Supplies", "Wires", "Lighting Fixtures", "Motorcycle", "Motorcycle Parts", "Motorcycle Accessories", "Helmets", "School & Office Supplies", "School Supplies", "Office Supplies", "Writing Materials", "Educational Supplies", "Toys & Others", "Toys", "Business Starter Packs", "General Merchandise", "Other Products"];
const SEED_PRODUCTS = [
  {
    "brand": "Xiaomi / Redmi",
    "category": "Tablets",
    "model": "REDMI Pad 2 9.7",
    "variants": "4GB + 128GB · Wi-Fi / 4G",
    "photo": "https://cdn-files.kimovil.com/default/0013/35/thumb_1234523_default_big.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Tablets",
    "model": "REDMI Pad 2",
    "variants": "8GB + 256GB",
    "photo": "https://d1auy89oi7zwzb.cloudfront.net/media/catalog/product/f3105945-25bb-457c-ac24-1162d68f562a",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI A7 Pro",
    "variants": "4GB + 64GB / 4GB + 128GB",
    "photo": "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-a7-pro-1.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI 17 5G",
    "variants": "4GB + 128GB",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI 17 4G",
    "variants": "4GB + 128GB",
    "photo": "https://imagedelivery.net/JAV112JY973Crznn4xb8Sg/f4e75baf-08be-4b06-fa08-6a46b3867b00/public",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "Xiaomi 15T",
    "variants": "12GB + 256GB / 12GB + 512GB",
    "photo": "https://static.fnac-static.com/multimedia/Images/FR/MDM/c5/9d/b6/28745157/3756-1/tsp20260314100358/Smartphone-Xiaomi-15T-6-83-5G-Double-Nano-SIM-256-Go-Gris-Titane-concu-avec-Leica.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI Note 17",
    "variants": "4GB + 128GB / 6GB + 256GB",
    "photo": "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_182929888/fee_786_587_png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI Note 17 5G",
    "variants": "6GB + 128GB / 8GB + 256GB",
    "photo": "https://dam.elcorteingles.es/producto/www-001057063429591-00.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Xiaomi / Redmi",
    "category": "Smartphones",
    "model": "REDMI Note 15 Pro+ 5G",
    "variants": "12GB + 512GB",
    "photo": "https://www.dateks.lv/images/pic/2400/2400/738/2196.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo Y31d",
    "variants": "6GB + 128GB / 6GB + 256GB",
    "photo": "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1770724692028/a02bad66a2080aeca5a9ff05f35ed826.png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo Y11d",
    "variants": "4GB + 128GB",
    "photo": "https://asia-exshopstatic-vivofs.vivo.com/KuCZNhz3cVxH4yrP/my/1770085428398/e91f377ae5df1b845b6d9535af5d1e8a.png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo Y05e",
    "variants": "4GB + 64GB",
    "photo": "https://shop.vodacom.co.za/media/catalog/product/1/0/104081483_front_back_1.png?height=580&image-type=image&store=shop&width=580",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo Y05",
    "variants": "4GB + 64GB / 4GB + 128GB",
    "photo": "https://shop.vivoglobal.ph/cdn/shop/files/Y05-HazeBlue_2048x.jpg?v=1775107291",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo V80 Lite 5G",
    "variants": "6GB + 128GB / 6GB + 256GB",
    "photo": "https://cdn-files.kimovil.com/default/0013/93/thumb_1292752_default_big.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo V80 5G",
    "variants": "8GB + 256GB",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo V70 FE",
    "variants": "12GB + 256GB",
    "photo": "https://exstatic-in.vivo.com/Oz84QB3Wo0uns8j1/in/1775035431362/284d6d6f1dc821e3719422b47a098e41.png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo V50 5G",
    "variants": "12GB + 512GB · Black",
    "photo": "https://asia-exshopstatic-vivofs.vivo.com/KuCZNhz3cVxH4yrP/my/1760602469734/7445e0060dca83750459d1dcfdb79963.png_w860-h860.webp",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "vivo",
    "category": "Smartphones",
    "model": "vivo V30 Pro",
    "variants": "12GB + 512GB · White",
    "photo": "https://asia-exshopstatic-vivofs.vivo.com/KuCZNhz3cVxH4yrP/ph/1711691228777/12b795f082a7a20562ad7f5af22e14b8.jpg.webp",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "realme",
    "category": "Tablets",
    "model": "realme Pad X",
    "variants": "6GB + 128GB · Glacier Blue",
    "photo": "https://ecommerce.datablitz.com.ph/cdn/shop/files/werghadgdagvg_1024x.jpg?v=1700793351",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "realme",
    "category": "Tablets",
    "model": "realme Pad mini LTE",
    "variants": "4GB + 64GB · Blue",
    "photo": "https://tech101.com.ph/wp-content/uploads/2023/04/Realme-Pad-Mini-LTE-3.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "realme",
    "category": "Smartphones",
    "model": "realme 12 Pro+ 5G",
    "variants": "12GB + 512GB · Submarine Blue / Navigator Beige",
    "photo": "https://img.pchome.com.tw/cs/items/DYAA7DA900HC55E/000001_1711417610.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "realme",
    "category": "Accessories",
    "model": "realme Pad mini tempered glass",
    "variants": "Accessory",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO Reno16 F 5G",
    "variants": "8GB + 256GB",
    "photo": "https://media.ldlc.com/r1600/ld/products/00/06/35/70/LD0006357089.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO Reno15 F 5G",
    "variants": "12GB + 256GB",
    "photo": "https://img.pchome.com.tw/cs/items/DYAV56A900JN6BO/l000002_1770790892.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO Reno15 5G",
    "variants": "12GB + 256GB / 12GB + 512GB",
    "photo": "https://med.csmobiles.com/1760606/oppo-reno15-5g-8gb-512gb-6-59-amoled-6500mah-blanco-aurora.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO Reno13 5G",
    "variants": "12GB + 512GB",
    "photo": "https://med.csmobiles.com/1859248-product_main_2x/oppo-reno13-5g-smartphone-with-ai-12gb-256gb-66-120hz-amoled-15k-50mp-ip69-5600mah-80w-white.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO Reno12 Pro 5G",
    "variants": "12GB + 512GB",
    "photo": "https://img.yec.tw/zp/MerchandiseImages/0D872A94EE-SP-17177193.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Tablets",
    "model": "OPPO Pad SE (OPD2419)",
    "variants": "4GB + 128GB · Wi-Fi / Matte display",
    "photo": "https://opsg-imgcdn-sg.heytapimg.com/epb/202603/18/GKeKWsOwRrEKFNHD.png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO A7 Pro 5G",
    "variants": "6GB + 256GB",
    "photo": "https://www.veikonkone.fi/media/catalog/product/cache/5d565e4af17a32c9d6f0b287c960a0ce/6/9/6942675418145_1_fullHD_1.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO A6x",
    "variants": "4GB + 64GB / 4GB + 128GB",
    "photo": "https://ople.com.au/cdn/shop/files/1.OPPO_A6x_4G_Productimages_PlumPurple_Front_Back_RGB.png?v=1779787746",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO A6s 5G",
    "variants": "6GB + 128GB / 8GB + 256GB",
    "photo": "https://cdn-next.cybassets.com/media/W1siZiIsIjc4NzcvcHJvZHVjdHMvNjUxNjI4MjQvMTc2OTY1NDYxOV8zYTk2OTU5NTMyMDdlZGZiMWIxYS5wbmciXSxbInAiLCJ0aHVtYiIsIjIwNDh4MjA0OCJdXQ.png?sha=e923f1a8a717ef1a",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO A6c",
    "variants": "4GB + 64GB / 4GB + 128GB",
    "photo": "https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/a6c-en/feature/640-640-purple.png",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Smartphones",
    "model": "OPPO A6 4G",
    "variants": "4GB + 256GB / 8GB + 256GB",
    "photo": "https://assets.oppostore.it/Cover-1770731050836.webp",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Tablets",
    "model": "OPPO Pad SE LDU",
    "variants": "4GB + 128GB",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "OPPO",
    "category": "Accessories",
    "model": "OPPO Pad SE wireless keyboard case",
    "variants": "Inventory marked FREE",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Nokia",
    "category": "Keypad phones",
    "model": "Nokia A220",
    "variants": "Keypad phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Nokia",
    "category": "Keypad phones",
    "model": "Nokia 6310",
    "variants": "Keypad phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Nokia",
    "category": "Keypad phones",
    "model": "Nokia 3310",
    "variants": "Keypad phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Keypad",
    "category": "Keypad phones",
    "model": "Keypad 5310",
    "variants": "Mobile phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Keypad",
    "category": "Keypad phones",
    "model": "Keypad 2171 Mini Keystone 2",
    "variants": "Mobile phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Keypad",
    "category": "Keypad phones",
    "model": "Keypad 1280",
    "variants": "Mobile phone",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "itel",
    "category": "Smartphones",
    "model": "itel A100C S (A6611L)",
    "variants": "4GB + 64GB / 3GB + 128GB",
    "photo": "https://www.3chub.com/cdn/shop/files/A100CPUREBLACK.png?v=1773055213&width=2048",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Smartphones",
    "model": "Infinix SMART 20",
    "variants": "3GB + 64GB / 4GB + 64GB / 4GB + 128GB / 4GB + 256GB",
    "photo": "https://images.priceoye.pk/infinix-smart-20-pakistan-priceoye-28mo7.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Smartphones",
    "model": "Infinix NOTE Edge (X6687)",
    "variants": "8GB + 256GB",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Smartphones",
    "model": "Infinix NOTE 60 Pro",
    "variants": "8GB + 256GB / 12GB + 256GB",
    "photo": "https://sumeks.disway.id/upload/fb34ccb5269180acc99bad4fb3aa1159.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Smartphones",
    "model": "Infinix HOT 70",
    "variants": "4GB + 128GB / 6GB + 128GB",
    "photo": "https://harugroup.com.co/cdn/shop/files/PostdeInstagramDiadelAmorylaAmistadFotograficoRojoPastel_49_800x.jpg?v=1779813724",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Smartphones",
    "model": "Infinix GT 50 Pro (X6891)",
    "variants": "12GB + 256GB / 12GB + 512GB",
    "photo": "https://www.superplanshet.ru/images/Infinix_GT_50_Pro_a35dda.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Tablets",
    "model": "Infinix XPAD 30E",
    "variants": "4GB + 128GB / 8GB + 256GB",
    "photo": "https://sumeks.disway.id/upload/aec56666942433c9fc01838f4c3a1c54.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Tablets",
    "model": "Infinix XPAD 30 Pro",
    "variants": "6GB + 128GB",
    "photo": "https://spacenet.tn/377908-large_default/tablette-infinix-xpad-30-pro-12go-128go-silver.jpg",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Laptops",
    "model": "Infinix XBOOK B15",
    "variants": "Intel Core i5 · 8GB + 512GB",
    "photo": "https://ict.com.mm/cdn/shop/files/infinix-xbook-b15-intel-i5-1334u-laptop-silver_jpg.webp?v=1779172720&width=720",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "Infinix",
    "category": "Laptops",
    "model": "Infinix XBOOK 15 (YL512)",
    "variants": "Intel Core i3 · 8GB + 512GB",
    "photo": "",
    "verified": false,
    "price": "",
    "note": ""
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-UFO Solar Light",
    "variants": "300W",
    "photo": "https://usimg.bjyyb.net/sites/63500/63544/20240426160715840.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1923 Solar Tube with Panel",
    "variants": "60W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1924 Solar Tube with Panel",
    "variants": "100W",
    "photo": "https://cf.shopee.ph/file/sg-11134201-22110-xtqby4zdu0jv92",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1922 Solar Tube with Panel",
    "variants": "40W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1921 Solar Tube with Panel",
    "variants": "20W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1358 Solar Street Lamp",
    "variants": "50W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1357 Solar Street Lamp",
    "variants": "50W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1356 Solar Street Lamp",
    "variants": "30W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1711 Solar Powered Interaction Wall Lamp",
    "variants": "",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-05W Solar Panel",
    "variants": "5W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-03W Solar Panel",
    "variants": "3W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-02W Solar Panel",
    "variants": "2W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-08W Solar Panel",
    "variants": "9V · 8W",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1573S Solar Lighting System",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00NHFfGUnykKob/New-Hot-Sellings-Green-Solar-Power-System-for-Home-Lighting-and-Charge-Mobile-Phone.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1354 Solar Emergency Light",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00RlkgVpoyEBbn/360-Degree-Flash-Lighting-Solar-Energy-Rechargeable-Camping-Emergency-Lantern.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1352 Solar Emergency Light",
    "variants": "",
    "photo": "https://cf.shopee.ph/file/sg-11134201-23010-45gtzbut76lvf2",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-CL80W Solar Ceiling Light",
    "variants": "",
    "photo": "https://www.hongzhunled.com/uploadfile/2024/05/22/20240522105530BbHFuW.png",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-9005 Solar Light with Holder",
    "variants": "500W",
    "photo": "https://down-ph.img.susercontent.com/file/8caeebf96e0ab1e59426bbcc0ac33113",
    "verified": false,
    "price": "",
    "note": "Street lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-9003 Solar Light with Holder",
    "variants": "300W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-8020S Solar Light",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00NHFfGUnykKob/New-Hot-Sellings-Green-Solar-Power-System-for-Home-Lighting-and-Charge-Mobile-Phone.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-8017S Solar Bank",
    "variants": "",
    "photo": "https://down-ph.img.susercontent.com/file/sg-11134201-7rfhe-m3z8327kbcas69",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7314 Solar Floodlight",
    "variants": "120W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7313 Solar Floodlight",
    "variants": "70W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7208 Solar Floodlight",
    "variants": "10W",
    "photo": "https://down-ph.img.susercontent.com/file/ph-11134207-7ra0m-mc1ia5gtm2moa0",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7203 Solar Floodlight",
    "variants": "100W",
    "photo": "https://down-ph.img.susercontent.com/file/sg-11134201-22100-hhauiq752viv95",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7202 Solar Floodlight",
    "variants": "50W",
    "photo": "https://kaking.ph/image/cache/catalog/products/home%20hardware/solar/solar%20panels/21170600413-P1890-700x700.png",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7201 Solar Floodlight",
    "variants": "30W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-6003 Solar Light",
    "variants": "300W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-2920 Solar Light",
    "variants": "200W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-2915 Solar Light",
    "variants": "150W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1960 Solar Light",
    "variants": "60W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1730 Solar Light",
    "variants": "30W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1720 Solar Light",
    "variants": "20W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-17100 Solar Light",
    "variants": "100W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1572 Solar Bank",
    "variants": "",
    "photo": "https://keutek.com/cdn/shop/products/portable-solar-power-bank-26800mah-26w-fast-charger-185784.jpg?v=1620252121&width=1800",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "XH-II Solar Street Lamp",
    "variants": "500W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "XH-II Solar Street Lamp",
    "variants": "300W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "300W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "200W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "100W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "200W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "50W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "120W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "CL07536 Solar Lamp",
    "variants": "6V · 15W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "CL07532 Solar Lamp",
    "variants": "6V · 15W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A6 Solar Floodlight",
    "variants": "150W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A4 Solar Floodlight",
    "variants": "100W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A8 Solar Floodlight",
    "variants": "200W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "80W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GR015 Solar LED Light",
    "variants": "80W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-758 Solar Floodlight",
    "variants": "300W",
    "photo": "https://www.rimedia.mu/web/image/product.template/8107/image_1920?unique=dde89e4",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-757 Solar Floodlight",
    "variants": "200W",
    "photo": "https://http2.mlstatic.com/D_NQ_NP_918308-MLA99391120114_112025-O.webp",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-756 Solar Floodlight",
    "variants": "100W",
    "photo": "https://www.rimedia.mu/web/image/product.template/8106/image_1024?unique=12f70d0",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-755 Solar Floodlight",
    "variants": "50W",
    "photo": "https://www.tecnohogarjs.com/cdn/shop/files/REFLECTORSOLARGDTIMESGD755_1.png?v=1720476073&width=3840",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-107T Solar Light",
    "variants": "",
    "photo": "https://img.kilimall.com/c/obs/seller/10247/goods_image/260124170250_b4674425b166b9305eecdb395f4e845d.jpeg",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "CL028MAX Solar Light",
    "variants": "10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · not exact model"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "CL022 Solar Light",
    "variants": "10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times / CCLAMP",
    "category": "Solar Products",
    "model": "CL-058 Solar Flashlight",
    "variants": "3W · 800mAh",
    "photo": "https://jumpex.com.ua/components/com_jshopping/files/img_products/6652844360_fonar-solar-flashlight.jpg",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "God of War",
    "category": "Solar Products",
    "model": "God of War Solar Street Light",
    "variants": "150W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "God of War",
    "category": "Solar Products",
    "model": "God of War Solar Street Light",
    "variants": "100W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 32",
    "variants": "6V · 16W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 28",
    "variants": "6V · 10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 24",
    "variants": "6V · 10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W779A / W779B Solar Induction Street Light",
    "variants": "80W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W778A / W778B Solar Induction Street Light",
    "variants": "60W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W777A / W777B Solar Induction Street Light",
    "variants": "40W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "UFO Solar Street Light Poles C",
    "variants": "",
    "photo": "https://www.objetsolaire.com/media/86272/mat-acier-galvanise-gris-lampadaire-solaire-objet-solaire.jpg",
    "verified": false,
    "price": "",
    "note": "Accessories · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "SS-0502RGB Solar Light",
    "variants": "",
    "photo": "https://www.silanglighting.com/silanglighting/2024/07/01/image_led_solarlight_0t-01a-1r.png",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "JL-602B Solar Sensor Light",
    "variants": "RD-036",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-032 Solar Powered LED Wall Light",
    "variants": "",
    "photo": "https://nomadglobal.ca/cdn/shop/files/mec08-1.jpg?v=1745963653&width=1445",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-034 Solar Motion Sensor Light",
    "variants": "",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-031 Solar Light",
    "variants": "Without remote",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "LK-660 Solar Flood Light",
    "variants": "60W · RD-044",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "CX107 Solar Street Light",
    "variants": "5 × 2 · 1200W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  }
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('AE Home | Product Catalog')
    .addMetaTag('viewport','width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function ss_(){
  if (!SHEET_ID || SHEET_ID === 'PASTE_GOOGLE_SHEET_ID_HERE') throw new Error('Please set SHEET_ID in Code.gs first.');
  return SpreadsheetApp.openById(SHEET_ID);
}
function setupCatalog(){
  const ss=ss_();
  let sh=ss.getSheetByName(PRODUCT_SHEET);
  if(!sh) sh=ss.insertSheet(PRODUCT_SHEET);
  if(sh.getLastRow()===0){
    sh.appendRow(HEADERS);
    SEED_PRODUCTS.forEach(p=>sh.appendRow([Utilities.getUuid(),p.brand,p.category,p.model,p.variants,p.photo,p.verified,p.price,p.note,new Date()]));
  } else if(String(sh.getRange(1,1).getValue())!=='ID') {
    sh.insertRowBefore(1); sh.getRange(1,1,1,HEADERS.length).setValues([HEADERS]);
  }
  let cs=ss.getSheetByName(CATEGORY_SHEET);
  if(!cs) cs=ss.insertSheet(CATEGORY_SHEET);
  if(cs.getLastRow()===0){cs.appendRow(['Category']);}
  else if(String(cs.getRange(1,1).getValue())!=='Category') {cs.insertRowBefore(1);cs.getRange(1,1).setValue('Category');}
  const existingCats=cs.getDataRange().getDisplayValues().flat().map(x=>String(x).trim().toLowerCase());
  DEFAULT_CATEGORIES.forEach(c=>{if(!existingCats.includes(c.toLowerCase())) cs.appendRow([c]);});
  let settings=ss.getSheetByName(SETTINGS_SHEET);
  if(!settings){settings=ss.insertSheet(SETTINGS_SHEET);settings.appendRow(['Setting','Value']);settings.appendRow(['Catalog Name','AE Home Gadget Catalog']);settings.appendRow(['Admin Email',PropertiesService.getScriptProperties().getProperty('ADMIN_EMAIL')||'']);}
  let logs=ss.getSheetByName(LOG_SHEET);
  if(!logs){logs=ss.insertSheet(LOG_SHEET);logs.appendRow(['Timestamp','Admin Email','Action','Details']);}
  ensureFeaturedColumn_();
  ensureWholesalePricingColumns_();
  ensureWholesaleSheet_();
  let folder=DriveApp.getFoldersByName(IMAGE_FOLDER_NAME);
  if(!folder.hasNext()) DriveApp.createFolder(IMAGE_FOLDER_NAME);
  return 'Setup complete. Products: '+Math.max(0,sh.getLastRow()-1)+'. Sheets ready: Products, Categories, Settings, Activity Logs.';
}
function ensureFeaturedColumn_(){
  const sh=ss_().getSheetByName(PRODUCT_SHEET);
  if(!sh) return;
  const last=sh.getLastColumn();
  const headers=sh.getRange(1,1,1,Math.max(last,1)).getDisplayValues()[0];
  if(headers.indexOf('Featured')===-1) sh.getRange(1,last+1).setValue('Featured');
}

function ensureWholesalePricingColumns_(){
  const sh=ss_().getSheetByName(PRODUCT_SHEET);
  if(!sh) return;
  const last=Math.max(sh.getLastColumn(),1);
  const headers=sh.getRange(1,1,1,last).getDisplayValues()[0];
  ['Wholesale Price','Wholesale MOQ','Wholesale Enabled'].forEach(name=>{
    if(headers.indexOf(name)===-1) sh.getRange(1,sh.getLastColumn()+1).setValue(name);
  });
}
function productHeaderMap_(){
  const sh=ss_().getSheetByName(PRODUCT_SHEET);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0];
  const map={}; headers.forEach((name,i)=>map[String(name).trim()]=i+1);
  return map;
}

function getPublicCatalog(){
  ensureFeaturedColumn_();
  const ss=ss_(), sh=ss.getSheetByName(PRODUCT_SHEET), cs=ss.getSheetByName(CATEGORY_SHEET);
  if(!sh || !cs) throw new Error('Run setupCatalog() first.');
  const rows=sh.getDataRange().getValues();
  const products=rows.slice(1).filter(r=>r[0]).map(r=>({id:String(r[0]),brand:String(r[1]||''),category:String(r[2]||''),model:String(r[3]||''),variants:String(r[4]||''),photo:String(r[5]||''),verified:r[6]===true || String(r[6]).toLowerCase()==='true',price:String(r[7]||''),note:String(r[8]||''),featured:r[10]===true || String(r[10]).toLowerCase()==='true'}));
  const categories=cs.getLastRow()>1?cs.getRange(2,1,cs.getLastRow()-1,1).getDisplayValues().flat().filter(Boolean).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:'base'})):[];
  return {products,categories};
}
function isAdmin(email,password){
  const props=PropertiesService.getScriptProperties();
  const allowed=String(props.getProperty('ADMIN_EMAIL')||'').trim().toLowerCase();
  const secret=String(props.getProperty('ADMIN_PASSWORD')||'');
  return !!allowed && !!secret && String(email||'').trim().toLowerCase()===allowed && String(password||'')===secret;
}
function requireAdmin_(email,password){if(!isAdmin(email,password)) throw new Error('Admin email or password is incorrect.');}
function logAction_(email,action,details){
  const sh=ss_().getSheetByName(LOG_SHEET);
  if(sh) sh.appendRow([new Date(),email,action,String(details||'')]);
}
function saveProduct(email,password,p){
  requireAdmin_(email,password);
  if(!p || !String(p.model||'').trim()) throw new Error('Product model is required.');
  const photo=String(p.photo||'').trim();
  if(photo && !/^https:\/\//i.test(photo)) throw new Error('Product photo must be a public HTTPS image URL.');
  ensureFeaturedColumn_();
  ensureWholesalePricingColumns_();
  const sh=ss_().getSheetByName(PRODUCT_SHEET);
  const id=String(p.id||Utilities.getUuid());
  const data=sh.getDataRange().getValues(); let row=-1;
  for(let i=1;i<data.length;i++) if(String(data[i][0])===id){row=i+1;break;}
  const hm=productHeaderMap_();
  const oldRow=row>0?sh.getRange(row,1,1,sh.getLastColumn()).getValues()[0]:[];
  const oldWholesalePrice=row>0?oldRow[hm['Wholesale Price']-1]:'';
  const oldWholesaleMOQ=row>0?oldRow[hm['Wholesale MOQ']-1]:1;
  const oldWholesaleEnabled=row>0?oldRow[hm['Wholesale Enabled']-1]:false;
  const values=[id,p.brand||'',p.category||'Other Gadgets',p.model||'',p.variants||'',photo,!!p.verified,p.price||'',p.note||'',new Date(),!!p.featured];
  if(row<0){row=sh.getLastRow()+1;sh.getRange(row,1,1,values.length).setValues([values]);logAction_(email,'ADD PRODUCT',p.model);}
  else {sh.getRange(row,1,1,values.length).setValues([values]);logAction_(email,'EDIT PRODUCT',p.model);}
  const wholesalePrice=Object.prototype.hasOwnProperty.call(p,'wholesalePrice')?String(p.wholesalePrice||'').trim():String(oldWholesalePrice||'');
  const wholesaleMOQ=Object.prototype.hasOwnProperty.call(p,'wholesaleMOQ')?Number(p.wholesaleMOQ||1):Number(oldWholesaleMOQ||1);
  const wholesaleEnabled=Object.prototype.hasOwnProperty.call(p,'wholesaleEnabled')?p.wholesaleEnabled===true:(oldWholesaleEnabled===true||String(oldWholesaleEnabled).toLowerCase()==='true');
  sh.getRange(row,hm['Wholesale Price']).setValue(wholesalePrice);
  sh.getRange(row,hm['Wholesale MOQ']).setValue(Number.isFinite(wholesaleMOQ)&&wholesaleMOQ>0?Math.floor(wholesaleMOQ):1);
  sh.getRange(row,hm['Wholesale Enabled']).setValue(wholesaleEnabled);
  addCategoryInternal_(p.category||'Other Gadgets');
  return {ok:true,id};
}

function getAdminWholesalePricing(email,password){
  requireAdmin_(email,password);
  ensureWholesalePricingColumns_();
  const sh=ss_().getSheetByName(PRODUCT_SHEET), hm=productHeaderMap_(), rows=sh.getDataRange().getValues();
  return rows.slice(1).filter(r=>r[0]).map(r=>({
    id:String(r[0]),
    wholesalePrice:String(r[hm['Wholesale Price']-1]||''),
    wholesaleMOQ:Number(r[hm['Wholesale MOQ']-1]||1),
    wholesaleEnabled:r[hm['Wholesale Enabled']-1]===true || String(r[hm['Wholesale Enabled']-1]).toLowerCase()==='true'
  }));
}
function deleteProduct(email,password,id){
  requireAdmin_(email,password); const sh=ss_().getSheetByName(PRODUCT_SHEET); const data=sh.getDataRange().getValues();
  for(let i=1;i<data.length;i++) if(String(data[i][0])===String(id)){const model=data[i][3];sh.deleteRow(i+1);logAction_(email,'DELETE PRODUCT',model);return {ok:true};}
  throw new Error('Product not found.');
}
function addCategory(email,password,name){
  requireAdmin_(email,password); name=String(name||'').trim(); if(!name) throw new Error('Enter a category name.');
  const before=getPublicCatalog().categories.length; addCategoryInternal_(name); const after=getPublicCatalog().categories.length;
  if(after>before) logAction_(email,'ADD CATEGORY',name);
  return getPublicCatalog().categories;
}
function addCategoryInternal_(name){const cs=ss_().getSheetByName(CATEGORY_SHEET); const vals=cs.getDataRange().getDisplayValues().flat().map(x=>x.toLowerCase()); if(!vals.includes(name.toLowerCase())) cs.appendRow([name]);}
function uploadProductImage(email,password,dataUrl,fileName){
  requireAdmin_(email,password); if(!dataUrl || dataUrl.indexOf('base64,')<0) throw new Error('Invalid image.');
  const parts=dataUrl.split('base64,'); const mime=(parts[0].match(/data:(.*?);/)||[])[1]||'image/jpeg';
  if(!/^image\/(jpeg|png|webp|gif)$/.test(mime)) throw new Error('Please upload a JPG, PNG, WEBP or GIF image.');
  const bytes=Utilities.base64Decode(parts[1]);
  if(bytes.length>5*1024*1024) throw new Error('Image is too large. Maximum size is 5 MB.');
  const safe=String(fileName||'product-image').replace(/[^a-zA-Z0-9._-]/g,'_');
  const folders=DriveApp.getFoldersByName(IMAGE_FOLDER_NAME); const folder=folders.hasNext()?folders.next():DriveApp.createFolder(IMAGE_FOLDER_NAME);
  const file=folder.createFile(Utilities.newBlob(bytes,mime,Date.now()+'_'+safe));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);
  const url='https://drive.google.com/uc?export=view&id='+file.getId();
  logAction_(email,'UPLOAD IMAGE',safe);
  return url;
}


/**
 * ONE-TIME SOLAR IMPORT
 * Run importSolarProducts() manually once after deploying this version.
 * Preserves existing products and skips duplicate Brand + Model pairs.
 */
const SOLAR_SEED_PRODUCTS = [
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-UFO Solar Light",
    "variants": "300W",
    "photo": "https://usimg.bjyyb.net/sites/63500/63544/20240426160715840.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1923 Solar Tube with Panel",
    "variants": "60W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1924 Solar Tube with Panel",
    "variants": "100W",
    "photo": "https://cf.shopee.ph/file/sg-11134201-22110-xtqby4zdu0jv92",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1922 Solar Tube with Panel",
    "variants": "40W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1921 Solar Tube with Panel",
    "variants": "20W",
    "photo": "https://www.dreamlite.cn/uploads/1729238364-TKk2BK.jpg",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1358 Solar Street Lamp",
    "variants": "50W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1357 Solar Street Lamp",
    "variants": "50W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1356 Solar Street Lamp",
    "variants": "30W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1711 Solar Powered Interaction Wall Lamp",
    "variants": "",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-05W Solar Panel",
    "variants": "5W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-03W Solar Panel",
    "variants": "3W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-02W Solar Panel",
    "variants": "2W (model label)",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-08W Solar Panel",
    "variants": "9V · 8W",
    "photo": "https://s13emagst.akamaized.net/products/43397/43396603/images/res_29702ff06c2562ceb0c279de962d19db.jpg",
    "verified": false,
    "price": "",
    "note": "Solar panels · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1573S Solar Lighting System",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00NHFfGUnykKob/New-Hot-Sellings-Green-Solar-Power-System-for-Home-Lighting-and-Charge-Mobile-Phone.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1354 Solar Emergency Light",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00RlkgVpoyEBbn/360-Degree-Flash-Lighting-Solar-Energy-Rechargeable-Camping-Emergency-Lantern.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1352 Solar Emergency Light",
    "variants": "",
    "photo": "https://cf.shopee.ph/file/sg-11134201-23010-45gtzbut76lvf2",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-CL80W Solar Ceiling Light",
    "variants": "",
    "photo": "https://www.hongzhunled.com/uploadfile/2024/05/22/20240522105530BbHFuW.png",
    "verified": false,
    "price": "",
    "note": "Tube & ceiling lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-9005 Solar Light with Holder",
    "variants": "500W",
    "photo": "https://down-ph.img.susercontent.com/file/8caeebf96e0ab1e59426bbcc0ac33113",
    "verified": false,
    "price": "",
    "note": "Street lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-9003 Solar Light with Holder",
    "variants": "300W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-8020S Solar Light",
    "variants": "",
    "photo": "https://image.made-in-china.com/2f0j00NHFfGUnykKob/New-Hot-Sellings-Green-Solar-Power-System-for-Home-Lighting-and-Charge-Mobile-Phone.webp",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-8017S Solar Bank",
    "variants": "",
    "photo": "https://down-ph.img.susercontent.com/file/sg-11134201-7rfhe-m3z8327kbcas69",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7314 Solar Floodlight",
    "variants": "120W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7313 Solar Floodlight",
    "variants": "70W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7208 Solar Floodlight",
    "variants": "10W",
    "photo": "https://down-ph.img.susercontent.com/file/ph-11134207-7ra0m-mc1ia5gtm2moa0",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7203 Solar Floodlight",
    "variants": "100W",
    "photo": "https://down-ph.img.susercontent.com/file/sg-11134201-22100-hhauiq752viv95",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7202 Solar Floodlight",
    "variants": "50W",
    "photo": "https://kaking.ph/image/cache/catalog/products/home%20hardware/solar/solar%20panels/21170600413-P1890-700x700.png",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-7201 Solar Floodlight",
    "variants": "30W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-6003 Solar Light",
    "variants": "300W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-2920 Solar Light",
    "variants": "200W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-2915 Solar Light",
    "variants": "150W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1960 Solar Light",
    "variants": "60W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1730 Solar Light",
    "variants": "30W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1720 Solar Light",
    "variants": "20W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-17100 Solar Light",
    "variants": "100W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "NSS",
    "category": "Solar Products",
    "model": "NS-1572 Solar Bank",
    "variants": "",
    "photo": "https://keutek.com/cdn/shop/products/portable-solar-power-bank-26800mah-26w-fast-charger-185784.jpg?v=1620252121&width=1800",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "XH-II Solar Street Lamp",
    "variants": "500W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "XH-II Solar Street Lamp",
    "variants": "300W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "300W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "200W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Motion Sensor Light",
    "variants": "100W",
    "photo": "https://www.fabrilamp.com/11878-thickbox_default/aplique-exterior-solar-5w-500lm-ip65.jpg",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "200W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "50W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "120W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "CL07536 Solar Lamp",
    "variants": "6V · 15W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "CL07532 Solar Lamp",
    "variants": "6V · 15W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A6 Solar Floodlight",
    "variants": "150W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A4 Solar Floodlight",
    "variants": "100W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "A8 Solar Floodlight",
    "variants": "200W",
    "photo": "https://ikrorwxhjpqlli5p-static.micyjz.com/cloud/lrBprKrllmSRrlimpmpjkp/huaban-1-fuben.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "HX Solar",
    "category": "Solar Products",
    "model": "HX Solar Light",
    "variants": "80W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GR015 Solar LED Light",
    "variants": "80W",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-758 Solar Floodlight",
    "variants": "300W",
    "photo": "https://www.rimedia.mu/web/image/product.template/8107/image_1920?unique=dde89e4",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-757 Solar Floodlight",
    "variants": "200W",
    "photo": "https://http2.mlstatic.com/D_NQ_NP_918308-MLA99391120114_112025-O.webp",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-756 Solar Floodlight",
    "variants": "100W",
    "photo": "https://www.rimedia.mu/web/image/product.template/8106/image_1024?unique=12f70d0",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-755 Solar Floodlight",
    "variants": "50W",
    "photo": "https://www.tecnohogarjs.com/cdn/shop/files/REFLECTORSOLARGDTIMESGD755_1.png?v=1720476073&width=3840",
    "verified": false,
    "price": "",
    "note": "Floodlights · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "GD-107T Solar Light",
    "variants": "",
    "photo": "https://img.kilimall.com/c/obs/seller/10247/goods_image/260124170250_b4674425b166b9305eecdb395f4e845d.jpeg",
    "verified": false,
    "price": "",
    "note": "Solar banks & kits · Reference photo · confirm exact unit"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "CL028MAX Solar Light",
    "variants": "10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · not exact model"
  },
  {
    "brand": "GD Times",
    "category": "Solar Products",
    "model": "CL022 Solar Light",
    "variants": "10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "GD Times / CCLAMP",
    "category": "Solar Products",
    "model": "CL-058 Solar Flashlight",
    "variants": "3W · 800mAh",
    "photo": "https://jumpex.com.ua/components/com_jshopping/files/img_products/6652844360_fonar-solar-flashlight.jpg",
    "verified": false,
    "price": "",
    "note": "Emergency & portable lights · Reference photo · confirm exact unit"
  },
  {
    "brand": "God of War",
    "category": "Solar Products",
    "model": "God of War Solar Street Light",
    "variants": "150W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "God of War",
    "category": "Solar Products",
    "model": "God of War Solar Street Light",
    "variants": "100W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 32",
    "variants": "6V · 16W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 28",
    "variants": "6V · 10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "CCLAMP",
    "category": "Solar Products",
    "model": "CC075 24",
    "variants": "6V · 10W",
    "photo": "https://www.uniqkart.in/cdn/shop/products/5d5c10d480b90338199f12ce.jpg?v=1693765248",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W779A / W779B Solar Induction Street Light",
    "variants": "80W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W778A / W778B Solar Induction Street Light",
    "variants": "60W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "W777A / W777B Solar Induction Street Light",
    "variants": "40W",
    "photo": "https://en.elmarkstore.eu/data/uploads/moxesImages/98-sol100.png",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "UFO Solar Street Light Poles C",
    "variants": "",
    "photo": "https://www.objetsolaire.com/media/86272/mat-acier-galvanise-gris-lampadaire-solaire-objet-solaire.jpg",
    "verified": false,
    "price": "",
    "note": "Accessories · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "SS-0502RGB Solar Light",
    "variants": "",
    "photo": "https://www.silanglighting.com/silanglighting/2024/07/01/image_led_solarlight_0t-01a-1r.png",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "JL-602B Solar Sensor Light",
    "variants": "RD-036",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-032 Solar Powered LED Wall Light",
    "variants": "",
    "photo": "https://nomadglobal.ca/cdn/shop/files/mec08-1.jpg?v=1745963653&width=1445",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-034 Solar Motion Sensor Light",
    "variants": "",
    "photo": "https://www.tradesparky.com/media/shared/productimages/robus/177a86db-e5eb-4a57-b633-11c7eee7b06c_500_500_1_viewport_desktop-productimage.png",
    "verified": false,
    "price": "",
    "note": "Sensor & wall lights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "RD-031 Solar Light",
    "variants": "Without remote",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Solar lights — type to confirm · Illustrative photo only · type unconfirmed"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "LK-660 Solar Flood Light",
    "variants": "60W · RD-044",
    "photo": "https://www.wattoo.dk/media/cache/sylius_original/77/83/2d191ffecafd1627f0532daa2eb2.jpg",
    "verified": false,
    "price": "",
    "note": "Floodlights · Illustrative photo only · not exact model"
  },
  {
    "brand": "Other solar models",
    "category": "Solar Products",
    "model": "CX107 Solar Street Light",
    "variants": "5 × 2 · 1200W",
    "photo": "https://www.lowcled.com/uploads/bbbdfe85.jpg",
    "verified": false,
    "price": "",
    "note": "Street lights · Illustrative photo only · not exact model"
  }
];

function importSolarProducts() {
  const ss = ss_();
  let sh = ss.getSheetByName(PRODUCT_SHEET);
  if (!sh) {
    sh = ss.insertSheet(PRODUCT_SHEET);
    sh.appendRow(HEADERS);
  }
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  const existing = sh.getLastRow() > 1
    ? sh.getRange(2, 2, sh.getLastRow() - 1, 3).getDisplayValues()
    : [];
  const keys = new Set(existing.map(r =>
    String(r[0]).trim().toLowerCase() + '|' + String(r[2]).trim().toLowerCase()
  ));
  let added = 0, skipped = 0;
  SOLAR_SEED_PRODUCTS.forEach(p => {
    const key = String(p.brand).trim().toLowerCase() + '|' + String(p.model).trim().toLowerCase();
    if (keys.has(key)) { skipped++; return; }
    sh.appendRow([Utilities.getUuid(), p.brand, p.category, p.model, p.variants, p.photo, p.verified, p.price, p.note, new Date()]);
    keys.add(key);
    added++;
  });
  return 'Solar import complete. Added: ' + added + ', skipped duplicates: ' + skipped + '.';
}


// WHOLESALE PARTNER MODULE — registration requires admin approval.
const WHOLESALE_SHEET = 'Wholesale Partners';
const WHOLESALE_HEADERS = ['ID','Full Name','Business Name','Business Type','Address','Contact Number','Email','Password Hash','Status','Applied At','Reviewed At'];
function ensureWholesaleSheet_(){
 const ss=ss_();let sh=ss.getSheetByName(WHOLESALE_SHEET);
 if(!sh){sh=ss.insertSheet(WHOLESALE_SHEET);sh.appendRow(WHOLESALE_HEADERS);}
 else if(sh.getLastRow()===0)sh.appendRow(WHOLESALE_HEADERS);
 return sh;
}
function hashPartnerPassword_(password){
 const bytes=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(password),Utilities.Charset.UTF_8);
 return bytes.map(b=>('0'+((b+256)%256).toString(16)).slice(-2)).join('');
}
function normalizePartnerPhone_(value){return String(value||'').replace(/[^0-9+]/g,'').replace(/^\+63/,'0').replace(/^63(?=9)/,'0');}
function submitWholesaleApplication(p){
 if(!p)throw new Error('Application details are required.');
 const name=String(p.name||'').trim(),address=String(p.address||'').trim(),contact=normalizePartnerPhone_(p.contact),email=String(p.email||'').trim().toLowerCase(),password=String(p.password||'');
 if(!name||!address||!contact||!password)throw new Error('Please complete all required fields.');
 if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Enter a valid email address or leave it blank.');
 if(password.length<8)throw new Error('Password must be at least 8 characters.');
 const sh=ensureWholesaleSheet_(),rows=sh.getDataRange().getValues();
 for(let i=1;i<rows.length;i++){
  const oldEmail=String(rows[i][6]||'').trim().toLowerCase(),oldPhone=normalizePartnerPhone_(rows[i][5]);
  if((email&&oldEmail===email)||oldPhone===contact)throw new Error('An application or account already exists for this email or mobile number.');
 }
 sh.appendRow([Utilities.getUuid(),name,String(p.business||'').trim(),String(p.businessType||'Retailer'),address,contact,email,hashPartnerPassword_(password),'Pending',new Date(),'']);
 return {ok:true,message:'Application submitted! Your account is pending admin approval. You can log in using your mobile number'+(email?' or email address':'')+' after approval.'};
}
function getWholesaleApplications(email,password){
 requireAdmin_(email,password);const sh=ensureWholesaleSheet_();if(sh.getLastRow()<2)return [];
 return sh.getRange(2,1,sh.getLastRow()-1,WHOLESALE_HEADERS.length).getValues().map(r=>({id:String(r[0]),name:String(r[1]),business:String(r[2]),businessType:String(r[3]),address:String(r[4]),contact:String(r[5]),email:String(r[6]),status:String(r[8])}));
}
function reviewWholesaleApplication(email,password,id,status){
 requireAdmin_(email,password);if(!['Approved','Rejected','Suspended'].includes(status))throw new Error('Invalid review status.');
 const sh=ensureWholesaleSheet_(),rows=sh.getDataRange().getValues();
 for(let i=1;i<rows.length;i++)if(String(rows[i][0])===String(id)){sh.getRange(i+1,9).setValue(status);sh.getRange(i+1,11).setValue(new Date());logAction_(email,'WHOLESALE '+status,rows[i][6]);return {ok:true};}
 throw new Error('Application not found.');
}
function getWholesaleCatalog_(){
  ensureWholesalePricingColumns_();
  const sh=ss_().getSheetByName(PRODUCT_SHEET), hm=productHeaderMap_(), rows=sh.getDataRange().getValues();
  return rows.slice(1).filter(r=>{
    const price=String(r[hm['Wholesale Price']-1]||'').trim();
    const enabled=r[hm['Wholesale Enabled']-1]===true || String(r[hm['Wholesale Enabled']-1]).toLowerCase()==='true';
    return r[0] && enabled && price;
  }).map(r=>({
    id:String(r[0]),brand:String(r[1]||''),category:String(r[2]||''),model:String(r[3]||''),
    variants:String(r[4]||''),photo:String(r[5]||''),
    wholesalePrice:String(r[hm['Wholesale Price']-1]||''),
    wholesaleMOQ:Number(r[hm['Wholesale MOQ']-1]||1)
  }));
}
function wholesalePartnerLogin(identifier,password){
 const key=String(identifier||'').trim().toLowerCase(),phone=normalizePartnerPhone_(identifier);
 if(!key||!String(password||''))throw new Error('Enter your email/mobile number and password.');
 const sh=ensureWholesaleSheet_(),rows=sh.getDataRange().getValues();
 for(let i=1;i<rows.length;i++){
  const rowEmail=String(rows[i][6]||'').trim().toLowerCase(),rowPhone=normalizePartnerPhone_(rows[i][5]);
  if(rowEmail===key||rowPhone===phone){
   if(String(rows[i][7])!==hashPartnerPassword_(password))throw new Error('Mobile number/email or password is incorrect.');
   if(String(rows[i][8])!=='Approved')throw new Error(String(rows[i][8])==='Pending'?'Your application is still pending admin approval.':'Your wholesale account is not approved for access.');
   return {ok:true,products:getWholesaleCatalog_()};
  }
 }
 throw new Error('Mobile number/email or password is incorrect.');
}

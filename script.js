// رابط العمولة: ضع كود Amazon Associates هنا بعد القبول (مثال: "yourname-21"). فاضي = الرابط العادي بدون عمولة.
// أمازون: ضع كود Amazon Associates هنا بعد القبول (مثال: "yourname-21"). فاضي = الرابط العادي بدون عمولة.
const AFFILIATE_TAG = "";
// جوميا: لكل منتج حقل "aff" فاضي. بعد توليد رابط العمولة للمنتج من JForce (Generate Link) حطه فيه. فاضي = رابط المنتج العادي بدون عمولة.
const STORES = {amazon:"أمازون مصر", jumia:"جوميا مصر"};
const sections = [
 {
  "id": "home",
  "title": "🏠 المنزل والمطبخ",
  "note": "",
  "icon": "🍳",
  "items": [
   {
    "store": "amazon",
    "asin": "B0CWP7M17B",
    "name": "Philips Airfryer 2000 Series 6.2L - 1700W Power, Cooking Window, RapidAir technology, Digital touch screen, 13 cooking options, Up to 90% less fat, Black (NA230/00)",
    "rating": "4.7",
    "count": "5,733"
   },
   {
    "store": "amazon",
    "asin": "B09CQCF1FH",
    "name": "Tefal Easy Fry Classic 2in1 Air Fryer and Grill 4.2 Litre Capacity 8 Programs Black EY501, 1,550W",
    "rating": "4.6",
    "count": "844"
   },
   {
    "store": "amazon",
    "asin": "B095PZ1TMZ",
    "name": "Philips Essential Air Fryer - 4.1 L, 0.8Kg, 1400 watt, Recipes (NutriU app), 7 cook presets, Rapid Air Technology, Digital display (HD9252/90)",
    "rating": "4.5",
    "count": "165"
   },
   {
    "store": "amazon",
    "asin": "B09DGMGSBK",
    "name": "Moulinex LM2B21EG Blendeo, Blender, 450 Watts, Jar 1.5 Liters, 1 Speed and Pulse, Grinder, Ice Crush, Zelkrom Blades, White",
    "rating": "4.3",
    "count": "271"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/philips-hd9270-essential-airfryer-xl-2000-watts-134993641.html",
    "aff": "https://jmia.io/5EGm0pb",
    "name": "Philips HD9270 Essential Airfryer XL - 2000 Watts"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/lm4358eg-blendforce-blender-800-watts-glass-jar-1.75-liters-2-speeds-and-pulse-grinder-and-grater-ice-crush-powelix-blades-black-moulinex-mpg3966275.html",
    "aff": "https://jmia.io/MacOW4C",
    "name": "Moulinex LM4358EG Blendforce, Blender, 800 Watts, Glass Jar 1.75 Liters, 2 Speeds and Pulse, Grinder and Grater, Ice Crush, Powelix Blades, Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/blackdecker-af400-digital-air-fryer-4l-1.2kg-1500w-black-133993366.html",
    "aff": "https://jmia.io/goODjH1",
    "name": "BLACK+DECKER AF400 Digital Air Fryer - 4L - 1.2KG - 1500W - Black"
   }
  ]
 },
 {
  "id": "fashion",
  "title": "👕 الأزياء والموضة",
  "note": "",
  "icon": "👟",
  "items": [
   {
    "store": "amazon",
    "asin": "B0FWDB1FTY",
    "name": "Adidas Galaxy 8 M Men's White 40 2/3",
    "rating": "4.6",
    "count": "798"
   },
   {
    "store": "amazon",
    "asin": "B075Y72PHZ",
    "name": "Lenovo B210 15.6 inch Casual Laptop Backpack, Black",
    "rating": "4.6",
    "count": "36,928"
   },
   {
    "store": "amazon",
    "asin": "B0DCK1SDJR",
    "name": "HP A08JXAA Everyday 16 inch Laptop Backpack - Odyssey Gray",
    "rating": "4.5",
    "count": "410"
   },
   {
    "store": "amazon",
    "asin": "B088HH1ZSQ",
    "name": "Casio Watch for Unisex F-91WS-8DF Digital Resin Band Grey",
    "rating": "4.7",
    "count": "228"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/adidas-advantage-base-2.0-shoes-ig9184-134066458.html",
    "aff": "https://jmia.io/8TyQyKI",
    "name": "ADIDAS Advantage Base 2.0 Shoes IG9184"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/cat-laptop-backpack-kh303-stylish-durable-comfortable-everyday-backpack-135184657.html",
    "aff": "https://jmia.io/cIAmA4v",
    "name": "CAT Laptop Backpack KH303 Stylish, Durable & Comfortable Everyday Backpack"
   }
  ]
 },
 {
  "id": "makeup",
  "title": "💄 المكياج",
  "note": "",
  "icon": "💄",
  "items": [
   {
    "store": "amazon",
    "asin": "B01IW02HX2",
    "name": "NYX Professional Makeup Ultimate Eye Shadow Palette, Pressed Pigments, 16 Shades, Matte, Satin, Metallic, Shade: Warm Neutrals",
    "rating": "4.6",
    "count": "13,304"
   },
   {
    "store": "amazon",
    "asin": "B01MZDK67I",
    "name": "L'Oréal Paris Infaillible Le Matte Resistance Liquid Lipstick up to 16 Hour wear, 120 MAJOR CRUSH",
    "rating": "4.5",
    "count": "2,021"
   },
   {
    "store": "amazon",
    "asin": "B07DSHXRQM",
    "name": "L'Oréal Paris Infallible Stay Fresh 24H Foundation - 30 ml, 140 Golden Beige",
    "rating": "4.4",
    "count": "9,282"
   },
   {
    "store": "amazon",
    "asin": "B0DHCX41WF",
    "name": "Maybelline New-York Sky High Volume & Length Mascara, Green Altitude, 5 ml | Bamboo extracts and fibres, Flexible brush captures every lashe, Dermatologically tested, Sensitive eyes and lenses",
    "rating": "4.3",
    "count": "857"
   },
   {
    "store": "amazon",
    "asin": "B0816Q532Y",
    "name": "Maybelline New York Falsies Lash Lift Washable Mascara",
    "rating": "4.3",
    "count": "39,714"
   },
   {
    "store": "amazon",
    "asin": "B07Z7V68N8",
    "name": "Note Luminous Silk Compact Powder 01",
    "rating": "4.5",
    "count": "70"
   },
   {
    "store": "amazon",
    "asin": "B01GHP57Z4",
    "name": "Maybelline New York Fit Me Matte + Poreless – 115 Ivory | Fluid Texture, Matte Finish, Minimizes Pores Effect, For Normal to Oily Skin, Fit Me",
    "rating": "4.2",
    "count": "14,540"
   },
   {
    "store": "amazon",
    "asin": "B004LXONEQ",
    "name": "Rimmel Soft Kohl Kajal Eyeliner Pencil Stormy grey",
    "rating": "4.2",
    "count": "1,952"
   },
   {
    "store": "amazon",
    "asin": "B0BDMMP77S",
    "name": "YOLO Nail Polish 10ml universe 228",
    "rating": "4.3",
    "count": "1,567"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/maybelline-maybelline-mascara-volum-express-colossal-black-134197529.html",
    "aff": "https://jmia.io/bLKEHOr",
    "name": "Maybelline Maybelline Mascara Volum Express Colossal Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/maybelline-new-york-sky-high-mascara-lengthening-volumizing-green-altitude-134792487.html",
    "aff": "https://jmia.io/N7ZblhR",
    "name": "Maybelline New York Sky High Mascara Lengthening Volumizing Green Altitude"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/generic-nyx-professional-makeup-lip-lingerie-lipstick-dusk-to-dawn-134791290.html",
    "aff": "https://jmia.io/0G1syt2",
    "name": "NYX PROFESSIONAL MAKEUP Lip Lingerie Lipstick Dusk To Dawn"
   }
  ]
 },
 {
  "id": "skincare",
  "title": "🧴 العناية بالبشرة",
  "note": "",
  "icon": "🧴",
  "items": [
   {
    "store": "amazon",
    "asin": "B0088ZNVRS",
    "name": "NIVEA Moisturising Cream, Soft Refreshing, Jar 200ml",
    "rating": "4.6",
    "count": "1,236"
   },
   {
    "store": "amazon",
    "asin": "B009AX3HLC",
    "name": "Cetaphil Moisturizing Cream 100g",
    "rating": "4.4",
    "count": "1,326"
   },
   {
    "store": "amazon",
    "asin": "B07NQLJQHR",
    "name": "NIVEA Face Micellar Water, Soothing, Face Eyes Lips Makeup Remover with Amino Acid Complex + Dexpanthenol for Sensitive Skin, 400ml",
    "rating": "4.6",
    "count": "1,416"
   },
   {
    "store": "amazon",
    "asin": "B07BXZSCRL",
    "name": "Garnier Micellar Water Face Cleanser & Daily Make-up Remover - 400ml",
    "rating": "4.5",
    "count": "8,473"
   },
   {
    "store": "amazon",
    "asin": "B07MMFCTCX",
    "name": "Garnier SkinActive Micellar Cleansing Water Classic 100ml",
    "rating": "4.5",
    "count": "8,481"
   },
   {
    "store": "amazon",
    "asin": "B09RW3H5YJ",
    "name": "Eva Skin Clinic Hyaluronic Acid Night Cream 45 ml",
    "rating": "4.4",
    "count": "113"
   },
   {
    "store": "amazon",
    "asin": "B084N5J9Q8",
    "name": "L’Oréal Paris L'Oréal Paris Paris Hyaluron Expert Night Cream - 50ML",
    "rating": "4.2",
    "count": "2,048"
   },
   {
    "store": "amazon",
    "asin": "B0BBWJ4FLT",
    "name": "Neutrogena Retinol Boost Anti-Aging Night Cream with Pure Retinol, Collagen, Myrtle Extracts & Hyaluronic Acid, Deep Moisturizing, Smoothing, Elasticity, 50ml",
    "rating": "4.2",
    "count": "262"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/garnier-micellar-water-face-cleanser-and-daily-make-up-remover-400-ml-134385507.html",
    "aff": "https://jmia.io/YSjadEr",
    "name": "Garnier Micellar Water Face Cleanser and Daily Make-up Remover 400 ml"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/nivea-moisturising-cream-soft-refreshing-jar-100ml-134045316.html",
    "aff": "https://jmia.io/EEoaeDO",
    "name": "NIVEA Moisturising Cream, Soft Refreshing, Jar 100ml"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/cetaphil-moisturizing-lotion-normal-to-dry-skin-591ml-134576938.html",
    "aff": "https://jmia.io/bqTzuCw",
    "name": "Cetaphil Moisturizing Lotion Normal To Dry Skin 591ml"
   }
  ]
 },
 {
  "id": "personal",
  "title": "💇 العناية الشخصية",
  "note": "",
  "icon": "💇",
  "items": [
   {
    "store": "amazon",
    "asin": "B07YMPM4T6",
    "name": "Babyliss 6709DE Smooth Pro Hair dryer - 2100W",
    "rating": "4.5",
    "count": "2,084"
   },
   {
    "store": "amazon",
    "asin": "B07P67VGNZ",
    "name": "PHILIPS BHD003 Hairdryer DryCare Essential, 1400W, White",
    "rating": "4.4",
    "count": "888"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/avon-rare-pearls-eau-de-parfum-for-women-50ml-134792888.html",
    "aff": "https://jmia.io/PUR0LLA",
    "name": "Avon Rare Pearls Eau de Parfum for Women 50ml"
   }
  ]
 },
 {
  "id": "accessories",
  "title": "💍 الإكسسوارات",
  "note": "",
  "icon": "💍",
  "items": [
   {
    "store": "amazon",
    "asin": "B088HGY89N",
    "name": "Casio Unisex Watch - CA-53WF-2BDF Blue Dial, Blue Band",
    "rating": "4.6",
    "count": "23,951"
   },
   {
    "store": "amazon",
    "asin": "B07D3QQSV2",
    "name": "Titan Sparkle Women’s Watch with Swarovski Crystals | Quartz, Water Resistant, Mesh or Leather Band, pink2,",
    "rating": "4.4",
    "count": "112"
   },
   {
    "store": "amazon",
    "asin": "B08W515X14",
    "name": "Casio watch for women ltp-e415mr-7cdf analog metal rose gold",
    "rating": "4.5",
    "count": "44"
   },
   {
    "store": "amazon",
    "asin": "B0B6H7R1QY",
    "name": "DEARMAY 14K Gold Plated Necklaces for Women, Thin Layered Herringbone Choker Necklace, Snake Jewellery for Gifts 16 Inches, Gold Plated, Cubic Zirconia",
    "rating": "4.4",
    "count": "2,054"
   },
   {
    "store": "amazon",
    "asin": "B07RL452QM",
    "name": "18 cm Black Leather Bracelet for Women with Gift Box – Bow Bracelet – Jewellery Bracelets Beautiful Girlfriend Sister Daughter Mother Mom Partner Gifts Couple Women Woman Black Leather Gift Box",
    "rating": "4.3",
    "count": "966"
   },
   {
    "store": "amazon",
    "asin": "B08C2DZ4FR",
    "name": "Lcherry Dainty Paperclip Choker Necklace 14K Gold Plated Paper Clip Chain Necklace for Women, Metal, No Gemstone",
    "rating": "4.3",
    "count": "731"
   },
   {
    "store": "amazon",
    "asin": "B0D4HPG2YC",
    "name": "Blooms Bow Hair Clips Set - 4 Large Hair Clips, Non-Slip and Strong Hair Clips, Hair Clip for Women with Long Hair, Perfect for Everyday Use and Work",
    "rating": "4.4",
    "count": "175"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/casio-w-215h-7a2vdf-unisex-watch-133589279.html",
    "aff": "https://jmia.io/TNPp04d",
    "name": "Casio W-215H-7A2VDF Unisex Watch"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/casio-analog-womens-watch-lrw-250h-9a1vdf-134101234.html",
    "aff": "https://jmia.io/27LP3ui",
    "name": "Casio Analog Women's Watch LRW-250H-9A1VDF"
   }
  ]
 },
 {
  "id": "electronics",
  "title": "📱 الإلكترونيات",
  "note": "قسم تكميلي",
  "icon": "🎧",
  "items": [
   {
    "store": "amazon",
    "asin": "B0GQL9JZS7",
    "name": "REDMI Watch 6 Smartwatch, 2.07\" AMOLED 2000 Nits, 24-Day Battery, 5ATM Swim-Proof, Dual GPS, Bluetooth Calling, Heart Rate & SpO2 Monitor, HyperOS - Black",
    "rating": "4.5",
    "count": "1,841"
   },
   {
    "store": "amazon",
    "asin": "B0CTNWBT1Z",
    "name": "JBL Go 4 - Ultra-Portable, Waterproof and Dustproof Bluetooth Speaker, Big Pro Sound with Punchy bass, 7-Hour Built-in Battery, Made in Part with Recycled Materials (Black)",
    "rating": "4.7",
    "count": "20,337"
   },
   {
    "store": "amazon",
    "asin": "B0DXKNBQS6",
    "name": "JBL JBLCHARGE6BLK Charge 6 Portable Bluetooth Speaker Black | Waterproof and drop-proof, AI boost, 28 hours playtime, Auracast, integrated power bank, removable carrying strap",
    "rating": "4.7",
    "count": "4,887"
   },
   {
    "store": "amazon",
    "asin": "B0CPLYCC3N",
    "name": "Soundcore By Anker R50i True Wireless Earbuds 10mm Drivers with Big Bass, Bluetooth 5.3, 30H Playtime, IPX5-Water Resistant, AI Clear Calls with 2 Mics, 22 Preset EQs via App,Blue, 18 Months Warranty",
    "rating": "4.3",
    "count": "542"
   },
   {
    "store": "amazon",
    "asin": "B0BX444H6R",
    "name": "Joyroom JR-QP191 22.5W Fast Charging Power Bank 10000mAh Portable Battery Pack Compact Design – Black",
    "rating": "4.3",
    "count": "71"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/anker-soundcore-r50i-nc-a3959h11-wireless-earbuds-adaptive-anc-up-to-42db-10mm-bassup-drivers-4-ai-microphones-up-to-45-hours-playtime-bluetooth-5.4-ip54-2-in-1-charging-case-phone-stand-black-135164034.html",
    "aff": "https://jmia.io/si7C3Pi",
    "name": "Anker Soundcore R50i NC A3959H11 Wireless Earbuds, Adaptive ANC up to 42dB, 10mm BassUp Drivers, 4 AI Microphones, Up to 45 Hours Playtime, Bluetooth 5.4, IP54, 2-in-1 Charging Case & Phone Stand – Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/jbl-charge-6-portable-bluetooth-speaker-black-135291140.html",
    "aff": "https://jmia.io/gh0piEr",
    "name": "Jbl Charge 6 Portable Bluetooth Speaker Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/oraimo-freepods-3c-oeb-e104dc-black-133683705.html",
    "aff": "https://jmia.io/g90TJAb",
    "name": "Oraimo FreePods 3C (OEB-E104DC) - Black"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/xiaomi-power-bank-10000mah-22.5w-lite-lite-grey-134342072.html",
    "aff": "https://jmia.io/6CDVnNE",
    "name": "XIAOMI Power Bank 10000mAh 22.5W Lite - Lite Grey"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/xiaomi-smart-watch-5-active-bluetooth-5.3-2-inch-silver-135443341.html",
    "aff": "https://jmia.io/k0Wnen9",
    "name": "XIAOMI Smart Watch 5 Active, Bluetooth 5.3, 2 Inch - Silver"
   },
   {
    "store": "jumia",
    "url": "https://www.jumia.com.eg/jbl-go5-bluetooth-speaker-134873853.html",
    "aff": "https://jmia.io/Jm19kEh",
    "name": "JBL Go5 Bluetooth Speaker"
   }
  ]
 }
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link = p => p.store === "jumia"
  ? (p.aff || p.url)
  : `https://www.amazon.eg/dp/${p.asin}` + (AFFILIATE_TAG ? `?tag=${encodeURIComponent(AFFILIATE_TAG)}` : "");
function render(q = ""){
  q = q.trim().toLowerCase();
  const html = sections.map(sec => {
    const items = sec.items.filter(p => !q || (p.name + " " + sec.title).toLowerCase().includes(q));
    if(!items.length) return "";
    return `<section id="${sec.id}" class="section">
      <div class="sectionHead"><h2>${sec.title}${sec.note ? ` <small class="note">(${sec.note})</small>` : ""}</h2></div>
      <div class="products">${items.map(p => `
        <article class="product">
          <div class="productImage" aria-hidden="true">${sec.icon}</div>
          <h3 dir="auto">${esc(p.name)}</h3>
          <div class="why">${p.store === "amazon" ? `تقييم أمازون: ${p.rating} ★ (${p.count} تقييم)` : "&nbsp;"}</div>
          <a class="buy buy-${p.store}" href="${link(p)}" rel="sponsored noopener" target="_blank">شاهد على ${STORES[p.store]} ←</a>
        </article>`).join("")}</div>
    </section>`;
  }).join("");
  document.getElementById("sections").innerHTML = html || '<div class="emptySearch">لا توجد منتجات مطابقة لبحثك.</div>';
}
document.getElementById("searchInput").addEventListener("input", e => render(e.target.value));
render();

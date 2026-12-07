const imageFiles = import.meta.glob("../assets/images/products/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default"
})

export function getImage(id) {
  const path = Object.keys(imageFiles).find((name) => name.includes("/" + id + "."))
  if (path) {
    return imageFiles[path]
  }
  return ""
}

export const products = [
  {
    id: 1,
    name: "Hydrating Facial Cleanser",
    brand: "CeraVe",
    category: "skincare",
    price: 13.68,
    size: "355 ml (12 fl oz)",
    desc: {
      en: "A gentle non-foaming cleanser with ceramides and hyaluronic acid. Made for normal to dry skin.",
      ar: "غسول لطيف بدون رغوة يحتوي على السيراميد وحمض الهيالورونيك. مناسب للبشرة العادية إلى الجافة."
    }
  },
  {
    id: 2,
    name: "Moisturizing Cream",
    brand: "CeraVe",
    category: "skincare",
    price: 15.97,
    size: "454 g (16 oz)",
    desc: {
      en: "A rich cream with ceramides and hyaluronic acid for face and body. Made for normal to very dry skin.",
      ar: "كريم غني بالسيراميد وحمض الهيالورونيك للوجه والجسم. مناسب للبشرة العادية إلى الجافة جدًا."
    }
  },
  {
    id: 3,
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    category: "skincare",
    price: 7.50,
    size: "30 ml (1 fl oz)",
    desc: {
      en: "A hydrating serum with hyaluronic acid and vitamin B5 for smoother, softer looking skin.",
      ar: "سيروم مرطب بحمض الهيالورونيك وفيتامين B5 لبشرة تبدو أنعم وأكثر ملاسة."
    }
  },
  {
    id: 4,
    name: "Anthelios UVMune 400 Invisible Fluid SPF50+",
    brand: "La Roche-Posay",
    category: "skincare",
    price: 39.99,
    size: "50 ml (1.7 fl oz)",
    desc: {
      en: "A lightweight daily facial sunscreen with very high UVA and UVB protection.",
      ar: "واقي شمس خفيف للوجه للاستخدام اليومي بحماية عالية جدًا من الأشعة UVA وUVB."
    }
  },
  {
    id: 5,
    name: "Hydrating Cream-to-Foam Cleanser",
    brand: "CeraVe",
    category: "skincare",
    price: 13.99,
    size: "236 ml (8 fl oz)",
    desc: {
      en: "A gentle cleanser that removes dirt, excess oil and makeup while helping maintain the skin barrier.",
      ar: "غسول لطيف ينظف البشرة من الأوساخ والزيوت الزائدة والمكياج مع المساعدة في الحفاظ على حاجز البشرة."
    }
  },
  {
    id: 6,
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "skincare",
    price: 6.00,
    size: "30 ml (1 fl oz)",
    desc: {
      en: "A water-based serum formulated with niacinamide and zinc to improve the appearance of uneven skin tone and excess oil.",
      ar: "سيروم مائي يحتوي على النياسيناميد والزنك للمساعدة في تحسين مظهر تفاوت لون البشرة والتحكم في الدهون الزائدة."
    }
  },
  {
    id: 7,
    name: "Cicaplast Baume B5+",
    brand: "La Roche-Posay",
    category: "skincare",
    price: 18.99,
    size: "40 ml (1.35 fl oz)",
    desc: {
      en: "A soothing multi-purpose balm formulated with panthenol and made for dry and sensitive skin.",
      ar: "بلسم متعدد الاستخدامات يحتوي على البانثينول ومخصص للعناية بالبشرة الجافة والحساسة."
    }
  },
  {
    id: 8,
    name: "Hydro Boost Water Gel",
    brand: "Neutrogena",
    category: "skincare",
    price: 19.99,
    size: "50 g (1.7 oz)",
    desc: {
      en: "A lightweight water gel moisturizer with hyaluronic acid that helps hydrate the skin.",
      ar: "مرطب جل مائي خفيف يحتوي على حمض الهيالورونيك ويساعد على ترطيب البشرة."
    }
  },
  {
    id: 9,
    name: "Skin Perfecting 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    category: "skincare",
    price: 35.00,
    size: "118 ml (4 fl oz)",
    desc: {
      en: "A leave-on exfoliant with salicylic acid that helps unclog pores and improve the appearance of uneven skin texture.",
      ar: "مقشر يُترك على البشرة ويحتوي على حمض الساليسيليك للمساعدة في تنظيف المسام وتحسين ملمس البشرة."
    }
  },
  {
    id: 10,
    name: "Sensibio H2O Micellar Water",
    brand: "Bioderma",
    category: "skincare",
    price: 16.99,
    size: "250 ml (8.4 fl oz)",
    desc: {
      en: "A gentle micellar cleansing water designed to remove makeup and impurities from sensitive skin.",
      ar: "ماء ميسيلار لطيف مصمم لإزالة المكياج والشوائب من البشرة الحساسة."
    }
  },
  {
    id: 11,
    name: "Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX",
    category: "skincare",
    price: 25.00,
    size: "100 ml (3.38 fl oz)",
    desc: {
      en: "A lightweight essence formulated with snail secretion filtrate to hydrate and improve the appearance of skin texture.",
      ar: "إيسنس خفيف يحتوي على مستخلص مخاط الحلزون لترطيب البشرة وتحسين مظهر ملمسها."
    }
  },
  {
    id: 12,
    name: "Advanced Repair Cream",
    brand: "Eucerin",
    category: "skincare",
    price: 14.99,
    size: "454 g (16 oz)",
    desc: {
      en: "A rich body cream formulated with ceramides and natural moisturizing factors for very dry skin.",
      ar: "كريم غني للجسم يحتوي على السيراميد وعوامل الترطيب الطبيعية للعناية بالبشرة شديدة الجفاف."
    }
  },
  {
    id: 13,
    name: "Relief Sun: Rice + Probiotics SPF50+",
    brand: "Beauty of Joseon",
    category: "skincare",
    price: 18.00,
    size: "50 ml (1.69 fl oz)",
    desc: {
      en: "A lightweight daily sunscreen with rice extract and SPF50+ PA++++ protection.",
      ar: "واقي شمس يومي خفيف يحتوي على مستخلص الأرز ويوفر حماية SPF50+ PA++++."
    }
  },
  {
    id: 14,
    name: "Calm + Restore Oat Gel Moisturizer",
    brand: "Aveeno",
    category: "skincare",
    price: 22.00,
    size: "50 ml (1.7 fl oz)",
    desc: {
      en: "A lightweight gel moisturizer formulated with oat to hydrate and soothe sensitive skin.",
      ar: "مرطب جل خفيف يحتوي على الشوفان لترطيب البشرة الحساسة وتهدئتها."
    }
  },
  {
    id: 15,
    name: "Gentle Skin Cleanser",
    brand: "Cetaphil",
    category: "skincare",
    price: 12.99,
    size: "236 ml (8 fl oz)",
    desc: {
      en: "A gentle daily cleanser designed to remove dirt and impurities without stripping the skin.",
      ar: "غسول يومي لطيف مصمم لإزالة الأوساخ والشوائب دون تجريد البشرة من ترطيبها."
    }
  },
  {
    id: 16,
    name: "Rose Hyaluronic Hydra Wash Off Pack",
    brand: "Mary & May",
    category: "skincare",
    price: 29.00, // verified USD store price
    size: "125 g (4.4 oz)",
    desc: {
      en: "A wash-off face pack with rose and hyaluronic acid.",
      ar: "ماسك وجه يُغسل بالماء بالورد وحمض الهيالورونيك."
    }
  },
  {
    id: 17,
    name: "Vegan Collagen Eye Serum",
    brand: "AXIS-Y",
    category: "skincare",
    price: 17.99, // verified USD store price
    size: "10 ml (0.33 fl oz)",
    desc: {
      en: "An eye serum with vegan collagen, a peptide complex and hyaluronic acid.",
      ar: "سيروم للعين بالكولاجين النباتي ومركب ببتيدات وحمض الهيالورونيك."
    }
  },
  {
    id: 18,
    name: "Eye Gels",
    brand: "XLASH",
    category: "skincare",
    price: 34.00, // DEMO estimate (USD), not a market price
    size: "60 pcs (30 pairs)",
    desc: {
      en: "Hydrating under-eye gel patches.",
      ar: "باتشات جل مرطبة لمنطقة تحت العين."
    }
  },
  {
    id: 19,
    name: "Vitamin C Booster Shot",
    brand: "Arencia",
    category: "skincare",
    price: 24.00, // verified USD store price
    size: "30 ml",
    desc: {
      en: "A vitamin C face and eye cream for a brighter look.",
      ar: "كريم فيتامين سي للوجه والعين لمظهر أكثر إشراقا."
    }
  },
  {
    id: 20,
    name: "Body Care Set",
    brand: "",
    category: "skincare",
    price: 60.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A brown body care set with hydrating mists, tanning oil and moisturiser jars.",
      ar: "سيت عناية بالجسم بدرجات البني فيه بخاخات ترطيب وزيت تسمير وجارات مرطب."
    }
  },
  {
    id: 21,
    name: "White and Gold Skincare Set",
    brand: "",
    category: "skincare",
    price: 55.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A white and gold skincare set with bottles, tubes, droppers and a cream jar.",
      ar: "سيت عناية بالبشرة أبيض وذهبي فيه زجاجات وتيوبات وقطارات وجار كريم."
    }
  },
  {
    id: 22,
    name: "Pink Korean-Style Skincare Set",
    brand: "",
    category: "skincare",
    price: 65.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A pink skincare set with a toner, creams, eye cream and dropper oils.",
      ar: "سيت عناية بالبشرة وردي فيه تونر وكريمات وكريم عين وزيوت بالقطارة."
    }
  },
  {
  id: 23,
    name: "Sage and Lilac Skincare Set",
    brand: "",
    category: "skincare",
    price: 50.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A sage green and lilac skincare set with serums, cream jars and tubes.",
      ar: "سيت عناية بالبشرة أخضر ساج وليلكي فيه سيرومات وجارات كريم وتيوبات."
    }
  },
  {
    id: 24,
    name: "Olive Green Skincare Set",
    brand: "",
    category: "skincare",
    price: 55.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "An olive green skincare set with dropper serums, creams, a lip balm and tubes.",
      ar: "سيت عناية بالبشرة أخضر زيتوني فيه سيرومات وكريمات وبلسم شفايف وتيوبات."
    }
  },
  {
    id: 25,
    name: "Jade Roller and Gua Sha Set",
    brand: "",
    category: "skincare",
    price: 12.00, // DEMO estimate (USD), not a market price
    size: "2 pieces",
    desc: {
      en: "A jade-coloured facial roller and gua sha tool for face massage.",
      ar: "رولر وجوا شا بلون اليشم لمساج الوجه."
    }
  },
  {
    id: 26,
    name: "No.3 Hair Perfector",
    brand: "Olaplex",
    category: "haircare",
    price: 30.00,
    size: "100 ml (3.3 fl oz)",
    desc: {
      en: "An at-home treatment that helps repair and strengthen damaged hair.",
      ar: "علاج منزلي يساعد على إصلاح الشعر التالف وتقويته."
    }
  },
  {
    id: 27,
    name: "Treatment Original",
    brand: "Moroccanoil",
    category: "haircare",
    price: 50.00,
    size: "100 ml (3.4 fl oz)",
    desc: {
      en: "An argan oil treatment that helps smooth frizz, add shine and detangle hair.",
      ar: "علاج بزيت الأرجان يساعد على تقليل الهيشان ويمنح الشعر لمعانًا ويسهّل تسريحه."
    }
  },
  {
    id: 28,
    name: "No.6 Bond Smoother",
    brand: "Olaplex",
    category: "haircare",
    price: 30.00,
    size: "100 ml (3.3 fl oz)",
    desc: {
      en: "A leave-in styling cream that helps smooth frizz and flyaways while adding softness to the hair.",
      ar: "كريم تصفيف يُترك على الشعر يساعد على تقليل الهيشان والشعر المتطاير ويمنح الشعر نعومة."
    }
  },
  {
    id: 29,
    name: "Hyaluron Plump Shampoo",
    brand: "L'Oreal Paris",
    category: "haircare",
    price: 8.99,
    size: "400 ml (13.5 fl oz)",
    desc: {
      en: "A hydrating shampoo formulated with hyaluronic acid to help moisturize dry hair.",
      ar: "شامبو مرطب يحتوي على حمض الهيالورونيك للمساعدة في ترطيب الشعر الجاف."
    }
  },
  {
    id: 30,
    name: "Coconut & Hibiscus Curl Enhancing Smoothie",
    brand: "SheaMoisture",
    category: "haircare",
    price: 13.99,
    size: "340 g (12 oz)",
    desc: {
      en: "A styling cream with coconut oil and hibiscus extract designed to moisturize and define curly hair.",
      ar: "كريم تصفيف بزيت جوز الهند ومستخلص الكركديه لترطيب الشعر الكيرلي وتحديد تموجاته."
    }
  },
  {
    id: 31,
    name: "Hydrating Conditioner",
    brand: "Moroccanoil",
    category: "haircare",
    price: 26.00,
    size: "250 ml (8.5 fl oz)",
    desc: {
      en: "A moisturizing conditioner formulated with argan oil to soften hair and improve manageability.",
      ar: "بلسم مرطب يحتوي على زيت الأرجان لتنعيم الشعر وتسهيل تصفيفه."
    }
  },
  {
    id: 32,
    name: "Nutritive 8H Magic Night Serum",
    brand: "Kérastase",
    category: "haircare",
    price: 59.00,
    size: "90 ml (3 fl oz)",
    desc: {
      en: "An overnight leave-in hair serum designed to nourish dry hair and improve softness.",
      ar: "سيروم يُترك على الشعر طوال الليل لتغذية الشعر الجاف وتحسين نعومته."
    }
  },
  {
    id: 33,
    name: "Dream Lengths Super Detangling Conditioner",
    brand: "L'Oreal Paris",
    category: "haircare",
    price: 8.99,
    size: "400 ml (13.5 fl oz)",
    desc: {
      en: "A detangling conditioner designed for long hair to help reduce knots and improve softness.",
      ar: "بلسم لفك تشابك الشعر الطويل يساعد على تقليل العقد وتحسين نعومة الشعر."
    }
  },
  {
    id: 34,
    name: "Renewing + Argan Oil of Morocco Shampoo",
    brand: "OGX",
    category: "haircare",
    price: 9.99,
    size: "385 ml (13 fl oz)",
    desc: {
      en: "A shampoo infused with argan oil that cleanses hair and helps improve its softness and shine.",
      ar: "شامبو غني بزيت الأرجان ينظف الشعر ويساعد على تحسين نعومته ولمعانه."
    }
  },
  {
    id: 35,
    name: "Curl Quench + Coconut Oil Shampoo",
    brand: "Maui Moisture",
    category: "haircare",
    price: 9.99,
    size: "385 ml (13 fl oz)",
    desc: {
      en: "A creamy shampoo with coconut oil and aloe vera designed for curly hair.",
      ar: "شامبو كريمي يحتوي على زيت جوز الهند والألوفيرا ومخصص للشعر الكيرلي."
    }
  },
  {
    id: 36,
    name: "Garnier Fructis Hair Food Banana 3-in-1",
    brand: "Garnier",
    category: "haircare",
    price: 9.99,
    size: "390 ml (13.5 fl oz)",
    desc: {
      en: "A multi-use banana hair treatment that can be used as a conditioner, hair mask or leave-in treatment.",
      ar: "ماسك شعر متعدد الاستخدامات بالموز يمكن استعماله كبلسم أو ماسك أو كريم يُترك على الشعر."
    }
  },
  {
    id: 37,
    name: "Thermal Creations Heat Tamer Spray",
    brand: "TRESemmé",
    category: "haircare",
    price: 7.99,
    size: "236 ml (8 fl oz)",
    desc: {
      en: "A heat protection spray designed to help protect hair during heat styling.",
      ar: "بخاخ لحماية الشعر أثناء التصفيف باستخدام أدوات الحرارة."
    }
  },
  {
    id: 38,
    name: "Pro-V Repair & Protect Shampoo",
    brand: "Pantene",
    category: "haircare",
    price: 8.99,
    size: "530 ml (17.9 fl oz)",
    desc: {
      en: "A daily shampoo formulated to cleanse hair and help improve the appearance of damaged strands.",
      ar: "شامبو يومي ينظف الشعر ويساعد على تحسين مظهر خصلات الشعر المتضررة."
    }
  },
  {
    id: 39,
    name: "Acidic Bonding Concentrate Shampoo",
    brand: "Redken",
    category: "haircare",
    price: 30.00,
    size: "300 ml (10.1 fl oz)",
    desc: {
      en: "A professional shampoo formulated for damaged hair to cleanse and improve hair strength and softness.",
      ar: "شامبو احترافي مخصص للشعر المتضرر لتنظيفه والمساعدة في تحسين قوته ونعومته."
    }
  },
  {
    id: 40,
    name: "Don't Despair, Repair! Deep Conditioning Mask",
    brand: "Briogeo",
    category: "haircare",
    price: 39.00,
    size: "236 ml (8 fl oz)",
    desc: {
      en: "A deep conditioning hair mask formulated to moisturize dry hair and improve softness.",
      ar: "ماسك عناية عميقة للشعر يساعد على ترطيب الشعر الجاف وتحسين نعومته."
    }
  },
  {
    id: 41,
    name: "Gloss Absolu Hair Care Collection",
    brand: "Kérastase",
    category: "haircare",
    price: 130.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A Kérastase Gloss Absolu line-up with shampoo, conditioner, hair mask, glaze drops and hair perfume.",
      ar: "مجموعة كيراستاس جلوس أبسولو فيها شامبو وبلسم وماسك وقطرات لمعان وعطر شعر."
    }
  },
  {
    id: 42,
    name: "Healing Hair Ceremony Serum",
    brand: "Areté",
    category: "haircare",
    price: 37.00, // verified USD store price
    size: "30 ml (1 fl oz)",
    desc: {
      en: "A hair serum oil in a glass dropper bottle.",
      ar: "سيروم زيتي للشعر في زجاجة بالقطارة."
    }
  },
  {
    id: 43,
    name: "Luxury Hair Mask",
    brand: "Lumitress",
    category: "haircare",
    price: 59.95, // verified USD store price
    size: "",
    desc: {
      en: "A hair mask in a white jar with a gold lid.",
      ar: "ماسك شعر في علبة بيضاء بغطاء ذهبي."
    }
  },
  {
    id: 45,
    name: " Pink Scalp Massage Comb",
    brand: "Generic",
    category: "haircare",
    price: 14.00, // DEMO estimate (USD), not a market price
    size: "2 pieces",
    desc: {
      en: "A pair of pink wide-tooth combs for scalp massage.",
      ar: "مشطين ورديين بأسنان عريضة لمساج فروة الرأس."
    }
  },
  {
    id: 46,
    name: "Hair Oil and Skincare Set",
    brand: "Generic",
    category: "haircare",
    price: 45.00, // DEMO estimate (USD), not a market price
    size: "",
    desc: {
      en: "A mixed peach set with two amber dropper hair oils, a shampoo bottle and two skincare cream jars.",
      ar: "سيت خوخي مختلط فيه زجاجتين زيت شعر بالقطارة وزجاجة شامبو وجارين كريم للبشرة."
    }
  }
]

export const texts = {
  en: {
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    login: "Login",
    register: "Register",
    logout: "Logout",
    hello: "Hi",
    search: "Search products...",
    langButton: "العربية",
    tagline: "Your Beauty, Your Ritual.",
    heroText: "Skincare and haircare essentials from brands you trust, chosen for your everyday routine.",
    shopNow: "Shop Now",
    featured: "Featured Products",
    viewAll: "View all products",
    shopByCategory: "Shop by Category",
    skincare: "Skincare",
    haircare: "Haircare",
    all: "All",
    allBrands: "All brands",
    noProducts: "No products found. Try a different search or filter.",
    addToCart: "Add to Cart",
    size: "Size",
    quantity: "Quantity",
    back: "Back to products",
    notFound: "Product not found.",
    cart: "Cart",
    cartEmpty: "Your cart is empty.",
    total: "Total",
    checkout: "Checkout",
    remove: "Remove",
    wishlist: "Wishlist",
    wishlistEmpty: "No favorites yet. Tap the heart on a product to save it.",
    continueShopping: "Continue shopping",
    name: "Full name",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm password",
    phone: "Phone number",
    address: "Address",
    city: "City",
    message: "Message",
    send: "Send message",
    loginTitle: "Welcome back",
    registerTitle: "Create your account",
    noAccount: "New here?",
    haveAccount: "Already have an account?",
    wrongLogin: "Email or password is wrong.",
    emailUsed: "This email is already registered.",
    passwordShort: "Password must be at least 6 characters.",
    passwordMatch: "Passwords do not match.",
    checkoutTitle: "Checkout",
    summary: "Order summary",
    payment: "Payment",
    cashOnDelivery: "Cash on delivery",
    placeOrder: "Place order",
    loginFirst: "Please log in to complete your order.",
    orderDone: "Thank you, your order is placed!",
    orderDoneText: "We will contact you to confirm the delivery.",
    aboutTitle: "About RONAQ",
    about1: "RONAQ is an online store for skincare and haircare. We bring together products from well-known brands in one calm and simple place.",
    about2: "Every product page shows the original brand, size and description, so you know exactly what you are buying.",
    contactTitle: "Contact us",
    contactText: "Have a question about an order or a product? Send us a message.",
    contactThanks: "Thank you! Your message was sent.",
    footerText: "Skincare and haircare from brands you trust.",
    rights: "All rights reserved.",
    addedToCart: "Added to cart",
    addedToWishlist: "Saved to wishlist",
    removedFromWishlist: "Removed from wishlist",
    brandsTitle: "Brands in our store",
    whyTitle: "Why RONAQ",
    why1Title: "Original brands",
    why1Text: "Every product shows its real brand, like CeraVe and La Roche-Posay.",
    why2Title: "Clear details",
    why2Text: "Size and description are on every product page.",
    why3Title: "Easy to shop",
    why3Text: "Search, filter by brand and save your favorites."
  },
  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    about: "من نحن",
    contact: "تواصل معنا",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    logout: "تسجيل الخروج",
    hello: "أهلًا",
    search: "ابحث عن منتج...",
    langButton: "English",
    tagline: "جمالك، طقسك الخاص.",
    heroText: "أساسيات العناية بالبشرة والشعر من براندات موثوقة، مختارة لروتينك اليومي.",
    shopNow: "تسوق الآن",
    featured: "منتجات مميزة",
    viewAll: "عرض كل المنتجات",
    shopByCategory: "تسوق حسب القسم",
    skincare: "العناية بالبشرة",
    haircare: "العناية بالشعر",
    all: "الكل",
    allBrands: "كل البراندات",
    noProducts: "لا توجد منتجات. جرّب بحثًا أو فلتر مختلف.",
    addToCart: "أضف للسلة",
    size: "الحجم",
    quantity: "الكمية",
    back: "العودة للمنتجات",
    notFound: "المنتج غير موجود.",
    cart: "السلة",
    cartEmpty: "سلتك فارغة.",
    total: "الإجمالي",
    checkout: "إتمام الشراء",
    remove: "حذف",
    wishlist: "المفضلة",
    wishlistEmpty: "لا توجد منتجات مفضلة. اضغط على القلب في أي منتج لحفظه.",
    continueShopping: "متابعة التسوق",
    name: "الاسم بالكامل",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    phone: "رقم الهاتف",
    address: "العنوان",
    city: "المدينة",
    message: "الرسالة",
    send: "إرسال الرسالة",
    loginTitle: "أهلًا بعودتك",
    registerTitle: "أنشئ حسابك",
    noAccount: "جديد هنا؟",
    haveAccount: "عندك حساب بالفعل؟",
    wrongLogin: "البريد أو كلمة المرور غير صحيحة.",
    emailUsed: "هذا البريد مسجل بالفعل.",
    passwordShort: "كلمة المرور لازم تكون 6 أحرف على الأقل.",
    passwordMatch: "كلمتا المرور غير متطابقتين.",
    checkoutTitle: "إتمام الشراء",
    summary: "ملخص الطلب",
    payment: "الدفع",
    cashOnDelivery: "الدفع عند الاستلام",
    placeOrder: "تأكيد الطلب",
    loginFirst: "سجّل الدخول أولًا لإتمام طلبك.",
    orderDone: "شكرًا لك، تم تسجيل طلبك!",
    orderDoneText: "سنتواصل معك لتأكيد التوصيل.",
    aboutTitle: "عن رونق",
    about1: "رونق متجر إلكتروني لمنتجات العناية بالبشرة والشعر. بنجمع منتجات من براندات معروفة في مكان هادئ وبسيط.",
    about2: "كل صفحة منتج تعرض البراند الأصلي والحجم والوصف، عشان تعرفي بالظبط إيه اللي بتشتريه.",
    contactTitle: "تواصل معنا",
    contactText: "عندك سؤال عن طلب أو منتج؟ ابعتلنا رسالة.",
    contactThanks: "شكرًا لك! تم إرسال رسالتك.",
    footerText: "عناية بالبشرة والشعر من براندات موثوقة.",
    rights: "جميع الحقوق محفوظة.",
    addedToCart: "تمت الإضافة للسلة",
    addedToWishlist: "تم الحفظ في المفضلة",
    removedFromWishlist: "تمت الإزالة من المفضلة",
    brandsTitle: "البراندات في متجرنا",
    whyTitle: "لماذا رونق",
    why1Title: "براندات أصلية",
    why1Text: "كل منتج يعرض البراند الأصلي، مثل CeraVe وLa Roche-Posay.",
    why2Title: "تفاصيل واضحة",
    why2Text: "الحجم والوصف موجودين في صفحة كل منتج.",
    why3Title: "تسوق سهل",
    why3Text: "ابحثي وفلتري بالبراند واحفظي المفضلة."
  }
}
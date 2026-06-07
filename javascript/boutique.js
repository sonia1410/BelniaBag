const BASE_PATH = window.location.pathname.includes("/content/") ? "../photos/" : "photos/";
const PRODUCTS = [
  {
    id: 1,
    brand: "Chanel",
    name: "Vanity Case Mini",
    category: "Luxe",
    description: "Sac vanity en cuir matelassé avec chaîne dorée et logo CC emblématique. Un accessoire intemporel qui allie élégance et praticité.",
    sizes : ["Mini", "Small"],
    colors: ["#1a1a1a", "#8B7355", "#C0C0C0", "#CC0000", "#FFFFFF"],
    colorNames: ["Noir", "Beige", "Argenté", "Rouge", "Blanc"],
    price: { EUR: 2850, DZD: 388000, USD: 3100 },
    image:   "../photos/CHANEL_NOIR.jpg",
     colorImages: [
      "../photos/CHANEL_NOIR.jpg",
      "../photos/CHANEL1_BEIGE.jpg",
      "../photos/CHANEL_ARGENTE.jpg",
      "../photos/CHANEL_ROUGE.jpg",
      "../photos/CHANEL_BLANC.jpg"
  ],
    images: [
      "../photos/CHANEL_NOIR.jpg",
      "../photos/CHANEL1_BEIGE.jpg",
      "../photos/CHANEL_ARGENTE.jpg",
      "../photos/CHANEL_ROUGE.jpg",
      "../photos/CHANEL_BLANC.jpg"
    ],
    badge: "Bestseller",
    featured: true
  },
  {
    id: 2,
    brand: "Chanel",
    name: "Classic Flap Mini",
    category: "Luxe",
    description: "L'iconique sac à rabat Chanel en version mini. Cuir matelassé et quincaillerie en métal doré. La définition du luxe parisien.",
    sizes : ["Mini", "Small", "Medium"],
    colors: ["#1a1a1a", "#C0C0C0", "#FFD700", "#6B2D3E", "#FF1493"],
    colorNames: ["Noir", "Argent", "Or", "Bordeaux", "Rose fuchsia"],
    price: { EUR: 4200, DZD: 572000, USD: 4560 },
    image: "../photos/CHANEL_NOIR2.jpg",
     colorImages: [
      "../photos/CHANEL_NOIR2.jpg",
      "../photos/CHANEL_ARGENTE2.jpg",
      "../photos/CHANEL_OR1.jpg",
      "../photos/CHANEL_BORDEAUX.jpg",
      "../photos/CHANEL_ROSE.jpg"
     ],
  
    images: [
      "../photos/CHANEL_NOIR2.jpg",
      "../photos/CHANEL_ARGENTE2.jpg",
      "../photos/CHANEL_OR.jpg",
      "../photos/CHANEL_BORDEAUX.jpg",
      "../photos/CHANEL_ROSE.jpg"
     ], 

    badge: "Nouveau",
    featured: true
  },

  {
    id: 3,
    brand: "Louis Vuitton",
    name: "Neverfull MM",
    category: "Voyage",
    description: "Le tote bag iconique en toile Damier Ébène. Spacieux, pratique et élégant. Idéal pour le quotidien comme pour les voyages.",
     sizes : ["PM", "MM", "GM"],
    colors: ["#8B7355", "#1a1a1a", "#E8D5B7", "#F5F0E8"],
    colorNames: ["Marron", "Noir", "Beige", "Blanc casse"],
    price: { EUR: 1680, DZD: 229000, USD: 1825 },
    image: "LOUIS_VUITTON_MARRON.jpg",
    colorImages: [
       "LOUIS_VUITTON_MARRON.jpg",
      "LOUIS_VUITTON_NOIR2.jpg",
      "LOUIS_VUITTON_BEIGE2.jpg",
      "LOUIS_VUITTON_BLANC_CASSE.jpg"
    ],
    images: [
      "LOUIS_VUITTON_MARRON.jpg",
      "LOUIS_VUITTON_NOIR.jpg",
      "LOUIS_VUITTON_BEIGE.jpg",
      "LOUIS_VUITTON_BLANC_CASSE.jpg"
    ],
    badge: "Classique",
    featured: true
  },
  {
    id: 4,
    brand: "Louis Vuitton",
    name: "Alma BB",
    category: "Luxe",
    description: "Sac structure en cuir Monogram avec deux poignées et fermeture à cadenas. L'élégance architecturale de Louis Vuitton.",
     sizes : ["BB", "PM", "MM"],
    colors: ["#BCA086", "#1a1a1a", "#C47A3A", "#F4B8C1"],
    colorNames: ["Beige", "Noir", "Caramel", "Rose poudre"],
    price: { EUR: 1350, DZD: 184000, USD: 1470 },
    image: "LOUIS_VUITTON_BEIGE.jpg",
    colorImages: [
        "LOUIS_VUITTON_BEIGE.jpg",
      "LOUIS_VUITTON1_NOIR.jpg",
      "LOUIS_VUITTON_CARAMEL.jpg",
      "LOUIS_VUITTON_ROSE_POUDRE.jpg"
    ],
    images: [
         "LOUIS_VUITTON_BEIGE.jpg",
      "LOUIS_VUITTON1_NOIR.jpg",
      "LOUIS_VUITTON_CARAMEL.jpg",
      "LOUIS_VUITTON_ROSE_POUDRE.jpg"
    ],
    badge: "Iconique",
    featured: false
  },
  {
    id: 5,
    brand: "Louis Vuitton",
    name: "Capucines Mini",
    category: "Luxe",
    description: "Sac de soirée ultra-raffiné en cuir Taurillon. Monogramme LV en métal doré. L'incarnation du luxe moderne et discret.",
     sizes : ["Mini", "BB", "PM"],
    colors: ["#F5F0E8", "#1a1a1a", "#C8A8D8", "#87CEEB", "#CC0000"],
    colorNames: ["Crème", "Noir", "Lilas", "Bleu ciel", "Rouge"],
    price: { EUR: 4100, DZD: 559000, USD: 4460 },
    image: "LOUIS_VUITTON_NOIR_CREME.jpg",
    colorImages : [
      "LOUIS_VUITTON_NOIR_CREME.jpg",
      "LOUIS_VUITTON_NOIR.jpg",
      "LOUIS_VUITTON_VIOLET.jpg",
      "LOUIS_VUITTON_BLEU_CIEL.jpg",
      "LOUIS_VUITTON_ROUGE.jpg"
    ],
    images: [
       "LOUIS_VUITTON_NOIR_CREME.jpg",
      "LOUIS_VUITTON_NOIR.jpg",
      "LOUIS_VUITTON_VIOLET.jpg",
      "LOUIS_VUITTON_BLEU_CIEL.jpg",
      "LOUIS_VUITTON_ROUGE.jpg"
    ],
    badge: "Nouveau",
    featured: true
  },

  {
    id: 6,
    brand: "Dior",
    name: "Saddle Bag",
    category: "Casual",
    description: "Le sac sellier emblématique de Dior en cuir grainé avec fermoir D doré. Un design reconnaissable entre tous.",
    sizes : ["Mini", "Small", "Medium"],
    colors: ["#1a1a1a", "#B47448", "#E8D5B7", "#4A6B3A", "#FF0000"],
    colorNames: ["Noir", "Cognac", "Nude", "Olive", "Rouge vif"],
    price: { EUR: 3500, DZD: 477000, USD: 3800 },
    image: "DIOR_NOIR2.jpg",
    colorImages :[
    "DIOR_NOIR2.jpg",
    "DIOR_COGNAC.jpg",
    "DIOR_NUDE.jpg",
    "DIOR_OLIVE.jpg",
    "DIOR_ROUGE_VIF.jpg"
    ],
    images: [
    "DIOR_NOIR2.jpg",
    "DIOR_COGNAC.jpg",
    "DIOR_NUDE.jpg",
    "DIOR_OLIVE.jpg",
    "DIOR_ROUGE_VIF.jpg"
    ],
    badge: "Signature",
    featured: true
  },
  {
    id: 7,
    brand: "Dior",
    name: "Lady Dior Mini",
    category: "Luxe",
    description: "Le sac iconique en cuir cannage avec breloques DIOR dorées. Raffinement et féminité à l'état pur.",
    sizes : ["Mini", "Small", "Medium", "Large"],
    colors: ["#1a1a1a", "#F8C8A8", "#8B7355", "#1B2A6B", "#C8C8C8"],
    colorNames: ["Noir", "Rose", "Caramel", "Bleu nuit", "Gris perle"],
    price: { EUR: 4800, DZD: 654000, USD: 5220 },
    image: "DIOR_NOIR3.jpg",
    colorImages :[
    "DIOR_NOIR3.jpg",
    "DIOR_ROSE.jpg",
    "DIOR_CARAMEL.jpg",
    "DIOR_BLEU_NUIT.jpg",
    "DIOR_GRIS.jpg"
    ],
    images: [
       "DIOR_NOIR3.jpg",
    "DIOR_COGNAC.jpg",
    "DIOR_NUDE.jpg",
    "DIOR_OLIVE.jpg",
    "DIOR_ROUGE_VIF.jpg"
    ],
    badge: "Bestseller",
    featured: false
  },
  {
    id: 8,
    brand: "Dior",
    name: "Caro Small",
    category: "Casual",
    description: "Sac compact en cuir Cannage ultra-doux avec fermoir CD doré. Design contemporain avec l'ADN Dior.",
    sizes : ["Small", "Medium"],
    colors: ["#1a1a1a", "#C8A8D8", "#F5F0E8", "#FFFFFF", "#40E0D0"],
    colorNames: ["Noir", "Lilas", "Beige", "Blanc", "Turquoise"],
    price: { EUR: 3900, DZD: 531000, USD: 4240 },
    image: "DIOR_NOIR.jpg",
    colorImages :[
     "DIOR_NOIR.jpg",
     "DIOR_LILAS.jpg",
     "DIOR_BLANC_CASSE.jpg",
     "DIOR_BLANC.jpg",
     "DIOR_TURQUOISE.jpg"
    ],
    images: [
      "DIOR_NOIR.jpg",
      "DIOR_LILAS.jpg",
      "DIOR_BLANC_CASSE.jpg",
      "DIOR_BLANC.jpg",
      "DIOR_TURQUOISE.jpg"
    ],
    badge: "Exclusif",
    featured: true
  },

  {
    id: 9,
    brand: "Gucci",
    name: "Ophidia Mini",
    category: "Casual",
    description: "Petit sac en toile GG suprême avec finitions en cuir naturel. La pièce emblématique de l'ère Alessandro Michele.",
    sizes : ["Mini", "Small", "Medium"],
    colors: ["#C8B89A", "#1a1a1a", "#8B7355","#F4B8C1" ],
    colorNames: ["GG Beige", "Noir", "Marron", "Rose Poudre"],
    price: { EUR: 1290, DZD: 176000, USD: 1400 },
    image: "GUCCI_BEIGE.jpg",
    colorImages :[
      "GUCCI_BEIGE.jpg",
      "GUCCI1_NOIR.jpg",
      "GUCCI_MARRON.jpg",
      "GUCCI_ROSE_POUDRE.jpg"
    ],
    images: [
    "GUCCI_BEIGE.jpg",
    "GUCCI1_NOIR.jpg",
    "GUCCI_MARRON.jpg",
    "GUCCI_ROSE_POUDRE.jpg"
    ],
    badge: "Classique",
    featured: true
  },
  {
    id: 10,
    brand: "Gucci",
    name: "Marmont Mini",
    category: "Luxe",
    description: "Sac matelassé en cuir chevron avec double G doré et chaîne dorée. L'alliance parfaite entre modernité et héritage Gucci.",
    sizes : ["Mini", "Small", "Medium", "Large"],
    colors: ["#1a1a1a", "#B47448", "#E8C8A8", "#FFCBA4", "#6B3A2A"],
    colorNames: ["Noir", "Cognac", "Nude", "Peche", "Marron" ],
    price: { EUR: 1890, DZD: 258000, USD: 2060 },
    image: "GUCCI_NOIR.jpg",
    colorImages :[
      "GUCCI_NOIR.jpg",
      "GUCCI_COGNAC.jpg",
      "GUCCI_NUDE.jpg",
      "GUCCI_PECHE.jpg",
      "GUCCI_MARRON2.jpg"
    ],
    images: [
       "GUCCI_NOIR.jpg",
      "GUCCI_COGNAC.jpg",
      "GUCCI_NUDE.jpg",
      "GUCCI_PECHE.jpg",
      "GUCCI_MARRON2.jpg"
    ],
    badge: "Nouveau",
    featured: false
  },
  {
    id: 11,
    brand: "Gucci",
    name: "GG Supreme Tote",
    category: "Voyage",
    description: "Grand tote en toile GG Suprême avec finitions cuir cognac. Capacité généreuse pour un quotidien élégant.",
    sizes : ["Small", "Medium", "Large"],
    colors: ["#C8B89A", "#1a1a1a", "#FFFFFF", "#1A3A8B"],
    colorNames: ["GG Beige", "Noir", "Blanc", "Bleu roi"],
    price: { EUR: 2200, DZD: 300000, USD: 2390 },
    image: "GUCCI_BEIGE2.jpg",
     colorImages :[
      "GUCCI_BEIGE2.jpg",
      "GUCCI_NOIR3.jpg",
      "GUCCI_BLANC.jpg",
      "GUCCI_BLEU_ROI.jpg"
    ],
    images: [
      "GUCCI_BEIGE2.jpg",
      "GUCCI_NOIR3.jpg",
      "GUCCI_BLANC.jpg",
      "GUCCI_BLEU_ROI.jpg"
    ],
    badge: "Voyage",
    featured: false
  },

  {
    id: 12,
    brand: "Hermès",
    name: "Kelly 25",
    category: "Luxe",
    description: "Le sac le plus convoité au monde. Cuir Togo bordeaux avec quincaillerie dorée et foulard. Artisanat d'excellence depuis 1956.",
    sizes : ["25", "28", "32", "35"],
    colors: ["#6B2D3E", "#1a1a1a", "#FFA500","#6B3A2A", "#CC0000", "#4A6B3A"],
    colorNames: ["Bordeaux", "Noir", "Orange", "Marron", "Rouge", "Kaki"],
    price: { EUR: 9800, DZD: 1335000, USD: 10650 },
    image: "HERMES_BORDEAUX2.jpg",
    colorImages :[
       "HERMES_BORDEAUX2.jpg",
      "HERMES_NOIR2.jpg",
      "HERMES_ORANGE.jpg",
      "HERMES_MARRON.jpg",
      "HERMES_ROUGE.jpg",
      "HERMES_VERT.jpg"
    ],
    images: [
      "HERMES_BORDEAUX2.jpg",
      "HERMES_NOIR2.jpg",
      "HERMES_ORANGE.jpg",
      "HERMES_MARRON.jpg",
      "HERMES_ROUGE.jpg",
      "HERMES_VERT.jpg"
    ],
    badge: "Rare",
    featured: true
  },
  {
    id: 13,
    brand: "Hermès",
    name: "Birkin 30",
    category: "Luxe",
    description: "L'objet de désir absolu. Maroquinerie d'exception faite main. Chaque pièce est unique, chaque piqure témoigne d'un savoir-faire ancestral.",
     sizes : ["25", "30", "35", "40"],
    colors: ["#1a1a1a", "#FFF9A6", "#D4A8B8", "#FFFFFF", "#6B2D3E"],
    colorNames: ["Noir","Jaune Pastel", "Rose Dragée", "Blanc", "Bordeaux"],
    price: { EUR: 14500, DZD: 1976000, USD: 15750 },
    image: "HERMES_NOIR.jpg",
    colorImages :[
      "HERMES_NOIR.jpg",
      "HERMES_JAUNE_PASTEL.jpg",
      "HERMES_ROSE_CLAIR.jpg",
      "HERMES_BLANC.jpg",
      "HERMES_BORDEAUX.jpg"
    ],
    images: [
      "HERMES_BORDEAUX2.jpg",
      "HERMES_NOIR2.jpg",
      "HERMES_ORANGE.jpg",
      "HERMES_MARRON.jpg",
      "HERMES_ROUGE.jpg",
      "HERMES_VERT.jpg"
    ],
    badge: "Exclusif",
    featured: true
  },

  {
    id: 14,
    brand: "Saint Laurent",
    name: "Sunset Medium",
    category: "Casual",
    description: "Sac en cuir lisse avec logo YSL doré signature et chaîne dorée. Allure rock et sophistiquée — l'esprit de la rive gauche.",
    sizes : ["Small", "Medium", "Large"],
    colors: ["#1a1a1a", "#E1AD01", "#FFFFFF", "#E8D5B7"],
    colorNames: ["Noir", "Jaune Moutarde", "Blanc", "Beige"],
    price: { EUR: 2150, DZD: 293000, USD: 2340 },
    image: "YVES_SAINT_LAURENT_NOIR2.jpg",
    colorImages :[
      "YVES_SAINT_LAURENT_NOIR2.jpg",
      "YVES_SAINT_LAURENT_JAUNE_MOUTARDE.jpg",
      "YVES_SAINT_LAURENT_BLANC.jpg",
      "YVES_SAINT_LAURENT_BEIGE2.jpg"
    ],
    images: [
      "YVES_SAINT_LAURENT_NOIR.jpg",
      "YVES_SAINT_LAURENT_JAUNE_MOUTARDE.jpg",
      "YVES_SAINT_LAURENT_BLANC.jpg",
      "YVES_SAINT_LAURENT_BEIGE.jpg"
    ],
    badge: "Signature",
    featured: true
  },
  {
    id: 15,
    brand: "Saint Laurent",
    name: "Envelope WOC",
    category: "Luxe",
    description: "Pochette-portefeuille en cuir matelassé chevron avec chaîne dorée. Compact et ultraélégant pour les soirées.",
    sizes : ["WOC", "Small"],
    colors: ["#1a1a1a", "#C8A8D8", "#E8C8A8", "#CC0000", "#FFFFFF", "#E8D5B7"],
    colorNames: ["Noir", "Violet", "Nude","rouge","blanc", "Beige"],
    price: { EUR: 1480, DZD: 202000, USD: 1610 },
    image: "YVES_SAINT_LAURENT_NOIR.jpg",
    colorImages :[
      "YVES_SAINT_LAURENT_NOIR.jpg",
      "YVES_SAINT_LAURENT_VIOLET.jpg",
      "YVES_SAINT_LAURENT_NUDE.jpg",
      "YVES_SAINT_LAURENT_ROUGE.jpg",
      "YVES_SAINT_LAURENT_BLANC2.jpg",
      "YVES_SAINT_LAURENT_BEIGE.jpg"
    ],
    images: [
  "YVES_SAINT_LAURENT_NOIR.jpg",
      "YVES_SAINT_LAURENT_VIOLET.jpg",
      "YVES_SAINT_LAURENT_NUDE.jpg",
      "YVES_SAINT_LAURENT_ROUGE.jpg",
      "YVES_SAINT_LAURENT_BLANC2.jpg",
      "YVES_SAINT_LAURENT_BEIGE.jpg"
    ],
    badge: "Nouveau",
    featured: false
  },

  {
    id: 16,
    brand: "Jacquemus",
    name: "Le Chiquito",
    category: "Casual",
    description: "Le micro-sac iconique de Jacquemus en cuir lisse. Minimaliste, audacieux et reconnaissable entre tous. Le it-bag de la génération.",
    sizes : ["Chiquito", "Small", "Long"],
    colors: ["#1a1a1a", "#C8A8D8", "#C47A3A", "#FFFFFF"],
    colorNames: ["Noir", "Lavande", "Terracotta", "Blanc"],
    price: { EUR: 550, DZD: 74900, USD: 598 },
    image: "JACQUEMUS_NOIR2.jpg",
    colorImages :[
  "JACQUEMUS_NOIR2.jpg",
  "JACQUEMUS_LAVANDE.jpg",
  "JACQUEMUS_TERRACOTTA.jpg",
  "JACQUEMUS_BLANC.jpg"
    ],
    images: [
  "JACQUEMUS_NOIR2.jpg",
  "JACQUEMUS_LAVANDE.jpg",
  "JACQUEMUS_TERRACOTTA.jpg",
  "JACQUEMUS_BLANC.jpg"
    ],
    badge: "Tendance",
    featured: true
  },
  {
    id: 17,
    brand: "Jacquemus",
    name: "Le Bambino",
    category: "Casual",
    description: "Version légèrement plus grande du Chiquito avec bandoulière réglable. Design épuré et contemporain, parfait pour le quotidien.",
    sizes : ["Bambino", "Long"],
    colors: ["#1a1a1a", "#B47448", "#F0E8D8", "#CC0000", "#6B2D6B", "#6B3A2A"],
    colorNames: ["Noir", "Cognac", "Crème", "Rouge", "Prune", "Marron"],
    price: { EUR: 620, DZD: 84500, USD: 674 },
    image: "JACQUEMUS_NOIR.jpg",
    colorImages :[ 
  "JACQUEMUS_NOIR.jpg",
  "JACQUEMUS_COGNAC.jpg",
   "JACQUEMUS_CREME.jpg",
  "JACQUEMUS_ROUGE.jpg",
  "JACQUEMUS_PRUNE.jpg",
  "JACQUEMUS_MARRON.jpg"
    ],
    images:[
  "JACQUEMUS_NOIR.jpg",
  "JACQUEMUS_COGNAC.jpg",
  "JACQUEMUS_CREME.jpg",
  "JACQUEMUS_ROUGE.jpg",
  "JACQUEMUS_PRUNE.jpg",
  "JACQUEMUS_MARRON.jpg"
    ],
    badge: "Nouveau",
    featured: true
  }
];

const CURRENCIES = {
  EUR: { symbol: "€", name: "Euro", flag: "🇪🇺" },
  DZD: { symbol: "DA", name: "Dinar Algérien", flag: "🇩🇿" },
  USD: { symbol: "$", name: "Dollar US", flag: "🇺🇸" }
};

let currentCurrency = localStorage.getItem("belnia_currency") || "EUR";

function formatPrice(priceObj) {
  const cur = CURRENCIES[currentCurrency];
  const val = priceObj[currentCurrency];
  if (currentCurrency === "EUR") return `${cur.symbol}${val.toLocaleString("fr-FR")}`;
  if (currentCurrency === "USD") return `${cur.symbol}${val.toLocaleString("en-US")}`;
  return `${val.toLocaleString("fr-DZ")} ${cur.symbol}`;
}

function setCurrency(code) {
  currentCurrency = code;
  localStorage.setItem("belnia_currency", code);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("belnia_cart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("belnia_cart", JSON.stringify(cart));
}

function updateCartQty(id, ci, delta) {
  let cart = getCart();
  let item = cart.find(x => x.id === id && x.colorIndex === ci);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(x => !(x.id === id && x.colorIndex === ci));
    }
    saveCart(cart);
  }
}

function removeFromCart(id, ci) {
  let cart = getCart();
  cart = cart.filter(x => !(x.id === id && x.colorIndex === ci));
  saveCart(cart);
}

function addToCart(product, colorIndex, size) {
  let cart = getCart();
  let ci = colorIndex !== undefined ? parseInt(colorIndex) : 0;
  let selectedSize = size || 'S'; 
  let item = cart.find(x => x.id === product.id && x.colorIndex === ci);
  
  if (item) {
    item.qty++;
  } else {
    let cName = 'Standard';
    if (product.colorNames && product.colorNames[ci]) {
      cName = product.colorNames[ci];
    }

    cart.push({
      id: product.id,
      brand: product.brand,
      name: product.name,
      price: product.price, 
      image: product.image, 
      colorIndex: ci,
      colorName: cName,
      selectedSize: selectedSize,
      qty: 1
    });
  }
  saveCart(cart);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("belnia_cart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("belnia_cart", JSON.stringify(cart));
}

function updateCartQty(id, ci, delta) {
  let cart = getCart();
  let item = cart.find(x => x.id === id && x.colorIndex === ci);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(x => !(x.id === id && x.colorIndex === ci));
    }
    saveCart(cart);
  }
}

function removeFromCart(id, ci) {
  let cart = getCart();
  cart = cart.filter(x => !(x.id === id && x.colorIndex === ci));
  saveCart(cart);
}

function addToCart(product, colorIndex, size) {
  let cart = getCart();
  let ci = colorIndex !== undefined ? parseInt(colorIndex) : 0;
  let selectedSize = size || 'S'; 
  
  let item = cart.find(x => x.id === product.id && x.colorIndex === ci);
  
  if (item) {
    item.qty++;
  } else {
    let cName = 'Standard';
    if (product.colorNames && product.colorNames[ci]) {
      cName = product.colorNames[ci];
    }

    cart.push({
      id: product.id,
      brand: product.brand,
      name: product.name,
      price: product.price, 
      image: product.image, 
      colorIndex: ci,
      colorName: cName,
      selectedSize: selectedSize,
      qty: 1
    });
  }
  saveCart(cart);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    let price = 0;
    if (item.price) {
      price = typeof item.price === 'object' ? (item.price[currentCurrency] || 0) : parseFloat(item.price);
    }
    return total + (price * item.qty);
  }, 0);
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badges = document.querySelectorAll(".cart-badge, .cart-count-badge");
  badges.forEach(badge => {
    if (badge) {
      badge.textContent = totalQty;
      badge.style.display = totalQty > 0 ? "flex" : "none";
    }
  });
}
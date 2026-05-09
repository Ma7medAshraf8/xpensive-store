const CATEGORIES = {
  "عبايات": {
    label: "عبايات",
    products: [
      {
        id: "ab-1",
        name: "عباية مودرن",
        price: 950,
        image: "images/abayas/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L,XL",
        description: "عباية مودرن بتصميم أنيق"
      },
      {
        id: "ab-2",
        name: "عباية خليجي",
        price: 1600,
        image: "images/abayas/product-2.png",
        fallbackImage: "images/placeholder.png",
        sizes: "Free Size",
        description: "عباية خليجية فاخرة"
      }
    ]
  },
  "فساتين": {
    label: "فساتين",
    products: [
      {
        id: "dr-1",
        name: "فستان كاجوال",
        price: 780,
        image: "images/dresses/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "M,L,XL",
        description: "فستان كاجوال مريح"
      },
      {
        id: "dr-2",
        name: "فستان سواريه",
        price: 2100,
        image: "images/dresses/product-2.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M",
        description: "فستان سواريه فاخر"
      }
    ]
  },
  "اطقم": {
    label: "أطقم",
    products: [
      {
        id: "st-1",
        name: "طقم خروج",
        price: 1350,
        image: "images/sets/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "M,L",
        description: "طقم خروج شيك"
      },
      {
        id: "st-2",
        name: "طقم صيفي",
        price: 890,
        image: "images/sets/product-2.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L",
        description: "طقم صيفي خفيف"
      }
    ]
  },
  "جاكتات": {
    label: "جاكتات",
    products: [
      {
        id: "jk-1",
        name: "بليزر شيك",
        price: 1200,
        image: "images/jackets/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L",
        description: "بليزر شيك فاخر"
      },
      {
        id: "jk-2",
        name: "جاكيت نسائي",
        price: 1450,
        image: "images/jackets/product-2.png",
        fallbackImage: "images/placeholder.png",
        sizes: "M,L,XL",
        description: "جاكيت نسائي عصري"
      }
    ]
  },
  "سكبرت": {
    label: "سكبرت",
    products: [
      {
        id: "sk-1",
        name: "سكبرت كاجوال",
        price: 650,
        image: "images/skirts/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L",
        description: "سكبرت كاجوال أنيق"
      }
    ]
  },
  "قمصان": {
    label: "قمصان",
    products: [
      {
        id: "qm-1",
        name: "قميص كلاسيك",
        price: 550,
        image: "images/shirts/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L,XL",
        description: "قميص كلاسيك فاخر"
      }
    ]
  }
};

const COLLECTIONS = [
  {
    id: "eid-2026",
    name: "كولكشن العيد",
    nameAr: "كولكشن العيد",
    nameEn: "Eid Collection",
    description: "إطلالة عيدية مميزة بلمسة هادئة وفاخرة",
    cover: "images/hero.png",
    fallbackCover: "images/placeholder.png",
    products: [
      {
        id: "eid-1",
        name: "طقم لوميير العيد",
        price: 1540,
        originalPrice: 2200,
        discountPercent: 30,
        image: "images/collections/Eid-2026/product-1.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L,XL",
        description: "طقم عيدي راق بتفاصيل هادئة ولمعة فاخرة"
      },
      {
        id: "eid-2",
        name: "طقم روزا ناعم",
        price: 1260,
        originalPrice: 1800,
        discountPercent: 30,
        image: "images/collections/Eid-2026/product-2.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L",
        description: "ستايل أنثوي خفيف مناسب لخروجات العيد"
      },
      {
        id: "eid-3",
        name: "طقم فيلورا شيك",
        price: 1680,
        originalPrice: 2400,
        discountPercent: 30,
        image: "images/collections/Eid-2026/product-3.png",
        fallbackImage: "images/placeholder.png",
        sizes: "M,L,XL",
        description: "طقم فخم بقصة مريحة ولوك عصري رايق"
      },
      {
        id: "eid-4",
        name: "طقم سوار العيد",
        price: 1400,
        originalPrice: 2000,
        discountPercent: 30,
        image: "images/collections/Eid-2026/product-4.png",
        fallbackImage: "images/placeholder.png",
        sizes: "S,M,L",
        description: "طقم عملي أنيق مناسب للزيارات والاحتفالات"
      },
      {
        id: "eid-5",
        name: "طقم ماربيلا",
        price: 1750,
        originalPrice: 2500,
        discountPercent: 30,
        image: "images/collections/Eid-2026/product-5.png",
        fallbackImage: "images/placeholder.png",
        sizes: "M,L,XL",
        description: "إطلالة عيد مميزة بتوازن بين الفخامة والراحة"
      }
    ]
  }
];

const ALL_PRODUCTS = [
  { id: "all-1", name: "لوك وردي ناعم", price: 950, image: "images/All-product/product-1.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L,XL", description: "قطعة أنيقة بتفاصيل ناعمة للبس اليومي" },
  { id: "all-2", name: "فستان كاجوال روز", price: 780, image: "images/All-product/product-2.png", fallbackImage: "images/placeholder.png", sizes: "M,L,XL", description: "فستان كاجوال مريح وستايله رايق" },
  { id: "all-3", name: "بليزر أوفيس شيك", price: 1200, image: "images/All-product/product-3.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "بليزر أنيق للخروجات الرسمية" },
  { id: "all-4", name: "طقم خروج فاخر", price: 1350, image: "images/All-product/product-4.png", fallbackImage: "images/placeholder.png", sizes: "M,L", description: "طقم خروج عملي ومميز" },
  { id: "all-5", name: "فستان سهرة هادي", price: 2100, image: "images/All-product/product-5.png", fallbackImage: "images/placeholder.png", sizes: "S,M", description: "فستان فاخر بتفاصيل مناسبة للسهرات" },
  { id: "all-6", name: "طقم موكا عصري", price: 1100, image: "images/All-product/product-6.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "طقم عصري بخامة مريحة" },
  { id: "all-7", name: "قميص كلاسيك ناعم", price: 650, image: "images/All-product/product-7.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L,XL", description: "قميص سهل التنسيق لكل يوم" },
  { id: "all-8", name: "سكبرت أنيق", price: 720, image: "images/All-product/product-8.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "سكبرت عملي بلوك أنثوي" },
  { id: "all-9", name: "عباية بيزك فاخرة", price: 1300, image: "images/All-product/product-9.png", fallbackImage: "images/placeholder.png", sizes: "Free Size", description: "عباية مريحة بتفصيل بسيط وشيك" },
  { id: "all-10", name: "فستان كلاسيك", price: 1750, image: "images/All-product/product-10.png", fallbackImage: "images/placeholder.png", sizes: "M,L", description: "فستان كلاسيكي مناسب للمناسبات" },
  { id: "all-11", name: "طقم سادة راقي", price: 980, image: "images/All-product/product-11.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "طقم هادي مناسب للخروجات اليومية" },
  { id: "all-12", name: "لوك بيج أنيق", price: 1250, image: "images/All-product/product-12.png", fallbackImage: "images/placeholder.png", sizes: "M,L,XL", description: "لوك أنيق بألوان سهلة التنسيق" },
  { id: "all-13", name: "سكبرت كاجوال", price: 650, image: "images/All-product/product-13.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "سكبرت كاجوال أنيق ومريح" },
  { id: "all-14", name: "قميص فاخر", price: 550, image: "images/All-product/product-14.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L,XL", description: "قميص كلاسيك بتفاصيل راقية" },
  { id: "all-15", name: "جاكيت نسائي مودرن", price: 1450, image: "images/All-product/product-15.png", fallbackImage: "images/placeholder.png", sizes: "M,L,XL", description: "جاكيت نسائي عصري مناسب للموسم" },
  { id: "all-16", name: "طقم ڤيلورا", price: 1600, image: "images/All-product/product-16.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "طقم شيك بتفاصيل مميزة" },
  { id: "all-17", name: "فستان نهاري", price: 890, image: "images/All-product/product-17.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "فستان نهاري خفيف ومريح" },
  { id: "all-18", name: "لوك ماربيلا", price: 1550, image: "images/All-product/product-18.png", fallbackImage: "images/placeholder.png", sizes: "M,L,XL", description: "لوك راقي للمناسبات والخروجات" },
  { id: "all-19", name: "طقم لونا", price: 1180, image: "images/All-product/product-19.png", fallbackImage: "images/placeholder.png", sizes: "S,M,L", description: "طقم مريح بستايل عصري هادي" }
];

window.CATEGORIES = CATEGORIES;
window.COLLECTIONS = COLLECTIONS;
window.ALL_PRODUCTS = ALL_PRODUCTS;

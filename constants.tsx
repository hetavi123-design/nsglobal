
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: { en: "Turmeric Powder", ar: "مسحوق الكركم" },
    // Fix: Added missing price property
    price: 12.50,
    category: "Grounded",
    image: "https://i.ibb.co/KcD83yr1/turmericpowder.jpg",
    description: { en: "Turmeric with high curcumin content and deep earthy notes.", ar: "كركم من تراث الشمال الشرقي مع محتوى عالٍ من الكركمين ونكهات ترابية عميقة." }
  },
    {
    id: 2,
    name: { en: "Turmeric Finger", ar: "كُركُم" },
    // Fix: Added missing price property
    price: 13.50,
    category: "Whole Spices",
    image: "https://iili.io/fy88OX9.md.jpg",
    description: { en: "Whole dried turmeric roots for the purest extract.", ar: "جذور الكركم المجففة الكاملة للحصول على أنقى مستخلص." }
  },
  {
    id: 3,
    name: { en: "Red Chili", ar: "فلفل أحمر زعفراني" },
    // Fix: Added missing price property
    price: 14.99,
    category: "Grounded",
    image: "https://i.ibb.co/r2G0H553/chilli.jpg",
    description: { en: "Smoky heat with high essential oil content, reflecting the Northeast terroir.", ar: "حرارة مدخنة مع محتوى عالٍ من الزيوت الأساسية، تعكس تربة الشمال الشرقي." }
  },
   {
    id: 4,
    name: { en: "Red Chilli Flakes", ar: "رقائق الفلفل الحار" },
    // Fix: Added missing price property
    price: 7.99,
    category: "Whole Spices",
    image: "https://i.ibb.co/PvjG3Q9G/chilliflakes.jpg",
    description: { en: "Highest grade red chili flakes for a bold kick.", ar: "رقائق الفلفل الحار عالية الجودة لإضافة لمسة قوية." }
  },
    {
    id: 5,
    name: { en: "Cinnamon Powder", ar: "مسحوق القرفة" },
    // Fix: Added missing price property
    price: 18.99,
    category: "Grounded",
    image: "https://iili.io/fpV4EYB.md.jpg",
    description: { en: "Premium pulses, naturally processed and high in protein.", ar: "بقوليات فاخرة معالجة طبيعياً وغنية بالبروتين." }
  },
 
  {
    id: 6,
    name: { en: "Cinnamon", ar: "القرفة" },
    // Fix: Added missing price property
    price: 16.50,
    category: "Whole Spices",
    image: "https://i.ibb.co/d4MCqJxp/cinnamon.jpg",
    description: { en: "Pure cinnamon bark from selected estates with sweet intensity.", ar: "لحاء القرفة النقي من مزارع مختارة مع كثافة حلوة." }
  },
    {
    id: 7,
    name: { en: "Black Pepper Powder", ar:"مسحوق الفلفل الأسود" },
    // Fix: Added missing price property
    price: 23.50,
    category: "Grounded",
    image: "https://iili.io/fpW72S9.md.jpg",
    description: { en: "Bold, aromatic black pepper powder that adds a warm, spicy kick and deep flavor to every dish.", ar: "مسحوق فلفل أسود جريء وعطري يضيف نكهة دافئة وحارة ونكهة عميقة لكل طبق." }
  },
  {
    id: 8,
    name: { en: "Black Pepper", ar: "فلفل أسود" },
    // Fix: Added missing price property
    price: 21.00,
    category: "Luxury",
    image: "https://i.ibb.co/8pwwrLb/blackpepper.jpg",
    description: { en: "The highest grade of black pepper, bold and aromatic.", ar: "أعلى درجات الفلفل الأسود، قوي وعطري." }
  },
  {
    id: 9,
    name: { en: "Nutmeg Powder", ar: "مسحوق جوزة الطيب" },
    // Fix: Added missing price property
    price: 33.00,
    category: "Grounded",
    image: "https://i.ibb.co/5gYwxcfK/nutmegpowder.jpg",
    description: { en: "Aromatic nutmeg powder, essential for spice blends.", ar: "مسحوق جوزة الطيب العطري، ضروري لمزيج التوابل." }
  },
  {
    id: 10,
    name: { en: "Nutmeg", ar: "جوزة الطيب" },
    // Fix: Added missing price property
    price: 31.00,
    category: "Whole Spices",
    image: "https://i.ibb.co/WWfPH72p/nutmeg.jpg",
    description: { en: "Highest grade whole nutmeg for fresh grating.", ar: "جوزة الطيب كاملة من أعلى الدرجات للبشر الطازج." }
  },
  {
    id: 11,
    name: { en: "Cumin Powder", ar: "مسحوق الكمون" },
    // Fix: Added missing price property
    price: 10.50,
    category: "Grounded",
    image: "https://i.ibb.co/7dD3fkXB/cuminpowder.jpg",
    description: { en: "Rich cumin powder with strong aroma and traditional warmth.", ar: "مسحوق كمون غني برائحة قوية ودفء تقليدي." }
  },
  {
    id: 12,
    name: { en: "Cumin Seeds", ar: "بذور كمون نباتية" },
    // Fix: Added missing price property
    price: 9.50,
    category: "Whole Spices",
    image: "https://i.ibb.co/F4LH4fBt/cumin.jpg",
    description: { en: "Naturally dried seeds with potent botanical profiles.", ar: "بذور مجففة طبيعياً مع لمحات نباتية قوية." }
  },
  {
    id: 13,
    name: { en: "Clove Powder", ar: "مسحوق القرنفل" },
    // Fix: Added missing price property
    price: 25.50,
    category: "Grounded",
    image: "https://i.ibb.co/hFjM8fWy/clovepowder.jpg",
    description: { en: "Freshly ground cloves for culinary excellence and ease.", ar: "قرنفل مطحون طازج للتميز والسهولة في الطهي." }
  },
  {
    id: 14,
    name: { en: "Clove", ar: "القرنفل" },
    // Fix: Added missing price property
    price: 23.00,
    category: "Whole Spices",
    image: "https://i.ibb.co/JDM0pGP/clove.jpg",
    description: { en: "Aromatic dried cloves with intense flavor and medicinal properties.", ar: "قرنفل مجفف عطري بنكهة مكثفة وخصائص طبية." }
  },
   {
    id: 15,
    name: { en: "Coriander Powder", ar: "مسحوق الكزبرة" },
    // Fix: Added missing price property
    price: 8.50,
    category: "Grounded",
    image: "https://i.ibb.co/1fQJxqHQ/corrianderpowder.jpg",
    description: { en: "Finely ground coriander seeds for a citrusy depth.", ar: "بذور الكزبرة المطحونة ناعماً لعمق ليموني." }
  },
   {
    id: 16,
    name: { en: "Cardamom", ar: "الهيل" },
    // Fix: Added missing price property
    price: 35.00,
    category: "Whole Spices",
    image: "https://i.ibb.co/rK755fwM/cardemom.jpg",
    description: { en: "Premium bold pods, hand-sorted for moisture-locked freshness.", ar: "قرون فاخرة ضخمة، تم فرزها يدوياً لضمان نضارة محكمة الرطوبة." }
  },
 
 
];

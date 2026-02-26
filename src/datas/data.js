export const foods = [
  {
    id: "1",
    image: "/image1.png",
    name: "Jollof Delights"
  },
  {
    id: "2",
    image: "/image2.png",
    name: "Swallow & Soups"
  },
  {
    id: "3",
    image: "/image3.png",
    name: "Grills & BBQ"
  },
  {
    id: "4",
    image: "/image4.png",
    name: "Sweet Treats"
  },
  {
    id: "5",
    image: "/image2.png",
    name: "Jollof Delights"
  },
  {
    id: "6",
    image: "/image3.png",
    name: "Jollof Delights"
  }
]

export const chefSpecials = [
  {
    id: 1,
    image: "/chef1.png",
    name: "Spicy Tilapia Pepper Soup",
    description: "A comforting and spicy Nigerian soup with tender tilapia fish and bold local spices.",
    price: 3500
  },
  {
    id: 2,
    image: "/image1.png",
    name: "Jollof Rice & Fried Chicken",
    description: "Our signature smoky Jollof rice served with crispy, golden fried chicken.",
    price: 3500
  },
  {
    id: 3,
    image: "/image1.png",
    name: "Jollof Rice & Fried Chicken",
    description: "Our signature smoky Jollof rice served with crispy, golden fried chicken.",
    price: 3800
  },
  {
    id: 4,
    image: "/image1.png",
    name: "Jollof Rice & Smoked Chicken",
    description: "Our signature Jollof rice, cooked to perfection, served with succulent Smoked chicken.",
    price: 4000
  },
  {
    id: 5,
    image: "/chef3.png",
    name: "Jollof Rice & Fried Chicken",
    description: "Our signature smoky Jollof rice served with crispy, golden fried chicken.",
    price: 4500
  },
  {
    id: 6,
    image: "/chef4.png",
    name: "Egusi Soup & Pounded Yam",
    description: "Thick and flavorful egusi soup cooked with assorted meat, served with soft pounded yam.",
    price: 5000
  }
];

export const populars = [
  {
    id: 1,
    image: "/image1.png",
    name: "Jollof Rice & Fried Chicken",
    description: "Our signature Jollof rice, served with crispy fried chicken and plantain.",
    price: 3500,
    proteins: ["Fried Chicken", "Grilled Chicken", "Turkey"],
    sides: ["Plantain", "Coleslaw", "Moi Moi"]
  },
  {
    id: 2,
    image: "/popular1.png",
    name: "Eba & Egusi Soup (Goat Meat)",
    description: "Hearty Egusi soup with tender goat meat, served with soft Eba.",
    price: 3500,
    proteins: ["Goat Meat", "Beef", "Assorted Meat"],
    sides: ["Extra Egusi", "Stock Fish"]
  },
  {
    id: 3,
    image: "/popular2.png",
    name: "Pounded Yam & Edikaikong",
    description: "Traditional pounded yam with rich, leafy Edikaikong soup.",
    price: 3800,
    proteins: ["Assorted Meat", "Boiled Egg", "Fried Plantain"],
    sides: ["Extra Sauce"]
  },
  {
    id: 4,
    image: "/popular3.png",
    name: "Peppered Snail",
    description: "Spicy and savory peppered snail, perfect as a starter.",
    price: 2500,
    proteins: ["Snail"],
    sides: ["Extra Pepper Sauce"]
  },
  {
    id: 5,
    image: "/popular4.png",
    name: "Grilled Tilapia Fish",
    description: "Whole grilled tilapia seasoned with our special spices.",
    price: 4500,
    proteins: ["Tilapia"],
    sides: ["Plantain", "Yam Fries"]
  },
  {
    id: 6,
    image: "/image1.png",
    name: "Jollof Rice & Fried Chicken",
    description: "Our signature Jollof rice, served with crispy fried chicken and plantain.",
    price: 4000,
    proteins: ["Turkey", "Chicken"],
    sides: ["Plantain", "Coleslaw"]
  }
];

export const entrees = [
  {
    id: 1,
    image: "/entrees.png",
    name: "Jollof Rice & Smoked Fish",
    description: "Flavorful party-style Jollof rice served with perfectly smoked fish.",
    price: 3500
  },
  {
    id: 2,
    image: "/image1.png",
    name: "Party Jollof Rice (Veg)",
    description: "Vegetarian party jollof, full of rich flavors.",
    price: 2800
  },
  {
    id: 3,
    image: "/image1.png",
    name: "Party Jollof Rice (Veg)",
    description: "Vegetarian party jollof, full of rich flavors.",
    price: 3800
  }
];

export const swallows = [
  {
    id: 1,
    image: "/swallow1.png",
    name: "Amala with Gbegiri & Ewedu",
    description: "Classic Amala served with rich Gbegiri (beans soup) and fresh Ewedu (jute leaf) soup.",
    price: 3100
  },
  {
    id: 2,
    image: "/swallow2.png",
    name: "Fufu & Okra Soup (Fish)",
    description: "Light Fufu served with fresh okra soup and tilapia fish.",
    price: 3300
  },
  {
    id: 3,
    image: "/swallow2.png",
    name: "Fufu & Okra Soup (Fish)",
    description: "Light Fufu served with fresh okra soup and tilapia fish.",
    price: 3500
  }
];

export const proteinOptions = [
  { 
    name: "Fried Chicken", 
    extraPrice: 0, label: "(Default)" 
  },
  { 
    name: "Grilled Fish", 
    extraPrice: 500 
  },
  { 
    name: "Beef", 
    extraPrice: 700 },
];

export const sideOptions = [
  { 
    id: "plantain", 
    name: "Fried Plantain", 
    extraPrice: 700 
  },
  { 
    id: "coleslaw", 
    name: "Coleslaw", 
    extraPrice: 500 
  },
  { 
    id: "sauce", 
    name: "Extra Pepper Sauce", 
    extraPrice: 300 
  },
];

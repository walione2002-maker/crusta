export interface SubBunOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  crustColor: string;
  crustHighlight: string;
  hasSesame: boolean;
  hasHerbs: boolean;
  calories: number;
  crunch: number;
}

export interface SubFillingOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  color: string;
  accentColor: string;
  calories: number;
  heat: number;
  crunch: number;
}

export interface SubVeggieOption {
  id: string;
  name: string;
  price: number;
  layerColor: string;
  badgeColor: string;
  crunchBoost: number;
  heatBoost: number;
  calories: number;
}

export interface SubSauceOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  drizzleColor: string;
  heatBoost: number;
  creaminessBoost: number;
  calories: number;
}

export interface SubToppingOption {
  id: string;
  name: string;
  portion: string;
  price: number;
  visualType: "cheese" | "protein" | "crunch";
  calories: number;
  creaminessBoost: number;
  crunchBoost: number;
}

export interface SubMealOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  calories: number;
}

export const SUB_BASE_PRICE = 425;
export const SUB_ORIGINAL_PRICE = 470;

export const SUB_BUNS: SubBunOption[] = [
  {
    id: "italian-herbs",
    name: "Toasted Italian Herbs",
    subtitle: "Crisp golden crust dusted with oregano & sea salt",
    price: 0,
    crustColor: "#C87A2B",
    crustHighlight: "#F4C27A",
    hasSesame: false,
    hasHerbs: true,
    calories: 230,
    crunch: 24,
  },
  {
    id: "sesame-crust",
    name: "Classic Sesame Crust",
    subtitle: "Toasted white sesame crown with airy crumb",
    price: 0,
    crustColor: "#D48836",
    crustHighlight: "#F9D89B",
    hasSesame: true,
    hasHerbs: false,
    calories: 225,
    crunch: 20,
  },
  {
    id: "garlic-brioche",
    name: "Garlic Butter Brioche Sub",
    subtitle: "Rich butter-glazed loaf seared face-down on the flat-top",
    price: 0,
    crustColor: "#DDA148",
    crustHighlight: "#FCE3A6",
    hasSesame: false,
    hasHerbs: true,
    calories: 265,
    crunch: 16,
  },
  {
    id: "whole-wheat",
    name: "Whole Wheat Artisan",
    subtitle: "Hearty toasted multigrain sub baguette",
    price: 0,
    crustColor: "#9A5B2A",
    crustHighlight: "#C98D57",
    hasSesame: true,
    hasHerbs: false,
    calories: 210,
    crunch: 22,
  },
];

export const SUB_FILLINGS: SubFillingOption[] = [
  {
    id: "crispy-zinger",
    name: "Crispy Zinger Strips",
    subtitle: "Buttermilk-brined crunchy golden chicken tenders",
    price: 0,
    color: "#D97920",
    accentColor: "#F6BE65",
    calories: 320,
    heat: 24,
    crunch: 34,
  },
  {
    id: "char-fajita",
    name: "Char-Grilled Fajita Chicken",
    subtitle: "Smoky flat-top seared chicken strips in fajita spice",
    price: 0,
    color: "#B45324",
    accentColor: "#E0874B",
    calories: 245,
    heat: 28,
    crunch: 14,
  },
  {
    id: "peri-peri-smoked",
    name: "Peri-Peri Smoked Chicken",
    subtitle: "Fiery citrus-chilli marinated grilled chicken",
    price: 0,
    color: "#C24124",
    accentColor: "#F97316",
    calories: 250,
    heat: 42,
    crunch: 15,
  },
  {
    id: "creamy-herb",
    name: "Creamy Herb Chicken",
    subtitle: "Tender garlic-herb roasted chicken pulled warm",
    price: 0,
    color: "#C78E4B",
    accentColor: "#F3D399",
    calories: 270,
    heat: 10,
    crunch: 12,
  },
];

export const SUB_VEGGIES: SubVeggieOption[] = [
  { id: "iceberg", name: "Iceberg", price: 60, layerColor: "#84CC16", badgeColor: "bg-lime-500/20 text-lime-300", crunchBoost: 12, heatBoost: 0, calories: 10 },
  { id: "lettuce", name: "Lettuce", price: 60, layerColor: "#4ADE80", badgeColor: "bg-emerald-500/20 text-emerald-300", crunchBoost: 8, heatBoost: 0, calories: 10 },
  { id: "capsicum", name: "Capsicum", price: 60, layerColor: "#22C55E", badgeColor: "bg-green-500/20 text-green-300", crunchBoost: 10, heatBoost: 2, calories: 12 },
  { id: "onion", name: "Onion", price: 60, layerColor: "#C084FC", badgeColor: "bg-purple-500/20 text-purple-300", crunchBoost: 9, heatBoost: 6, calories: 15 },
  { id: "jalapenos-veg", name: "Jalapeños", price: 60, layerColor: "#A3E635", badgeColor: "bg-lime-500/20 text-lime-200", crunchBoost: 6, heatBoost: 24, calories: 8 },
  { id: "olives", name: "Olives", price: 60, layerColor: "#3F3F46", badgeColor: "bg-zinc-500/30 text-zinc-200", crunchBoost: 3, heatBoost: 0, calories: 25 },
  { id: "gherkins-veg", name: "Gherkins", price: 60, layerColor: "#65A30D", badgeColor: "bg-lime-600/20 text-lime-300", crunchBoost: 10, heatBoost: 3, calories: 10 },
  { id: "cabbage", name: "Cabbage", price: 60, layerColor: "#A855F7", badgeColor: "bg-fuchsia-500/20 text-fuchsia-300", crunchBoost: 11, heatBoost: 0, calories: 12 },
  { id: "carrot", name: "Carrot", price: 60, layerColor: "#FB923C", badgeColor: "bg-orange-500/20 text-orange-300", crunchBoost: 9, heatBoost: 0, calories: 15 },
  { id: "red-beans", name: "Red Beans", price: 60, layerColor: "#B91C1C", badgeColor: "bg-red-500/20 text-red-300", crunchBoost: 4, heatBoost: 2, calories: 45 },
];

export const SUB_SAUCES: SubSauceOption[] = [
  {
    id: "crusta-drizzle",
    name: "Crusta House Drizzle",
    subtitle: "Included signature tangy-creamy finish",
    price: 0,
    drizzleColor: "#FF7A2F",
    heatBoost: 10,
    creaminessBoost: 24,
    calories: 70,
  },
  {
    id: "chipotle-sauce",
    name: "Smoky Chipotle",
    subtitle: "Charred chilli warmth with smoky depth",
    price: 80,
    drizzleColor: "#EA580C",
    heatBoost: 22,
    creaminessBoost: 18,
    calories: 90,
  },
  {
    id: "garlic-mayo",
    name: "Creamy Garlic Mayo",
    subtitle: "Velvety roasted-garlic house emulsion",
    price: 80,
    drizzleColor: "#FEF3C7",
    heatBoost: 2,
    creaminessBoost: 32,
    calories: 110,
  },
  {
    id: "buffalo-sauce",
    name: "Fiery Buffalo",
    subtitle: "Tangy cayenne butter glaze",
    price: 80,
    drizzleColor: "#DC2626",
    heatBoost: 32,
    creaminessBoost: 8,
    calories: 65,
  },
  {
    id: "honey-mustard",
    name: "Honey Mustard",
    subtitle: "Sweet golden glaze with Dijon punch",
    price: 80,
    drizzleColor: "#FBBF24",
    heatBoost: 6,
    creaminessBoost: 20,
    calories: 85,
  },
  {
    id: "ranch-sauce",
    name: "Ranch Sauce",
    subtitle: "Cool herb buttermilk dressing",
    price: 80,
    drizzleColor: "#F5F5F4",
    heatBoost: 0,
    creaminessBoost: 30,
    calories: 95,
  },
  {
    id: "dynamite-sauce",
    name: "Dynamite Sauce",
    subtitle: "Bold sweet-heat sriracha mayo",
    price: 80,
    drizzleColor: "#F97316",
    heatBoost: 26,
    creaminessBoost: 22,
    calories: 100,
  },
];

export const SUB_TOPPINGS: SubToppingOption[] = [
  { id: "extra-cheese-slice", name: "Double Cheddar", portion: "1 slice", price: 70, visualType: "cheese", calories: 95, creaminessBoost: 22, crunchBoost: 0 },
  { id: "melted-mozzarella", name: "Melted Mozzarella", portion: "1 portion", price: 90, visualType: "cheese", calories: 110, creaminessBoost: 25, crunchBoost: 0 },
  { id: "extra-chicken-fillet", name: "Extra Chicken Filling", portion: "1 portion", price: 180, visualType: "protein", calories: 210, creaminessBoost: 0, crunchBoost: 15 },
  { id: "extra-beef-patty", name: "Extra Beef Patty", portion: "1 patty", price: 240, visualType: "protein", calories: 260, creaminessBoost: 0, crunchBoost: 14 },
  { id: "onion-rings", name: "Onion Rings", portion: "2 pieces", price: 90, visualType: "crunch", calories: 140, creaminessBoost: 0, crunchBoost: 22 },
  { id: "caramelized-onions", name: "Caramelized Onions", portion: "1 portion", price: 80, visualType: "crunch", calories: 65, creaminessBoost: 10, crunchBoost: 0 },
];

export const SUB_MEALS: SubMealOption[] = [
  { id: "none", name: "Sub Only", subtitle: "Just your custom sub", price: 0, calories: 0 },
  { id: "classic-fries", name: "Classic Fries", subtitle: "Crispy golden skin-on fries", price: 150, calories: 310 },
  { id: "masala-fries", name: "Masala Fries", subtitle: "Tossed hot in Karachi masala", price: 180, calories: 320 },
  { id: "meal-combo", name: "Masala Fries & Chilled Drink", subtitle: "Complete Crusta combo", price: 260, calories: 460 },
];

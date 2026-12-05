export type CategoryId =
  | "beef-smash"
  | "chicken-burgers"
  | "wraps"
  | "build-your-own-sub"
  | "pasta-bowls"
  | "sides-fries";

export type CustomizationGroupType = "stepper" | "multi" | "radio" | "info";

export interface CustomizationOption {
  id: string;
  name: string;
  portion?: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  type: CustomizationGroupType;
  required?: boolean;
  defaultOptionId?: string;
  options: CustomizationOption[];
}

export interface MenuCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  subtitle: string;
  cravingTag: string;
  image: string;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  detailedDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  isSignature?: boolean;
  isSubBuilder?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  tags: string[];
  customizationGroups: CustomizationGroup[];
}

const MAKE_IT_BIGGER_BEEF: CustomizationGroup = {
  id: "make-it-bigger",
  stepNumber: 1,
  title: "Make It Bigger",
  subtitle: "Use + / − to add portions.",
  type: "stepper",
  options: [
    { id: "extra-beef-patty", name: "Extra Beef Patty", portion: "1 patty", price: 240 },
    { id: "extra-cheese-slice", name: "Extra Cheese Slice", portion: "1 slice", price: 70 },
  ],
};

const MAKE_IT_BIGGER_CHICKEN: CustomizationGroup = {
  id: "make-it-bigger",
  stepNumber: 1,
  title: "Make It Bigger",
  subtitle: "Use + / − to add portions.",
  type: "stepper",
  options: [
    { id: "extra-beef-patty", name: "Extra Beef Patty", portion: "1 patty", price: 240 },
    { id: "extra-chicken-fillet", name: "Extra Crispy Chicken", portion: "1 portion", price: 210 },
    { id: "extra-cheese-slice", name: "Extra Cheese Slice", portion: "1 slice", price: 70 },
  ],
};

const LOAD_IT_UP: CustomizationGroup = {
  id: "load-it-up",
  stepNumber: 2,
  title: "Load It Up",
  subtitle: "Use + / − to add portions.",
  type: "stepper",
  options: [
    { id: "onion-rings", name: "Onion Rings", portion: "2 pieces", price: 90 },
    { id: "jalapenos", name: "Jalapeños", portion: "1 portion", price: 90 },
    { id: "gherkins", name: "Gherkins", portion: "1 portion", price: 90 },
    { id: "caramelized-onions", name: "Caramelized Onions", portion: "1 portion", price: 80 },
  ],
};

const SAUCE_IT_UP: CustomizationGroup = {
  id: "sauce-it-up",
  stepNumber: 3,
  title: "Sauce It Up",
  subtitle: "Use + / − to add portions.",
  type: "stepper",
  options: [
    { id: "crusta-signature-sauce", name: "Crusta Signature Sauce", portion: "1 portion", price: 80 },
    { id: "buffalo-sauce", name: "Buffalo Sauce", portion: "1 portion", price: 80 },
    { id: "chipotle-sauce", name: "Chipotle Sauce", portion: "1 portion", price: 80 },
    { id: "garlic-mayo", name: "Garlic Mayo", portion: "1 portion", price: 80 },
    { id: "ranch-sauce", name: "Ranch Sauce", portion: "1 portion", price: 80 },
    { id: "honey-mustard", name: "Honey Mustard", portion: "1 portion", price: 80 },
    { id: "dynamite-sauce", name: "Dynamite Sauce", portion: "1 portion", price: 80 },
  ],
};

const MAKE_IT_A_MEAL: CustomizationGroup = {
  id: "make-it-a-meal",
  stepNumber: 4,
  title: "Make It a Meal",
  subtitle: "Choose one.",
  type: "radio",
  defaultOptionId: "none",
  options: [
    { id: "none", name: "None", price: 0 },
    { id: "classic-fries", name: "Classic Fries", price: 150 },
    { id: "masala-fries", name: "Masala Fries", price: 180 },
    { id: "meal-combo", name: "Masala Fries & Chilled Drink", price: 260 },
  ],
};

const SUB_BASE_INFO: CustomizationGroup = {
  id: "sub-base",
  stepNumber: 1,
  title: "Your Base",
  subtitle: "Sub bun + chicken filling — included in the price.",
  type: "info",
  options: [
    { id: "base-sub", name: "Toasted Artisan Sub Bun + Seasoned Chicken Filling", price: 0 },
  ],
};

const SUB_VEGGIES: CustomizationGroup = {
  id: "choose-veggies",
  stepNumber: 2,
  title: "Choose Your Veggies",
  subtitle: "Pick as many as you like. Priced veggies add to the total.",
  type: "multi",
  options: [
    { id: "capsicum", name: "Capsicum", price: 60 },
    { id: "onion", name: "Onion", price: 60 },
    { id: "olives", name: "Olives", price: 60 },
    { id: "cabbage", name: "Cabbage", price: 60 },
    { id: "carrot", name: "Carrot", price: 60 },
    { id: "jalapenos-veg", name: "Jalapeños", price: 60 },
    { id: "red-beans", name: "Red Beans", price: 60 },
    { id: "gherkins-veg", name: "Gherkins", price: 60 },
    { id: "iceberg", name: "Iceberg", price: 60 },
    { id: "lettuce", name: "Lettuce", price: 60 },
  ],
};

const renumberGroup = (group: CustomizationGroup, stepNumber: number): CustomizationGroup => ({
  ...group,
  stepNumber,
});

const BEEF_GROUPS: CustomizationGroup[] = [
  MAKE_IT_BIGGER_BEEF,
  LOAD_IT_UP,
  SAUCE_IT_UP,
  MAKE_IT_A_MEAL,
];

const CHICKEN_AND_WRAP_GROUPS: CustomizationGroup[] = [
  MAKE_IT_BIGGER_CHICKEN,
  LOAD_IT_UP,
  SAUCE_IT_UP,
  MAKE_IT_A_MEAL,
];

const SUB_GROUPS: CustomizationGroup[] = [
  SUB_BASE_INFO,
  SUB_VEGGIES,
  renumberGroup(MAKE_IT_BIGGER_CHICKEN, 3),
  renumberGroup(LOAD_IT_UP, 4),
  renumberGroup(SAUCE_IT_UP, 5),
  renumberGroup(MAKE_IT_A_MEAL, 6),
];

const SIDES_GROUPS: CustomizationGroup[] = [
  renumberGroup(MAKE_IT_A_MEAL, 1),
  renumberGroup(SAUCE_IT_UP, 2),
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "beef-smash",
    name: "Beef Smash Burgers",
    shortName: "Beef Smash",
    subtitle: "Smashed beef patties, crispy edges, big flavour.",
    cravingTag: "Lacy Maillard Crust",
    image: "/images/menu/classic-smash.jpg",
  },
  {
    id: "chicken-burgers",
    name: "Chicken Burgers",
    shortName: "Chicken",
    subtitle: "Crispy, grilled and Korean-style chicken burgers.",
    cravingTag: "Golden Crunch",
    image: "/images/menu/crusta-zing.jpg",
  },
  {
    id: "wraps",
    name: "Wraps",
    shortName: "Wraps",
    subtitle: "Crunchy chicken wraps, rolled warm.",
    cravingTag: "Rolled Hot",
    image: "/images/menu/zingerato-wrap.jpg",
  },
  {
    id: "build-your-own-sub",
    name: "Build Your Own Sub",
    shortName: "Custom Sub",
    subtitle: "Your sub, your rules — build it your way.",
    cravingTag: "5-Step Studio",
    image: "/images/menu/build-your-own-sub.jpg",
  },
  {
    id: "pasta-bowls",
    name: "Pasta Bowls",
    shortName: "Pasta Bowls",
    subtitle: "Bold pasta bowls, made to crave.",
    cravingTag: "Velvety & Spiced",
    image: "/images/menu/moroccan-pasta.jpg",
  },
  {
    id: "sides-fries",
    name: "Sides & Fries",
    shortName: "Sides & Fries",
    subtitle: "Fries and tenders to complete your meal.",
    cravingTag: "Crispy Add-Ons",
    image: "/images/menu/loaded-fries.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Category 1: Beef Smash Burgers (4)
  {
    id: "classic-smash",
    categoryId: "beef-smash",
    name: "Classic Smash",
    description: "A classic beef smash for your everyday cravings.",
    detailedDescription:
      "A timeless combination of juicy smashed beef with crispy caramelized edges, melted cheese, crunchy onions, and sweet, tangy honey mustard sauce.",
    price: 460,
    originalPrice: 510,
    image: "/images/menu/classic-smash.jpg",
    isSignature: true,
    spiceLevel: 1,
    tags: ["Signature", "Smashed Beef", "Honey Mustard"],
    customizationGroups: BEEF_GROUPS,
  },
  {
    id: "chipotle-smash",
    categoryId: "beef-smash",
    name: "Chipotle Smash",
    description: "A beef smash with a chipotle twist.",
    detailedDescription:
      "Juicy smashed beef topped with melted cheese, spicy jalapeños, smoky chipotle sauce, and creamy garlic mayo served in a soft toasted potato bun.",
    price: 470,
    originalPrice: 520,
    image: "/images/menu/chipotle-smash.jpg",
    spiceLevel: 2,
    tags: ["Smoky", "Jalapeños", "Chipotle"],
    customizationGroups: BEEF_GROUPS,
  },
  {
    id: "buffalo-smash",
    categoryId: "beef-smash",
    name: "Buffalo Smash",
    description: "A beef smash with a bold buffalo kick.",
    detailedDescription:
      "Juicy smashed beef, melted cheese, crunchy onions, and crisp iceberg brought together with a bold, fiery buffalo glaze.",
    price: 480,
    originalPrice: 530,
    image: "/images/menu/buffalo-smash.jpg",
    spiceLevel: 3,
    tags: ["Fiery", "Buffalo Glaze"],
    customizationGroups: BEEF_GROUPS,
  },
  {
    id: "american-double-smash",
    categoryId: "beef-smash",
    name: "American Double Smash",
    description: "Two beef patties. Double the satisfaction.",
    detailedDescription:
      "Two lacy-edged smashed beef patties, double melted cheddar cheese, caramelized onions, and tangy pickles generously smothered in smoky barbecue sauce.",
    price: 720,
    originalPrice: 800,
    image: "/images/menu/american-double-smash.jpg",
    isSignature: true,
    spiceLevel: 1,
    tags: ["Signature", "Double Patty", "Best Seller"],
    customizationGroups: BEEF_GROUPS,
  },

  // Category 2: Chicken Burgers (4)
  {
    id: "crusta-zing",
    categoryId: "chicken-burgers",
    name: "Crusta Zing",
    description: "A crispy chicken burger for your crunch cravings.",
    detailedDescription:
      "Golden fried chicken layered with crunchy iceberg, creamy garlic mayo, and our signature Crusta sauce for the ultimate crispy bite.",
    price: 410,
    originalPrice: 450,
    image: "/images/menu/crusta-zing.jpg",
    isSignature: true,
    spiceLevel: 2,
    tags: ["Signature", "Crispy Zinger"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "double-dagger",
    categoryId: "chicken-burgers",
    name: "Double Dagger",
    description: "A bigger bite for serious chicken cravings.",
    detailedDescription:
      "Double the crispy fried chicken, layered with crunchy iceberg, creamy garlic mayo, melted cheese, and our fiery dynamite sauce.",
    price: 570,
    originalPrice: 630,
    image: "/images/menu/double-dagger.jpg",
    spiceLevel: 3,
    tags: ["Double Fillet", "Dynamite"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "grilled-chicken-burger",
    categoryId: "chicken-burgers",
    name: "Grilled Chicken Burger",
    description: "A grilled chicken burger with big flavour.",
    detailedDescription:
      "Char-grilled marinated chicken fillet with smoky grill marks, melted cheese, fresh iceberg, and signature herb mayo on a toasted bun.",
    price: 390,
    originalPrice: 430,
    image: "/images/menu/grilled-chicken-burger.jpg",
    spiceLevel: 1,
    tags: ["Char-Grilled", "High Protein"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "korean-chicken-burger",
    categoryId: "chicken-burgers",
    name: "Korean Chicken Burger",
    description: "A Korean-inspired chicken burger.",
    detailedDescription:
      "Crispy buttermilk chicken tossed in glossy sweet-spicy Korean gochujang glaze, topped with crisp greens and toasted sesame warmth.",
    price: 560,
    originalPrice: 620,
    image: "/images/menu/korean-chicken-burger.jpg",
    spiceLevel: 2,
    tags: ["Sweet & Spicy", "Gochujang"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },

  // Category 3: Wraps (3)
  {
    id: "zingerato-wrap",
    categoryId: "wraps",
    name: "Zingerato Wrap",
    description: "A crunchy chicken wrap made for your cravings.",
    detailedDescription:
      "Two golden, flaky parathas packed with crispy flavourful chicken, crunchy vegetables, and creamy herb mayo, rolled warm and sliced cleanly.",
    price: 415,
    originalPrice: 460,
    image: "/images/menu/zingerato-wrap.jpg",
    spiceLevel: 2,
    tags: ["Flaky Paratha", "Crispy"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "mexican-wrap",
    categoryId: "wraps",
    name: "Mexican Wrap",
    description: "A Mexican-inspired wrap with bold flavour.",
    detailedDescription:
      "Grilled spiced chicken wrapped with melted cheddar, sweet corn, jalapeños, crisp veggies, and smoky Mexican salsa.",
    price: 300,
    originalPrice: 365,
    image: "/images/menu/mexican-wrap.jpg",
    spiceLevel: 2,
    tags: ["Value Pick", "Spiced"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "tortilla-wrap",
    categoryId: "wraps",
    name: "Tortilla Wrap",
    description: "A satisfying tortilla wrap.",
    detailedDescription:
      "Warm char-toasted tortilla wrap filled with tender seared chicken, fresh iceberg lettuce, ripe tomatoes, and signature garlic-chipotle drizzle.",
    price: 390,
    originalPrice: 430,
    image: "/images/menu/tortilla-wrap.jpg",
    spiceLevel: 1,
    tags: ["Toasted", "Savory"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },

  // Category 4: Build Your Own Sub (1)
  {
    id: "build-your-own-sub",
    categoryId: "build-your-own-sub",
    name: "Build Your Own Sub",
    description: "Your chicken sub, your sauces, your toppings.",
    detailedDescription:
      "Sub bun, chicken filling, your veggies, your sauces, your toppings — build it exactly how you crave it. Base price Rs. 425 (was Rs. 470) on offer.",
    price: 425,
    originalPrice: 470,
    image: "/images/menu/build-your-own-sub.jpg",
    isSubBuilder: true,
    spiceLevel: 1,
    tags: ["Interactive Studio", "Customisable"],
    customizationGroups: SUB_GROUPS,
  },

  // Category 5: Pasta Bowls (3)
  {
    id: "moroccan-pasta",
    categoryId: "pasta-bowls",
    name: "Moroccan Pasta",
    description: "A Moroccan-inspired pasta bowl.",
    detailedDescription:
      "Perfectly cooked penne tossed in a rich, vibrant spiced Moroccan sauce crowned with char-grilled chicken strips and fresh herbs.",
    price: 675,
    originalPrice: 740,
    image: "/images/menu/moroccan-pasta.jpg",
    spiceLevel: 2,
    tags: ["Bold Spice", "Charred Chicken"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "creamy-alfredo",
    categoryId: "pasta-bowls",
    name: "Creamy Alfredo",
    description: "A creamy Alfredo pasta bowl.",
    detailedDescription:
      "Velvety garlic-parmesan cream sauce enveloping al-dente penne with herb-seared chicken, cracked black pepper, and parmesan shavings.",
    price: 585,
    originalPrice: 650,
    image: "/images/menu/creamy-alfredo.jpg",
    spiceLevel: 0,
    tags: ["Velvety", "Parmesan"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },
  {
    id: "asian-wok-chilli-pasta",
    categoryId: "pasta-bowls",
    name: "Asian Wok Chilli Pasta",
    description: "An Asian-inspired pasta with a chilli kick.",
    detailedDescription:
      "High-heat wok-tossed pasta glazed in savoury chilli-garlic reduction with seared chicken, crisp peppers, and fiery wok aromatics.",
    price: 630,
    originalPrice: 700,
    image: "/images/menu/asian-wok-chilli-pasta.jpg",
    spiceLevel: 3,
    tags: ["Wok Fired", "Chilli Kick"],
    customizationGroups: CHICKEN_AND_WRAP_GROUPS,
  },

  // Category 6: Sides & Fries (3)
  {
    id: "chicken-tenders",
    categoryId: "sides-fries",
    name: "Chicken Tenders",
    description: "Chicken tenders for your crunch cravings.",
    detailedDescription:
      "Golden buttermilk-brined crispy chicken tenders paired with our signature dipping sauce for pure crunch in every bite.",
    price: 387,
    originalPrice: 430,
    image: "/images/menu/chicken-tenders.jpg",
    spiceLevel: 1,
    tags: ["Crispy Tenders", "With Dip"],
    customizationGroups: SIDES_GROUPS,
  },
  {
    id: "loaded-fries",
    categoryId: "sides-fries",
    name: "Loaded Fries",
    description: "Loaded fries for a bigger, bolder bite.",
    detailedDescription:
      "Golden crispy fries piled high with crunchy chicken bites, sliced olives, jalapeños, melted cheese, and generous drizzles of flavourful sauces.",
    price: 425,
    originalPrice: 470,
    image: "/images/menu/loaded-fries.jpg",
    isSignature: true,
    spiceLevel: 2,
    tags: ["Signature", "Loaded Bowl"],
    customizationGroups: SIDES_GROUPS,
  },
  {
    id: "masala-fries",
    categoryId: "sides-fries",
    name: "Masala Fries",
    description: "Fries with a masala twist.",
    detailedDescription:
      "Perfectly crispy golden fries tossed hot in a punchy Karachi masala seasoning blend for an unmistakable desi kick.",
    price: 180,
    image: "/images/menu/masala-fries.jpg",
    spiceLevel: 2,
    tags: ["Karachi Masala", "Side Favorite"],
    customizationGroups: SIDES_GROUPS,
  },
];

export const SIGNATURE_IDS = [
  "classic-smash",
  "american-double-smash",
  "crusta-zing",
  "loaded-fries",
] as const;

export const SIGNATURE_ITEMS = SIGNATURE_IDS.map((id) =>
  MENU_ITEMS.find((item) => item.id === id)
).filter((item): item is MenuItem => Boolean(item));

export function getItemsByCategory(categoryId: CategoryId): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.categoryId === categoryId);
}

export function getCategoryItemCount(categoryId: CategoryId): number {
  return MENU_ITEMS.filter((item) => item.categoryId === categoryId).length;
}

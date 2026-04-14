export interface Alternative {
  name: string;
  category: string;
  healthScore: number;
  reason: string;
  icon: string;
}

const ALTERNATIVES_DB: Record<string, Alternative[]> = {
  granola: [
    { name: "Homemade Oat Granola", category: "Cereal", healthScore: 88, reason: "No added sugars, whole grain oats, customizable sweetness", icon: "🥣" },
    { name: "Steel Cut Oats", category: "Cereal", healthScore: 95, reason: "Minimally processed, low glycemic index, high fiber", icon: "🌾" },
    { name: "Chia Seed Pudding", category: "Breakfast", healthScore: 90, reason: "Rich in omega-3, no hidden sugars, high protein", icon: "🥄" },
  ],
  cereal: [
    { name: "Plain Rolled Oats", category: "Cereal", healthScore: 95, reason: "Zero added sugar, high fiber, slow-release energy", icon: "🌾" },
    { name: "Muesli (No Added Sugar)", category: "Cereal", healthScore: 85, reason: "Whole grains, nuts, and dried fruit without added sweeteners", icon: "🥣" },
    { name: "Buckwheat Porridge", category: "Cereal", healthScore: 90, reason: "Gluten-free, nutrient-dense, low glycemic", icon: "🥣" },
  ],
  juice: [
    { name: "Infused Water", category: "Beverage", healthScore: 98, reason: "Zero sugar, naturally flavored with fruits and herbs", icon: "💧" },
    { name: "Fresh Whole Fruit", category: "Snack", healthScore: 95, reason: "Natural fiber slows sugar absorption, vitamins intact", icon: "🍊" },
    { name: "Coconut Water (Plain)", category: "Beverage", healthScore: 82, reason: "Natural electrolytes, lower sugar than juice", icon: "🥥" },
  ],
  candy: [
    { name: "Dark Chocolate (85%+)", category: "Snack", healthScore: 75, reason: "Lower sugar, rich in antioxidants, satisfying", icon: "🍫" },
    { name: "Fresh Berries", category: "Snack", healthScore: 95, reason: "Natural sweetness with fiber and antioxidants", icon: "🫐" },
    { name: "Dates with Almonds", category: "Snack", healthScore: 78, reason: "Natural energy, fiber-rich, satisfying sweetness", icon: "🌴" },
  ],
  soda: [
    { name: "Sparkling Water + Lemon", category: "Beverage", healthScore: 98, reason: "Zero sugar, refreshing carbonation, natural flavor", icon: "💧" },
    { name: "Kombucha (Low Sugar)", category: "Beverage", healthScore: 80, reason: "Probiotics, less sugar than soda, fermented benefits", icon: "🍵" },
    { name: "Herbal Iced Tea", category: "Beverage", healthScore: 92, reason: "Naturally caffeine-free, zero added sugar", icon: "🍵" },
  ],
  yogurt: [
    { name: "Plain Greek Yogurt", category: "Dairy", healthScore: 90, reason: "High protein, no added sugar, probiotic benefits", icon: "🥛" },
    { name: "Skyr", category: "Dairy", healthScore: 92, reason: "Icelandic yogurt, ultra-high protein, minimal sugar", icon: "🥛" },
    { name: "Coconut Yogurt (Unsweetened)", category: "Dairy-Free", healthScore: 85, reason: "Plant-based, no lactose, no added sugar", icon: "🥥" },
  ],
  snack: [
    { name: "Mixed Nuts (Unsalted)", category: "Snack", healthScore: 88, reason: "Healthy fats, protein, zero added sugar", icon: "🥜" },
    { name: "Rice Cakes + Nut Butter", category: "Snack", healthScore: 82, reason: "Whole grain, healthy fats, no hidden sugars", icon: "🍘" },
    { name: "Veggie Sticks + Hummus", category: "Snack", healthScore: 92, reason: "Fiber, protein, zero sugar, nutrient-dense", icon: "🥕" },
  ],
  sauce: [
    { name: "Homemade Tomato Sauce", category: "Condiment", healthScore: 90, reason: "No added sugar, fresh ingredients, full control", icon: "🍅" },
    { name: "Mustard", category: "Condiment", healthScore: 92, reason: "Very low sugar, adds flavor without calories", icon: "🟡" },
    { name: "Olive Oil + Vinegar", category: "Dressing", healthScore: 95, reason: "Healthy fats, zero sugar, antioxidants", icon: "🫒" },
  ],
  default: [
    { name: "Whole Fresh Fruits", category: "Natural", healthScore: 95, reason: "Natural sugars with fiber, vitamins, and minerals", icon: "🍎" },
    { name: "Nuts & Seeds Mix", category: "Snack", healthScore: 88, reason: "Healthy fats, protein, no added sugars", icon: "🥜" },
    { name: "Plain Yogurt + Berries", category: "Dairy", healthScore: 90, reason: "Probiotics, natural sweetness, high protein", icon: "🫐" },
  ],
};

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  granola: ["granola", "muesli", "cereal bar", "energy bar", "protein bar"],
  cereal: ["cereal", "flakes", "puffs", "bran", "wheat", "oat"],
  juice: ["juice", "drink", "beverage", "smoothie", "nectar"],
  candy: ["candy", "chocolate", "sweet", "gummy", "lollipop", "confection"],
  soda: ["soda", "cola", "pop", "fizzy", "carbonated", "energy drink"],
  yogurt: ["yogurt", "yoghurt", "kefir", "dairy"],
  snack: ["snack", "chips", "crackers", "biscuit", "cookie", "wafer"],
  sauce: ["sauce", "ketchup", "dressing", "syrup", "condiment", "marinade"],
};

export function detectCategory(productName: string, ingredientText: string): string {
  const text = `${productName} ${ingredientText}`.toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        return category;
      }
    }
  }

  return "default";
}

export function getAlternatives(
  productName: string,
  ingredientText: string
): Alternative[] {
  const category = detectCategory(productName, ingredientText);
  return ALTERNATIVES_DB[category] || ALTERNATIVES_DB.default;
}

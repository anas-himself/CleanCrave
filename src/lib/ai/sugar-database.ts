export interface HiddenSugar {
  name: string;
  aliases: string[];
  category: "natural" | "synthetic" | "concentrated" | "artificial";
  riskLevel: "low" | "medium" | "high";
  glycemicImpact: number; // 1-10
  description: string;
  sugarEquivalentPerGram: number; // grams of sugar equivalent per gram
}

export const HIDDEN_SUGARS: HiddenSugar[] = [
  {
    name: "Maltodextrin",
    aliases: ["maltodextrine", "malto dextrin", "mdx"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 9,
    description: "A highly processed starch with a higher glycemic index than table sugar.",
    sugarEquivalentPerGram: 0.9,
  },
  {
    name: "Dextrose",
    aliases: ["d-glucose", "grape sugar", "corn sugar", "dextrose monohydrate"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 10,
    description: "Pure glucose derived from corn. Spikes blood sugar rapidly.",
    sugarEquivalentPerGram: 1.0,
  },
  {
    name: "Fructose",
    aliases: ["fruit sugar", "levulose", "crystalline fructose"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 4,
    description: "Processed by the liver. High intake linked to fatty liver disease.",
    sugarEquivalentPerGram: 0.9,
  },
  {
    name: "Glucose Syrup",
    aliases: ["glucose-fructose syrup", "glucose syrup solids", "liquid glucose"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 9,
    description: "Concentrated sugar syrup that rapidly elevates blood sugar.",
    sugarEquivalentPerGram: 0.85,
  },
  {
    name: "High Fructose Corn Syrup",
    aliases: ["hfcs", "corn syrup", "isoglucose", "glucose-fructose", "hfcs-55", "hfcs-42"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 8,
    description: "Cheap industrial sweetener linked to obesity and metabolic syndrome.",
    sugarEquivalentPerGram: 0.95,
  },
  {
    name: "Rice Syrup",
    aliases: ["brown rice syrup", "rice malt syrup", "rice syrup solids"],
    category: "concentrated",
    riskLevel: "high",
    glycemicImpact: 9,
    description: "Often marketed as 'healthy' but has a very high glycemic index.",
    sugarEquivalentPerGram: 0.75,
  },
  {
    name: "Cane Sugar",
    aliases: ["organic cane sugar", "evaporated cane juice", "cane juice", "dehydrated cane juice", "raw cane sugar"],
    category: "natural",
    riskLevel: "high",
    glycemicImpact: 7,
    description: "Regular sugar marketed with healthier-sounding names.",
    sugarEquivalentPerGram: 1.0,
  },
  {
    name: "Invert Sugar",
    aliases: ["invert syrup", "inverted sugar", "invert sugar syrup"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 7,
    description: "Sweeter than regular sugar, used to prevent crystallization.",
    sugarEquivalentPerGram: 0.95,
  },
  {
    name: "Agave Nectar",
    aliases: ["agave syrup", "agave", "blue agave nectar"],
    category: "concentrated",
    riskLevel: "medium",
    glycemicImpact: 3,
    description: "Very high in fructose (up to 90%), worse than HFCS for liver health.",
    sugarEquivalentPerGram: 0.85,
  },
  {
    name: "Fruit Juice Concentrate",
    aliases: ["concentrated fruit juice", "fruit concentrate", "apple juice concentrate", "grape juice concentrate", "pear juice concentrate"],
    category: "concentrated",
    riskLevel: "medium",
    glycemicImpact: 6,
    description: "Stripped of fiber and nutrients, leaving mostly sugar.",
    sugarEquivalentPerGram: 0.7,
  },
  {
    name: "Coconut Sugar",
    aliases: ["coconut palm sugar", "coco sugar", "coconut nectar"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 5,
    description: "Marketed as healthier but still high in calories and sugar.",
    sugarEquivalentPerGram: 0.85,
  },
  {
    name: "Honey",
    aliases: ["raw honey", "organic honey", "manuka honey", "clover honey"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 6,
    description: "Contains some nutrients but is still 80% sugar.",
    sugarEquivalentPerGram: 0.82,
  },
  {
    name: "Molasses",
    aliases: ["blackstrap molasses", "treacle", "black treacle", "dark molasses"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 6,
    description: "Byproduct of sugar refining, contains some minerals.",
    sugarEquivalentPerGram: 0.75,
  },
  {
    name: "Maple Syrup",
    aliases: ["pure maple syrup", "maple sugar", "maple flavored syrup"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 5,
    description: "Contains some antioxidants but is still 67% sugar.",
    sugarEquivalentPerGram: 0.67,
  },
  {
    name: "Sucrose",
    aliases: ["table sugar", "granulated sugar", "white sugar", "refined sugar", "sugar"],
    category: "natural",
    riskLevel: "high",
    glycemicImpact: 7,
    description: "Standard table sugar, 50% glucose and 50% fructose.",
    sugarEquivalentPerGram: 1.0,
  },
  {
    name: "Turbinado Sugar",
    aliases: ["sugar in the raw", "raw sugar", "demerara sugar", "muscovado"],
    category: "natural",
    riskLevel: "high",
    glycemicImpact: 7,
    description: "Minimally processed but nutritionally identical to white sugar.",
    sugarEquivalentPerGram: 0.97,
  },
  {
    name: "Barley Malt",
    aliases: ["barley malt syrup", "malt extract", "malt syrup", "barley malt extract"],
    category: "concentrated",
    riskLevel: "medium",
    glycemicImpact: 7,
    description: "Derived from sprouted barley, contains maltose sugar.",
    sugarEquivalentPerGram: 0.65,
  },
  {
    name: "Date Sugar",
    aliases: ["date syrup", "date paste", "dates"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 4,
    description: "Contains fiber and minerals but still adds significant sugar.",
    sugarEquivalentPerGram: 0.65,
  },
  {
    name: "Dextrin",
    aliases: ["wheat dextrin", "tapioca dextrin", "cyclodextrin"],
    category: "synthetic",
    riskLevel: "medium",
    glycemicImpact: 7,
    description: "Partially broken-down starch that converts to glucose.",
    sugarEquivalentPerGram: 0.5,
  },
  {
    name: "Ethyl Maltol",
    aliases: ["maltol", "ethylmaltol"],
    category: "synthetic",
    riskLevel: "low",
    glycemicImpact: 2,
    description: "Synthetic flavor enhancer that creates a sweet taste perception.",
    sugarEquivalentPerGram: 0.1,
  },
  {
    name: "Galactose",
    aliases: ["d-galactose", "brain sugar"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 3,
    description: "Simple sugar found in dairy, less sweet than glucose.",
    sugarEquivalentPerGram: 0.7,
  },
  {
    name: "Lactose",
    aliases: ["milk sugar", "d-lactose"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 4,
    description: "Sugar found in milk, less sweet than sucrose.",
    sugarEquivalentPerGram: 0.4,
  },
  {
    name: "Maltose",
    aliases: ["malt sugar", "maltobiose"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 8,
    description: "Two glucose molecules, very high glycemic index.",
    sugarEquivalentPerGram: 0.85,
  },
  {
    name: "Panela",
    aliases: ["rapadura", "piloncillo", "jaggery", "gur", "palm sugar"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 6,
    description: "Unrefined whole cane sugar popular in traditional cuisine.",
    sugarEquivalentPerGram: 0.85,
  },
  {
    name: "Sorghum Syrup",
    aliases: ["sweet sorghum", "sorghum molasses"],
    category: "natural",
    riskLevel: "medium",
    glycemicImpact: 5,
    description: "Natural syrup from sorghum plant, similar to molasses.",
    sugarEquivalentPerGram: 0.7,
  },
  {
    name: "Trehalose",
    aliases: ["mycose", "tremalose"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 5,
    description: "Found in mushrooms, less sweet but still raises blood sugar.",
    sugarEquivalentPerGram: 0.45,
  },
  {
    name: "Aspartame",
    aliases: ["nutrasweet", "equal", "e951"],
    category: "artificial",
    riskLevel: "medium",
    glycemicImpact: 0,
    description: "Artificial sweetener, 200x sweeter than sugar. Controversial health effects.",
    sugarEquivalentPerGram: 0,
  },
  {
    name: "Sucralose",
    aliases: ["splenda", "e955"],
    category: "artificial",
    riskLevel: "medium",
    glycemicImpact: 0,
    description: "Artificial sweetener, 600x sweeter. May affect gut bacteria.",
    sugarEquivalentPerGram: 0,
  },
  {
    name: "Acesulfame K",
    aliases: ["acesulfame potassium", "ace-k", "e950"],
    category: "artificial",
    riskLevel: "medium",
    glycemicImpact: 0,
    description: "Artificial sweetener often combined with others. Limited long-term studies.",
    sugarEquivalentPerGram: 0,
  },
  {
    name: "Saccharin",
    aliases: ["sweet n low", "e954"],
    category: "artificial",
    riskLevel: "medium",
    glycemicImpact: 0,
    description: "Oldest artificial sweetener, 300x sweeter than sugar.",
    sugarEquivalentPerGram: 0,
  },
  {
    name: "Sorbitol",
    aliases: ["glucitol", "e420"],
    category: "artificial",
    riskLevel: "low",
    glycemicImpact: 2,
    description: "Sugar alcohol with fewer calories. May cause digestive issues.",
    sugarEquivalentPerGram: 0.6,
  },
  {
    name: "Mannitol",
    aliases: ["mannite", "e421"],
    category: "artificial",
    riskLevel: "low",
    glycemicImpact: 1,
    description: "Sugar alcohol used in sugar-free products. Laxative effect in large amounts.",
    sugarEquivalentPerGram: 0.5,
  },
  {
    name: "Xylitol",
    aliases: ["birch sugar", "e967"],
    category: "artificial",
    riskLevel: "low",
    glycemicImpact: 1,
    description: "Sugar alcohol with dental benefits. Toxic to dogs.",
    sugarEquivalentPerGram: 0.4,
  },
  {
    name: "Erythritol",
    aliases: ["e968", "zerose"],
    category: "artificial",
    riskLevel: "low",
    glycemicImpact: 0,
    description: "Zero-calorie sugar alcohol. Recent studies link to cardiovascular risks.",
    sugarEquivalentPerGram: 0.05,
  },
  {
    name: "Caramel",
    aliases: ["caramel color", "caramel syrup", "caramel colouring", "e150"],
    category: "synthetic",
    riskLevel: "medium",
    glycemicImpact: 5,
    description: "Sugar-derived coloring agent, adds hidden sugar content.",
    sugarEquivalentPerGram: 0.5,
  },
  {
    name: "Corn Syrup Solids",
    aliases: ["dried corn syrup", "corn syrup powder"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 8,
    description: "Dehydrated corn syrup, concentrated glucose source.",
    sugarEquivalentPerGram: 0.9,
  },
  {
    name: "Golden Syrup",
    aliases: ["light treacle", "golden cane syrup"],
    category: "concentrated",
    riskLevel: "high",
    glycemicImpact: 7,
    description: "Inverted sugar syrup, commonly used in baking.",
    sugarEquivalentPerGram: 0.8,
  },
  {
    name: "Glucose-Fructose Syrup",
    aliases: ["isoglucose", "gfs"],
    category: "synthetic",
    riskLevel: "high",
    glycemicImpact: 8,
    description: "European equivalent of HFCS. Same metabolic concerns.",
    sugarEquivalentPerGram: 0.9,
  },
  {
    name: "Tagatose",
    aliases: ["d-tagatose"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 1,
    description: "Low-calorie sugar with minimal glycemic impact.",
    sugarEquivalentPerGram: 0.38,
  },
  {
    name: "Stevia",
    aliases: ["stevia extract", "steviol glycosides", "rebaudioside", "reb a", "e960"],
    category: "natural",
    riskLevel: "low",
    glycemicImpact: 0,
    description: "Natural zero-calorie sweetener from stevia plant.",
    sugarEquivalentPerGram: 0,
  },
];

export const ADDITIVES = [
  "carrageenan",
  "sodium benzoate",
  "potassium sorbate",
  "sodium nitrite",
  "sodium nitrate",
  "bha",
  "bht",
  "tbhq",
  "polysorbate 80",
  "sodium metabisulfite",
  "propyl gallate",
  "monosodium glutamate",
  "msg",
  "artificial flavors",
  "artificial colours",
  "artificial colors",
  "fd&c",
  "tartrazine",
  "brilliant blue",
  "sunset yellow",
  "allura red",
];

export function getSugarByName(name: string): HiddenSugar | undefined {
  const lower = name.toLowerCase().trim();
  return HIDDEN_SUGARS.find(
    (s) =>
      s.name.toLowerCase() === lower ||
      s.aliases.some((a) => a.toLowerCase() === lower)
  );
}

export function findSugarsInText(text: string): HiddenSugar[] {
  const lower = text.toLowerCase();
  const found: HiddenSugar[] = [];

  for (const sugar of HIDDEN_SUGARS) {
    const allNames = [sugar.name, ...sugar.aliases];
    for (const name of allNames) {
      if (lower.includes(name.toLowerCase())) {
        if (!found.find((f) => f.name === sugar.name)) {
          found.push(sugar);
        }
        break;
      }
    }
  }

  return found;
}

export function findAdditivesInText(text: string): string[] {
  const lower = text.toLowerCase();
  return ADDITIVES.filter((a) => lower.includes(a));
}

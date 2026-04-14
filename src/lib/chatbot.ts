import { type AnalysisResult } from "./ai/sugar-detector";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const NUTRITION_RESPONSES: Record<string, string> = {
  healthy:
    "Based on the analysis, I can provide insights about this product's health profile. The health score considers hidden sugars, additives, artificial sweeteners, and their positions in the ingredients list. A score above 70 is generally considered good, while below 40 may warrant finding alternatives.",
  sugar:
    "Hidden sugars come in many forms — manufacturers use over 60 different names for sugar. Common ones include Maltodextrin, Dextrose, Rice Syrup, and Fruit Juice Concentrate. These can spike your blood sugar even when the product seems 'healthy'.",
  children:
    "For children, I recommend avoiding products with artificial sweeteners, high fructose corn syrup, and multiple hidden sugar sources. Children's developing bodies are more sensitive to sugar spikes and artificial additives.",
  alternative:
    "Looking for healthier alternatives? Focus on whole, minimally processed foods. When buying packaged foods, choose those with short ingredient lists and ingredients you can pronounce. The fewer hidden sugars, the better!",
  insulin:
    "Insulin spikes occur when blood sugar rises rapidly after consuming high-glycemic foods. Products with multiple hidden sugars, especially Maltodextrin and Dextrose, can cause significant spikes. This is particularly concerning for people with diabetes or insulin resistance.",
  read:
    "To read food labels effectively: 1) Check the ingredients list — they're ordered by weight. 2) Look for hidden sugar names. 3) Check 'Total Sugars' and 'Added Sugars'. 4) Be wary of health claims on the front — always flip to the back!",
  organic:
    "Just because something is labeled 'organic' doesn't mean it's low in sugar. Organic cane sugar, organic honey, and organic agave are still sugar. The 'organic' label refers to farming practices, not nutritional quality.",
  keto:
    "For keto diets, watch out for hidden carb sources like maltodextrin, dextrose, and corn syrup solids. Even sugar alcohols like sorbitol and maltitol can partially impact blood sugar. Erythritol and stevia are generally keto-friendly.",
};

function findMatchingResponse(message: string): string | null {
  const lower = message.toLowerCase();
  const keywords: Record<string, string[]> = {
    healthy: ["healthy", "health", "good for", "safe", "ok to eat", "okay to eat"],
    sugar: ["sugar", "sweet", "hidden", "added sugar", "how much sugar"],
    children: ["child", "children", "kid", "baby", "toddler", "infant", "young"],
    alternative: ["alternative", "instead", "better option", "substitute", "replace", "swap"],
    insulin: ["insulin", "blood sugar", "glycemic", "diabetes", "spike", "glucose level"],
    read: ["read label", "understand label", "food label", "ingredient list", "how to read"],
    organic: ["organic", "natural", "clean label"],
    keto: ["keto", "low carb", "carb", "carbohydrate"],
  };

  for (const [key, words] of Object.entries(keywords)) {
    if (words.some((w) => lower.includes(w))) {
      return NUTRITION_RESPONSES[key];
    }
  }

  return null;
}

export function getContextualResponse(
  message: string,
  currentResult?: AnalysisResult | null
): string {
  // Check for context-specific questions about current scan
  if (currentResult) {
    const lower = message.toLowerCase();

    if (lower.includes("this product") || lower.includes("this food") || lower.includes("is this")) {
      const score = currentResult.healthScore.finalScore;
      const sugars = currentResult.detectedSugars;

      if (score >= 70) {
        return `This product "${currentResult.productName}" scored ${score}/100, which is quite good! ${sugars.length > 0 ? `It does contain ${sugars.map((s) => s.name).join(", ")}, but overall it's a reasonable choice.` : "No significant hidden sugars were detected."}`;
      } else if (score >= 40) {
        return `This product "${currentResult.productName}" scored ${score}/100. I'd recommend consuming it in moderation. ${sugars.length > 0 ? `It contains ${sugars.map((s) => s.name).join(", ")}. ` : ""}Consider checking our suggested alternatives for healthier options.`;
      } else {
        return `I'd be cautious with "${currentResult.productName}" — it scored only ${score}/100. ${sugars.length > 0 ? `It contains ${sugars.length} hidden sugar(s): ${sugars.map((s) => s.name).join(", ")}. ` : ""}I'd strongly recommend looking at the healthier alternatives we've suggested.`;
      }
    }
  }

  // Check rule-based responses
  const matched = findMatchingResponse(message);
  if (matched) return matched;

  // Default response
  return "I can help you understand food labels, hidden sugars, and nutrition! Try asking me about:\n\n• Is this product healthy?\n• What are hidden sugars?\n• How to read food labels\n• Better alternatives\n• Sugar effects on children\n• Insulin and blood sugar\n\nFeel free to ask any nutrition-related question!";
}

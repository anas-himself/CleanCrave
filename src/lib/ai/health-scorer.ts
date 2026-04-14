import { type HiddenSugar } from "./sugar-database";

export interface HealthScoreBreakdown {
  baseScore: number;
  hiddenSugarPenalty: number;
  artificialSweetenerPenalty: number;
  additivePenalty: number;
  positionPenalty: number;
  multipleSugarPenalty: number;
  finalScore: number;
  grade: "excellent" | "good" | "fair" | "poor" | "critical";
  color: string;
  interpretation: string;
}

export function calculateHealthScore(
  detectedSugars: HiddenSugar[],
  detectedAdditives: string[],
  ingredientText: string
): HealthScoreBreakdown {
  let baseScore = 100;

  // Hidden sugar penalty: -10 each, max -50
  const hiddenSugarPenalty = Math.min(
    detectedSugars.filter((s) => s.category !== "artificial").length * 10,
    50
  );

  // Artificial sweetener penalty: -8 each
  const artificialSweetenerPenalty = Math.min(
    detectedSugars.filter((s) => s.category === "artificial").length * 8,
    24
  );

  // Additive penalty: -5 each
  const additivePenalty = Math.min(detectedAdditives.length * 5, 20);

  // Position penalty: if sugar appears in first 3 ingredients, extra penalty
  const ingredients = ingredientText
    .toLowerCase()
    .split(/[,;]/)
    .map((i) => i.trim());
  let positionPenalty = 0;
  for (let i = 0; i < Math.min(3, ingredients.length); i++) {
    for (const sugar of detectedSugars) {
      const allNames = [sugar.name, ...sugar.aliases];
      for (const name of allNames) {
        if (ingredients[i].includes(name.toLowerCase())) {
          positionPenalty += 10 - i * 3; // 10 for 1st, 7 for 2nd, 4 for 3rd
          break;
        }
      }
    }
  }
  positionPenalty = Math.min(positionPenalty, 15);

  // Multiple sugar types bonus penalty
  const multipleSugarPenalty = detectedSugars.length >= 3 ? 5 : 0;

  const finalScore = Math.max(
    0,
    baseScore -
      hiddenSugarPenalty -
      artificialSweetenerPenalty -
      additivePenalty -
      positionPenalty -
      multipleSugarPenalty
  );

  let grade: HealthScoreBreakdown["grade"];
  let color: string;
  let interpretation: string;

  if (finalScore >= 80) {
    grade = "excellent";
    color = "#22c55e";
    interpretation = "This product has minimal hidden sugars and additives. A great choice!";
  } else if (finalScore >= 60) {
    grade = "good";
    color = "#84cc16";
    interpretation = "This product is fairly clean but contains some hidden sugars. Consume in moderation.";
  } else if (finalScore >= 40) {
    grade = "fair";
    color = "#eab308";
    interpretation = "This product contains several hidden sugars. Consider healthier alternatives.";
  } else if (finalScore >= 20) {
    grade = "poor";
    color = "#f97316";
    interpretation = "This product is high in hidden sugars and additives. Not recommended for regular consumption.";
  } else {
    grade = "critical";
    color = "#ef4444";
    interpretation = "This product is loaded with hidden sugars. Strongly recommend avoiding.";
  }

  return {
    baseScore,
    hiddenSugarPenalty,
    artificialSweetenerPenalty,
    additivePenalty,
    positionPenalty,
    multipleSugarPenalty,
    finalScore,
    grade,
    color,
    interpretation,
  };
}

import { type HiddenSugar } from "./sugar-database";

export interface InsulinImpact {
  level: "low" | "medium" | "high";
  score: number; // 1-10
  color: string;
  description: string;
  details: string;
}

export function calculateInsulinImpact(
  detectedSugars: HiddenSugar[]
): InsulinImpact {
  if (detectedSugars.length === 0) {
    return {
      level: "low",
      score: 1,
      color: "#22c55e",
      description: "Low Insulin Spike",
      details: "This product is unlikely to cause significant blood sugar spikes.",
    };
  }

  // Calculate average glycemic impact weighted by risk level
  let totalImpact = 0;
  let weightSum = 0;

  for (const sugar of detectedSugars) {
    const weight = sugar.riskLevel === "high" ? 3 : sugar.riskLevel === "medium" ? 2 : 1;
    totalImpact += sugar.glycemicImpact * weight;
    weightSum += weight;
  }

  const avgImpact = weightSum > 0 ? totalImpact / weightSum : 0;

  // Bonus for multiple sugars (compounding effect)
  const multiplierBonus = Math.min(detectedSugars.length * 0.5, 2);
  const finalScore = Math.min(10, Math.round((avgImpact + multiplierBonus) * 10) / 10);

  let level: InsulinImpact["level"];
  let color: string;
  let description: string;
  let details: string;

  if (finalScore <= 3) {
    level = "low";
    color = "#22c55e";
    description = "Low Insulin Spike";
    details = "This product has a mild effect on blood sugar levels. Suitable for most diets.";
  } else if (finalScore <= 6) {
    level = "medium";
    color = "#eab308";
    description = "Moderate Insulin Spike";
    details = "This product will moderately raise blood sugar. People with insulin sensitivity should be cautious.";
  } else {
    level = "high";
    color = "#ef4444";
    description = "High Insulin Spike";
    details = "This product can cause rapid blood sugar spikes. Not recommended for diabetics or those watching glycemic intake.";
  }

  return { level, score: finalScore, color, description, details };
}

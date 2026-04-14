import { type HiddenSugar } from "./sugar-database";

export interface SugarEquivalent {
  totalTeaspoons: number;
  totalGrams: number;
  comparisons: {
    icon: string;
    label: string;
    value: string;
  }[];
}

const GRAMS_PER_TEASPOON = 4;

export function calculateSugarEquivalent(
  detectedSugars: HiddenSugar[]
): SugarEquivalent {
  // Estimate total sugar equivalent based on detected sugars
  // Each detected sugar contributes a base amount
  let totalGrams = 0;

  for (const sugar of detectedSugars) {
    // Estimate ~3-8g per detected sugar ingredient based on risk level
    const baseGrams =
      sugar.riskLevel === "high" ? 8 : sugar.riskLevel === "medium" ? 5 : 3;
    totalGrams += baseGrams * sugar.sugarEquivalentPerGram;
  }

  const totalTeaspoons = Math.round((totalGrams / GRAMS_PER_TEASPOON) * 10) / 10;

  const comparisons = [];

  if (totalTeaspoons >= 1) {
    comparisons.push({
      icon: "🍬",
      label: "Sugar Cubes",
      value: `${Math.round(totalTeaspoons)} sugar cubes`,
    });
  }

  if (totalTeaspoons >= 2) {
    comparisons.push({
      icon: "🍪",
      label: "Cookies",
      value: `${Math.round(totalTeaspoons / 2)} chocolate chip cookies`,
    });
  }

  if (totalTeaspoons >= 3) {
    comparisons.push({
      icon: "🥤",
      label: "Soda",
      value: `${Math.round((totalTeaspoons / 10) * 100)}% of a can of soda`,
    });
  }

  if (totalTeaspoons >= 1) {
    comparisons.push({
      icon: "🍯",
      label: "Honey",
      value: `${Math.round(totalTeaspoons * 0.75 * 10) / 10} tablespoons of honey`,
    });
  }

  if (comparisons.length === 0) {
    comparisons.push({
      icon: "✅",
      label: "Low Sugar",
      value: "Minimal sugar content detected",
    });
  }

  return {
    totalTeaspoons,
    totalGrams: Math.round(totalGrams * 10) / 10,
    comparisons,
  };
}

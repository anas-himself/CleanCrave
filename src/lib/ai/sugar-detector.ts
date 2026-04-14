import { findSugarsInText, findAdditivesInText, type HiddenSugar } from "./sugar-database";
import { calculateHealthScore, type HealthScoreBreakdown } from "./health-scorer";
import { calculateSugarEquivalent, type SugarEquivalent } from "./sugar-equivalent";
import { calculateInsulinImpact, type InsulinImpact } from "./insulin-calculator";
import { assessChildSafety, type ChildSafetyResult } from "./child-safety";
import { getAlternatives, type Alternative } from "./alternatives-engine";

export interface AnalysisResult {
  productName: string;
  rawText: string;
  ingredients: string[];
  detectedSugars: HiddenSugar[];
  detectedAdditives: string[];
  healthScore: HealthScoreBreakdown;
  sugarEquivalent: SugarEquivalent;
  insulinImpact: InsulinImpact;
  childSafety: ChildSafetyResult;
  alternatives: Alternative[];
  analyzedAt: string;
  id: string;
}

function extractProductName(text: string): string {
  // Try to find a product name from the first line or prominent text
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  if (lines.length > 0) {
    const firstLine = lines[0].trim();
    // If first line is short enough, use it as product name
    if (firstLine.length <= 60 && firstLine.length >= 3) {
      return firstLine;
    }
  }
  return "Scanned Product";
}

function extractIngredients(text: string): string[] {
  const lower = text.toLowerCase();

  // Try to find ingredients section
  const ingredientMarkers = [
    "ingredients:",
    "ingredients",
    "contains:",
    "composition:",
  ];

  let ingredientText = lower;

  for (const marker of ingredientMarkers) {
    const idx = lower.indexOf(marker);
    if (idx !== -1) {
      ingredientText = lower.substring(idx + marker.length);
      break;
    }
  }

  // Split by common delimiters
  const ingredients = ingredientText
    .split(/[,;.]/)
    .map((i) => i.trim())
    .filter((i) => i.length > 1 && i.length < 100);

  return ingredients.length > 0 ? ingredients : [ingredientText.trim()];
}

export function analyzeIngredients(rawText: string): AnalysisResult {
  const productName = extractProductName(rawText);
  const ingredients = extractIngredients(rawText);
  const ingredientText = ingredients.join(", ");

  const detectedSugars = findSugarsInText(rawText);
  const detectedAdditives = findAdditivesInText(rawText);

  const healthScore = calculateHealthScore(
    detectedSugars,
    detectedAdditives,
    ingredientText
  );
  const sugarEquivalent = calculateSugarEquivalent(detectedSugars);
  const insulinImpact = calculateInsulinImpact(detectedSugars);
  const childSafety = assessChildSafety(detectedSugars, detectedAdditives);
  const alternatives = getAlternatives(productName, ingredientText);

  return {
    productName,
    rawText,
    ingredients,
    detectedSugars,
    detectedAdditives,
    healthScore,
    sugarEquivalent,
    insulinImpact,
    childSafety,
    alternatives,
    analyzedAt: new Date().toISOString(),
    id: crypto.randomUUID(),
  };
}

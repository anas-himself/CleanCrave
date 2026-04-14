import { type HiddenSugar } from "./sugar-database";

export interface ChildSafetyResult {
  rating: "safe" | "moderate" | "avoid";
  icon: string;
  color: string;
  title: string;
  description: string;
  reasons: string[];
}

export function assessChildSafety(
  detectedSugars: HiddenSugar[],
  detectedAdditives: string[]
): ChildSafetyResult {
  const reasons: string[] = [];
  let riskScore = 0;

  // Check for high-risk sugars
  const highRiskSugars = detectedSugars.filter((s) => s.riskLevel === "high");
  if (highRiskSugars.length > 0) {
    riskScore += highRiskSugars.length * 3;
    reasons.push(
      `Contains ${highRiskSugars.length} high-risk sugar${highRiskSugars.length > 1 ? "s" : ""}: ${highRiskSugars.map((s) => s.name).join(", ")}`
    );
  }

  // Check for artificial sweeteners
  const artificialSweeteners = detectedSugars.filter(
    (s) => s.category === "artificial"
  );
  if (artificialSweeteners.length > 0) {
    riskScore += artificialSweeteners.length * 4;
    reasons.push(
      `Contains artificial sweetener${artificialSweeteners.length > 1 ? "s" : ""} (${artificialSweeteners.map((s) => s.name).join(", ")}) — not recommended for children`
    );
  }

  // Check for HFCS specifically
  if (detectedSugars.some((s) => s.name === "High Fructose Corn Syrup")) {
    riskScore += 3;
    reasons.push("Contains High Fructose Corn Syrup — linked to childhood obesity");
  }

  // Check for additives
  if (detectedAdditives.length > 0) {
    riskScore += detectedAdditives.length * 2;
    reasons.push(
      `Contains ${detectedAdditives.length} additive${detectedAdditives.length > 1 ? "s" : ""} that may affect children's behavior`
    );
  }

  // Check for multiple sugar sources
  if (detectedSugars.length >= 3) {
    riskScore += 3;
    reasons.push("Multiple sugar sources detected — may indicate sugar is a primary ingredient");
  }

  // Determine rating
  let rating: ChildSafetyResult["rating"];
  let icon: string;
  let color: string;
  let title: string;
  let description: string;

  if (riskScore <= 3) {
    rating = "safe";
    icon = "✅";
    color = "#22c55e";
    title = "Safe for Children";
    description =
      "This product has low sugar content and no concerning ingredients for children.";
  } else if (riskScore <= 8) {
    rating = "moderate";
    icon = "⚠️";
    color = "#eab308";
    title = "Consume in Moderation";
    description =
      "This product contains some ingredients that should be limited in children's diets.";
  } else {
    rating = "avoid";
    icon = "🚫";
    color = "#ef4444";
    title = "Avoid Frequent Consumption";
    description =
      "This product contains ingredients that are not recommended for regular consumption by children.";
  }

  if (reasons.length === 0) {
    reasons.push("No concerning sugar or additive patterns detected.");
  }

  return { rating, icon, color, title, description, reasons };
}

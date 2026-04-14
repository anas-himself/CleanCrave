import { type AnalysisResult } from "./ai/sugar-detector";
import { supabase, isSupabaseConfigured } from "./supabase";

const STORAGE_KEY = "cleancrave_history";
const FAVORITES_KEY = "cleancrave_favorites";
const MAX_HISTORY = 50;

/**
 * Local Storage Helpers
 */
export function getLocalScanHistory(): AnalysisResult[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalScanResult(result: AnalysisResult): void {
  const history = getLocalScanHistory();
  history.unshift(result);
  if (history.length > MAX_HISTORY) {
    history.splice(MAX_HISTORY);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

/**
 * Main Storage API
 */
export function getScanHistory(): AnalysisResult[] {
  return getLocalScanHistory();
}

export async function saveScanResult(result: AnalysisResult): Promise<void> {
  if (typeof window === "undefined") return;
  
  // Always save locally for immediate UI update
  saveLocalScanResult(result);

  // Sync with Supabase if configured
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from("scans").insert([
        {
          id: result.id,
          product_name: result.productName,
          result_data: result,
          analyzed_at: result.analyzedAt,
        },
      ]);
      if (error) console.error("Supabase error:", error.message);
    } catch (err) {
      console.error("Failed to sync with Supabase:", err);
    }
  }
}

export async function deleteScanResult(id: string): Promise<void> {
  if (typeof window === "undefined") return;
  
  // Local delete
  const history = getLocalScanHistory().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  removeFavorite(id);

  // Supabase delete if configured
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from("scans").delete().eq("id", id);
    } catch (err) {
      console.error("Failed to delete from Supabase:", err);
    }
  }
}

export function getScanById(id: string): AnalysisResult | undefined {
  return getScanHistory().find((r) => r.id === id);
}

/**
 * Favorites Management
 */
export function getFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(id: string): boolean {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return true;
  } else {
    favorites.splice(index, 1);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return false;
  }
}

export function isFavorite(id: string): boolean {
  return getFavorites().includes(id);
}

function removeFavorite(id: string): void {
  const favorites = getFavorites().filter((f) => f !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(FAVORITES_KEY);
  
  // Note: We don't automatically clear Supabase for safety, 
  // but could add a full reset if needed.
}

/**
 * Sync Supabase history to Local Storage (one-way)
 */
export async function syncFromSupabase(): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) return;

  try {
    const { data, error } = await supabase
      .from("scans")
      .select("result_data")
      .order("analyzed_at", { ascending: false })
      .limit(MAX_HISTORY);

    if (error) throw error;

    if (data) {
      const results = data.map((d) => d.result_data as AnalysisResult);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    }
  } catch (err) {
    console.error("Sync error:", err);
  }
}

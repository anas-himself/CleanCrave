"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Trash2,
  Star,
  ScanLine,
  Search,
  Clock,
  ChevronRight,
  AlertTriangle,
  Candy,
} from "lucide-react";
import { type AnalysisResult } from "@/lib/ai/sugar-detector";
import {
  getScanHistory,
  deleteScanResult,
  toggleFavorite,
  isFavorite,
  clearHistory,
  syncFromSupabase,
} from "@/lib/storage";

export default function HistoryPage() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "favorites">("all");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    const initHistory = async () => {
      // Sync from Supabase first if possible
      await syncFromSupabase();
      setHistory(getScanHistory());
    };
    initHistory();
  }, []);

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || (filter === "favorites" && isFavorite(item.id));
    return matchesSearch && matchesFilter;
  });

  const handleDelete = async (id: string) => {
    await deleteScanResult(id);
    setHistory(getScanHistory());
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    // Force re-render
    setHistory([...getScanHistory()]);
  };

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
    setShowClearConfirm(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "var(--success)";
    if (score >= 40) return "var(--warning)";
    return "var(--danger)";
  };

  return (
    <div className="min-h-[80vh] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 font-[family-name:var(--font-heading)]">
            <span style={{ color: "var(--foreground)" }}>Scan </span>
            <span className="gradient-text">History</span>
          </h1>
          <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
            View and manage your previous scans.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          className="glass-elevated p-3 flex flex-col sm:flex-row gap-3 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-secondary)" }} />
            <input
              id="search-history"
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none transition-all duration-300"
              style={{
                background: "var(--surface)",
                color: "var(--foreground)",
                border: "1px solid var(--card-border)",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--primary)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "var(--card-border)"; }}
            />
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1">
            {(["all", "favorites"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
                style={{
                  background: filter === f ? "linear-gradient(135deg, var(--primary), var(--accent))" : "var(--surface)",
                  color: filter === f ? "white" : "var(--text-secondary)",
                }}
              >
                {f === "favorites" && <Star className="w-3.5 h-3.5 inline mr-1" />}
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Clear All */}
          {history.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              style={{ background: "var(--surface)", color: "var(--danger)" }}
              id="clear-history-btn"
            >
              Clear All
            </button>
          )}
        </motion.div>

        {/* Clear Confirmation */}
        <AnimatePresence>
          {showClearConfirm && (
            <motion.div
              className="glass mb-6 p-4 flex items-center justify-between"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ borderColor: "var(--danger)" }}
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" style={{ color: "var(--danger)" }} />
                <span className="text-sm" style={{ color: "var(--foreground)" }}>
                  Delete all scan history? This cannot be undone.
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-1.5 rounded-lg text-sm"
                  style={{ background: "var(--surface)", color: "var(--text-secondary)" }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearAll}
                  className="px-4 py-1.5 rounded-lg text-sm font-medium text-white"
                  style={{ background: "var(--danger)" }}
                >
                  Delete All
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <motion.div
            className="glass-elevated p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: "var(--surface)" }}>
              {history.length === 0 ? (
                <Clock className="w-10 h-10" style={{ color: "var(--text-secondary)" }} />
              ) : (
                <Search className="w-10 h-10" style={{ color: "var(--text-secondary)" }} />
              )}
            </div>
            <h2 className="text-xl font-bold mb-2 font-[family-name:var(--font-heading)]" style={{ color: "var(--foreground)" }}>
              {history.length === 0 ? "No Scans Yet" : "No Results Found"}
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
              {history.length === 0
                ? "Start scanning food labels to build your history."
                : "Try a different search term or filter."}
            </p>
            {history.length === 0 && (
              <Link href="/scan">
                <button className="gradient-btn px-8 py-3 rounded-xl">
                  <span className="flex items-center gap-2">
                    <ScanLine className="w-5 h-5" /> Scan First Label
                  </span>
                </button>
              </Link>
            )}
          </motion.div>
        ) : (
          <motion.div
            className="space-y-4"
            initial="hidden"
            animate="show"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
          >
            {filteredHistory.map((item) => (
              <motion.div
                key={item.id}
                className="glass-interactive p-4 sm:p-5 flex items-center gap-4 group"
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                layout
              >
                {/* Score badge */}
                <div
                  className="w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
                  style={{ background: `${getScoreColor(item.healthScore.finalScore)}15`, border: `1px solid ${getScoreColor(item.healthScore.finalScore)}30` }}
                >
                  <span className="text-lg font-bold font-[family-name:var(--font-heading)]" style={{ color: getScoreColor(item.healthScore.finalScore) }}>
                    {item.healthScore.finalScore}
                  </span>
                  <span className="text-[9px]" style={{ color: "var(--text-secondary)" }}>/ 100</span>
                </div>

                {/* Info */}
                <Link
                  href={`/results?id=${item.id}`}
                  className="flex-1 min-w-0"
                  onClick={() => {
                    sessionStorage.setItem("cleancrave_current_result", JSON.stringify(item));
                  }}
                >
                  <h3 className="font-semibold text-sm truncate mb-0.5" style={{ color: "var(--foreground)" }}>
                    {item.productName}
                  </h3>
                  <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-secondary)" }}>
                    <span className="flex items-center gap-1">
                      <Candy className="w-3 h-3" style={{ color: "var(--sugar-pink)" }} />
                      {item.detectedSugars.length} sugars
                    </span>
                    <span>
                      {new Date(item.analyzedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                </Link>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => { e.preventDefault(); handleToggleFavorite(item.id); }}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ color: isFavorite(item.id) ? "var(--warning)" : "var(--text-secondary)" }}
                  >
                    <Star className="w-4 h-4" style={{ fill: isFavorite(item.id) ? "var(--warning)" : "none" }} />
                  </button>
                  <button
                    onClick={(e) => { e.preventDefault(); handleDelete(item.id); }}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                    style={{ color: "var(--danger)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <Link
                    href={`/results?id=${item.id}`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                    onClick={() => {
                      sessionStorage.setItem("cleancrave_current_result", JSON.stringify(item));
                    }}
                  >
                    <ChevronRight className="w-4 h-4" style={{ color: "var(--text-secondary)" }} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

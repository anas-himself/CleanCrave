import { Candy, Heart } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer
      className="w-full py-8 mt-16"
      style={{
        borderTop: "1px solid var(--card-border)",
        background: "var(--glass-bg)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--accent))",
              }}
            >
              <Candy className="w-4 h-4 text-white" />
            </div>
            <span
              className="text-lg font-bold font-[family-name:var(--font-heading)]"
              style={{ color: "var(--foreground)" }}
            >
              Clean<span style={{ color: "var(--primary)" }}>Crave</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm" style={{ color: "var(--text-secondary)" }}>
            <Link href="/scan" className="hover:underline transition-colors" style={{ color: "var(--text-secondary)" }}>
              Scan
            </Link>
            <Link href="/history" className="hover:underline transition-colors" style={{ color: "var(--text-secondary)" }}>
              History
            </Link>
          </div>

          {/* Made with */}
          <p className="flex items-center gap-1 text-sm" style={{ color: "var(--text-secondary)" }}>
            Made with <Heart className="w-4 h-4 fill-current" style={{ color: "var(--danger)" }} /> for healthier choices
          </p>
        </div>
      </div>
    </footer>
  );
}

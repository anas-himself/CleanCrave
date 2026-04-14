"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ScanLine,
  Upload,
  Shield,
  Zap,
  Star,
  ArrowRight,
  Candy,
  Search,
  BarChart3,
  Sparkles,
  Eye,
  Baby,
  Leaf,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "AI Scanner",
    description: "Advanced OCR powered ingredient extraction from food labels.",
    gradient: "linear-gradient(135deg, #6366f1, #818cf8)",
  },
  {
    icon: Eye,
    title: "Hidden Sugar Detection",
    description: "Identifies 40+ hidden sugar names manufacturers use to disguise sugar.",
    gradient: "linear-gradient(135deg, #ec4899, #f472b6)",
  },
  {
    icon: BarChart3,
    title: "Health Score",
    description: "Comprehensive 0-100 scoring based on sugars, additives, and more.",
    gradient: "linear-gradient(135deg, #10b981, #34d399)",
  },
  {
    icon: Leaf,
    title: "Better Alternatives",
    description: "AI-powered suggestions for healthier product swaps.",
    gradient: "linear-gradient(135deg, #f59e0b, #fbbf24)",
  },
];

const steps = [
  {
    number: "01",
    title: "Scan or Upload",
    description: "Use your camera or upload a photo of any food label.",
    icon: ScanLine,
  },
  {
    number: "02",
    title: "AI Analysis",
    description: "Our AI detects hidden sugars, additives, and calculates health metrics.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Get Insights",
    description: "View your health score, sugar equivalents, and healthier alternatives.",
    icon: Star,
  },
];

const stats = [
  { value: "40+", label: "Hidden Sugars Detected" },
  { value: "100%", label: "Client-Side Privacy" },
  { value: "< 5s", label: "Analysis Time" },
  { value: "Free", label: "No Account Needed" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 animate-float" style={{ background: "radial-gradient(circle, var(--primary), transparent)", filter: "blur(60px)" }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-15 animate-float" style={{ background: "radial-gradient(circle, var(--accent), transparent)", filter: "blur(80px)", animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--health-green), transparent)", filter: "blur(100px)" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                backdropFilter: "blur(12px)",
              }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "var(--primary)" }} />
              <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                AI-Powered Food Label Analysis
              </span>
            </motion.div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 font-[family-name:var(--font-heading)]"
            >
              <span style={{ color: "var(--foreground)" }}>Hidden Sugar</span>
              <br />
              <span className="gradient-text">Translator</span>
            </h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              See the sugar they hide. Scan food labels and uncover{" "}
              <span style={{ color: "var(--sugar-pink)" }}>hidden sugars</span> instantly.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link href="/scan" id="hero-scan-btn">
                <button className="gradient-btn flex items-center gap-2 text-lg px-8 py-4 rounded-2xl">
                  <span className="flex items-center gap-2">
                    <ScanLine className="w-5 h-5" />
                    Scan Now
                  </span>
                </button>
              </Link>
              <Link href="/scan?mode=upload" id="hero-upload-btn">
                <button
                  className="flex items-center gap-2 text-lg px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    color: "var(--foreground)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <Upload className="w-5 h-5" />
                  Upload Image
                </button>
              </Link>
            </motion.div>

            {/* Floating sugar cubes decoration */}
            <div className="relative mt-16 flex justify-center gap-8">
              {["🍬", "🍭", "🧁", "🍩", "🍪"].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="text-3xl sm:text-4xl"
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeInOut",
                  }}
                  style={{ opacity: 0.6 }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={item}
                className="glass-elevated text-center p-6 sm:p-8"
              >
                <div
                  className="text-3xl sm:text-4xl font-bold mb-2 font-[family-name:var(--font-heading)]"
                  style={{ color: "var(--primary)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              <span style={{ color: "var(--foreground)" }}>Powerful </span>
              <span className="gradient-text">Features</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Everything you need to decode food labels and make healthier choices.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={item}
                className="glass-interactive p-6 sm:p-8 group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: feature.gradient }}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3
                  className="text-lg font-bold mb-2 font-[family-name:var(--font-heading)]"
                  style={{ color: "var(--foreground)" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-[family-name:var(--font-heading)]">
              <span style={{ color: "var(--foreground)" }}>How It </span>
              <span className="gradient-text">Works</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Three simple steps to uncover hidden sugars in your food.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={item}
                className="relative glass-elevated p-8 text-center group"
              >
                {/* Step number */}
                <div
                  className="text-6xl font-bold mb-4 font-[family-name:var(--font-heading)] opacity-10"
                  style={{ color: "var(--primary)" }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, var(--primary), var(--accent))",
                  }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <h3
                  className="text-xl font-bold mb-3 font-[family-name:var(--font-heading)]"
                  style={{ color: "var(--foreground)" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {step.description}
                </p>

                {/* Arrow between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8" style={{ color: "var(--primary)", opacity: 0.3 }} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="glass-elevated p-10 sm:p-16 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }} />

            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <div className="flex items-center gap-1">
                  {[Shield, Baby, Candy].map((Icon, i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: "var(--primary)" }} />
                    </div>
                  ))}
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 font-[family-name:var(--font-heading)]" style={{ color: "var(--foreground)" }}>
                Know What Your Family Eats
              </h2>
              <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                Start scanning food labels today and make informed choices for your family&apos;s health.
              </p>
              <Link href="/scan" id="cta-scan-btn">
                <button className="gradient-btn text-lg px-10 py-4 rounded-2xl">
                  <span className="flex items-center gap-2">
                    Start Scanning Free
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

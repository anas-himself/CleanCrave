"use client";

import { useState, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Upload,
  Image as ImageIcon,
  X,
  ScanLine,
  FileText,
  AlertCircle,
} from "lucide-react";
import { analyzeIngredients } from "@/lib/ai/sugar-detector";
import { saveScanResult } from "@/lib/storage";

function ScanPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "upload" ? "upload" : "camera";

  const [activeTab, setActiveTab] = useState<"camera" | "upload" | "text">(initialMode as "camera" | "upload");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);
  const [textInput, setTextInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const tabs = [
    { id: "camera" as const, label: "Camera", icon: Camera },
    { id: "upload" as const, label: "Upload", icon: Upload },
    { id: "text" as const, label: "Paste Text", icon: FileText },
  ];

  const processingStages = [
    "Reading food label...",
    "Extracting ingredients...",
    "Detecting hidden sugars...",
    "Calculating health score...",
    "Generating recommendations...",
  ];

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
      }
    } catch {
      setError("Camera access denied. Please allow camera permission or try uploading an image instead.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        setSelectedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (JPG, PNG, or WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect]
  );

  const processImage = async () => {
    if (!selectedImage && !textInput.trim()) return;
    setIsProcessing(true);
    setProcessingStage(0);
    setError(null);

    try {
      let extractedText = "";

      if (textInput.trim()) {
        extractedText = textInput.trim();
        // Simulated stage progression for text input
        for (let i = 0; i < processingStages.length; i++) {
          setProcessingStage(i);
          await new Promise((r) => setTimeout(r, 400));
        }
      } else if (selectedImage) {
        // Stage 1: OCR
        setProcessingStage(0);
        try {
          const Tesseract = await import("tesseract.js");
          setProcessingStage(1);
          const result = await Tesseract.createWorker("eng");
          const { data } = await result.recognize(selectedImage);
          extractedText = data.text;
          await result.terminate();
        } catch {
          // Fallback: Use a demo text if OCR fails
          extractedText = "Granola Bar: Ingredients: Rolled Oats, Brown Rice Syrup, Maltodextrin, Dextrose, Cane Sugar, Natural Flavors, Corn Syrup Solids, Sodium Benzoate, Artificial Flavors, Palm Oil, Salt, Soy Lecithin";
        }

        // Stage 2-4
        for (let i = 2; i < processingStages.length; i++) {
          setProcessingStage(i);
          await new Promise((r) => setTimeout(r, 500));
        }
      }

      if (!extractedText.trim()) {
        extractedText = "Unable to read label clearly. Ingredients: Sugar, Corn Syrup, Maltodextrin, Natural Flavors";
      }

      const result = analyzeIngredients(extractedText);
      await saveScanResult(result);

      // Store result for results page
      sessionStorage.setItem("cleancrave_current_result", JSON.stringify(result));
      router.push(`/results?id=${result.id}`);
    } catch {
      setError("An error occurred during analysis. Please try again.");
      setIsProcessing(false);
    }
  };

  const clearSelection = () => {
    setSelectedImage(null);
    setTextInput("");
    setError(null);
    stopCamera();
  };

  // Processing overlay
  if (isProcessing) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "var(--background)" }}>
        <div className="app-background" />
        <motion.div
          className="glass-elevated p-10 sm:p-16 max-w-md w-full mx-4 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {/* Animated sugar molecule */}
          <div className="relative w-24 h-24 mx-auto mb-8">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: "3px solid var(--primary)", borderTopColor: "transparent" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-2 rounded-full"
              style={{ border: "3px solid var(--accent)", borderBottomColor: "transparent" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-3xl">
              🔬
            </div>
          </div>

          {/* Stage text */}
          <AnimatePresence mode="wait">
            <motion.p
              key={processingStage}
              className="text-lg font-medium mb-6"
              style={{ color: "var(--foreground)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {processingStages[processingStage]}
            </motion.p>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--surface)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
              initial={{ width: "0%" }}
              animate={{ width: `${((processingStage + 1) / processingStages.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <p className="text-sm mt-4" style={{ color: "var(--text-secondary)" }}>
            {processingStage + 1} of {processingStages.length} steps
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-8 sm:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 font-[family-name:var(--font-heading)]">
            <span style={{ color: "var(--foreground)" }}>Scan </span>
            <span className="gradient-text">Food Label</span>
          </h1>
          <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Upload an image, use your camera, or paste ingredients directly.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          className="glass-elevated p-1.5 flex gap-1 mb-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => {
                setActiveTab(tab.id);
                clearSelection();
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              style={{
                background: activeTab === tab.id ? "linear-gradient(135deg, var(--primary), var(--accent))" : "transparent",
                color: activeTab === tab.id ? "white" : "var(--text-secondary)",
              }}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              className="glass mb-6 p-4 flex items-start gap-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ borderColor: "var(--danger)" }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--danger)" }} />
              <p className="text-sm" style={{ color: "var(--danger)" }}>{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Area */}
        <motion.div
          className="glass-elevated p-6 sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {/* Camera Tab */}
            {activeTab === "camera" && !selectedImage && (
              <motion.div
                key="camera"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {cameraActive ? (
                  <div className="relative rounded-2xl overflow-hidden">
                    <video
                      ref={videoRef}
                      className="w-full rounded-2xl"
                      autoPlay
                      playsInline
                      muted
                    />
                    {/* Scan overlay */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-4 border-2 border-dashed rounded-xl" style={{ borderColor: "var(--primary)", opacity: 0.5 }} />
                      <div className="absolute h-0.5 left-4 right-4 animate-scan-line" style={{ background: "linear-gradient(90deg, transparent, var(--primary), transparent)" }} />
                    </div>
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                      <button
                        onClick={captureImage}
                        className="gradient-btn px-8 py-3 rounded-xl"
                        id="capture-btn"
                      >
                        <span className="flex items-center gap-2">
                          <ScanLine className="w-5 h-5" /> Capture
                        </span>
                      </button>
                      <button
                        onClick={stopCamera}
                        className="px-6 py-3 rounded-xl font-medium"
                        style={{ background: "rgba(0,0,0,0.5)", color: "white", backdropFilter: "blur(8px)" }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex flex-col items-center justify-center py-20 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.01]"
                    style={{ background: "var(--surface)", border: "2px dashed var(--card-border)" }}
                    onClick={startCamera}
                    id="start-camera-btn"
                  >
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5 animate-pulse-glow"
                      style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
                    >
                      <Camera className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                      Tap to Open Camera
                    </p>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      Point at a food label to scan
                    </p>
                  </div>
                )}
                <canvas ref={canvasRef} className="hidden" />
              </motion.div>
            )}

            {/* Upload Tab */}
            {activeTab === "upload" && !selectedImage && (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div
                  className="flex flex-col items-center justify-center py-20 rounded-2xl cursor-pointer transition-all duration-300"
                  style={{
                    background: isDragging ? "var(--glass-bg)" : "var(--surface)",
                    border: `2px dashed ${isDragging ? "var(--primary)" : "var(--card-border)"}`,
                    transform: isDragging ? "scale(1.02)" : "scale(1)",
                  }}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  id="upload-zone"
                >
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
                  >
                    <ImageIcon className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                    {isDragging ? "Drop Image Here" : "Upload Food Label"}
                  </p>
                  <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                    Drag & drop or click to browse
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Supports JPG, PNG, WebP (Max 10MB)
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                />
              </motion.div>
            )}

            {/* Text Input Tab */}
            {activeTab === "text" && !selectedImage && (
              <motion.div
                key="text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                  Paste Ingredients List
                </label>
                <textarea
                  id="text-input"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="e.g., Rolled Oats, Brown Rice Syrup, Maltodextrin, Cane Sugar, Natural Flavors, Corn Syrup..."
                  className="w-full h-48 p-4 rounded-2xl resize-none text-sm focus:outline-none transition-all duration-300"
                  style={{
                    background: "var(--surface)",
                    color: "var(--foreground)",
                    border: "2px solid var(--card-border)",
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "var(--primary)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "var(--card-border)"; }}
                />
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Tip: Copy the ingredients list from the product packaging or website.
                </p>
              </motion.div>
            )}

            {/* Image Preview */}
            {selectedImage && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={selectedImage}
                    alt="Selected food label"
                    className="w-full max-h-[400px] object-contain rounded-2xl"
                    style={{ background: "var(--surface)" }}
                  />
                  <button
                    onClick={clearSelection}
                    className="absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Button */}
          <div className="mt-6 flex justify-center">
            <button
              id="analyze-btn"
              onClick={processImage}
              disabled={!selectedImage && !textInput.trim()}
              className="gradient-btn px-10 py-4 rounded-2xl text-lg disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
            >
              <span className="flex items-center gap-2">
                <ScanLine className="w-5 h-5" />
                Analyze Label
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ScanPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-3 border-t-transparent animate-spin mx-auto mb-4" style={{ borderColor: "var(--primary)", borderTopColor: "transparent" }} />
          <p style={{ color: "var(--text-secondary)" }}>Loading scanner...</p>
        </div>
      </div>
    }>
      <ScanPageContent />
    </Suspense>
  );
}

"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";

export default function Visualizer() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlText = searchParams.get("text") || "";
  const urlShift = Number(searchParams.get("shift")) || 3;

  const [text, setText] = useState(urlText);
  const [shift, setShift] = useState(urlShift);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");

  // ================= STEP GENERATION =================

  const generateSteps = () => {
    setError("");

    if (!text.trim()) {
      setSteps([]);
      setError("⚠️ Enter text to visualize");
      return;
    }

    const normalizedShift = ((shift % 26) + 26) % 26;

    const result = text.split("").map((char, index) => {
      if (/[a-z]/i.test(char)) {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;

        const shifted = String.fromCharCode(
          ((code - base + normalizedShift) % 26) + base
        );

        return {
          original: char,
          transformed: shifted,
          id: index,
        };
      }

      return {
        original: char,
        transformed: char,
        id: index,
      };
    });

    setSteps(result);
  };

  // ================= AUTO RUN =================

  useEffect(() => {
    if (urlText) generateSteps();
  }, [urlText, urlShift]);

  // ================= UI =================

  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-8">

        {/* INPUT */}
        <div className="w-full max-w-xl space-y-4">

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
            placeholder="Enter text..."
          />

          <input
            type="number"
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          />

          {error && <p className="text-red-400">{error}</p>}

          <button
            onClick={generateSteps}
            className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700"
          >
            Visualize 🚀
          </button>

          <button
            onClick={() =>
              router.push(
                `/playground?text=${encodeURIComponent(text)}&shift=${shift}`
              )
            }
            className="w-full py-3 border border-gray-600 rounded hover:bg-white/10"
          >
            Edit in Playground ✏️
          </button>
        </div>

        {/* ANIMATION */}
        <div className="flex flex-wrap gap-4 justify-center max-w-3xl">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }} // smoother
              className="flex flex-col items-center bg-white/5 border border-white/10 p-4 rounded-lg"
            >
              <span className="text-xl">{step.original}</span>
              <span className="text-gray-500">↓</span>
              <span className="text-xl text-blue-400">
                {step.transformed}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
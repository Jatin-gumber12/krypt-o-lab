"use client";

import { useState, useEffect } from "react";
import LayoutWrapper from "@/components/LayoutWrapper";
import { caesarEncrypt } from "@/utils/caesar";
import { affineEncrypt, affineDecrypt } from "@/utils/affine";
import { vigenereEncrypt, vigenereDecrypt } from "@/utils/vigenere";
import { aesEncrypt, aesDecrypt } from "@/utils/aes";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import CryptoJS from "crypto-js";

export default function Playground() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlText = searchParams.get("text") || "";
  const urlShift = Number(searchParams.get("shift")) || 3;
  const urlAlgo = searchParams.get("algo");

  const [text, setText] = useState(urlText);
  const [shift, setShift] = useState(urlShift);
  const [key, setKey] = useState("");
  const [algorithm, setAlgorithm] = useState("caesar");

  const [output, setOutput] = useState("");
  const [displayOutput, setDisplayOutput] = useState("");

  const [a, setA] = useState(5);
  const [b, setB] = useState(8);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🎬 typing animation
  const [typingIndex, setTypingIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(20);
  const [isTyping, setIsTyping] = useState(false);

  // 🎬 step visualization
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isExplaining, setIsExplaining] = useState(false);
  const [isStepPaused, setIsStepPaused] = useState(false);

  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));

  const requireKey = () => {
    if (!key) {
      setError("⚠️ Enter key");
      return false;
    }
    return true;
  };

  // ================= URL SET =================
  useEffect(() => {
    if (urlAlgo) setAlgorithm(urlAlgo);
  }, [urlAlgo]);

  // ================= AUTO ENCRYPT =================
  useEffect(() => {
    if (urlText) {
      setTimeout(() => handleEncrypt(), 100);
    }
  }, [urlText]);

  // ================= TYPING INIT =================
  useEffect(() => {
    if (!output) return;

    setDisplayOutput("");
    setTypingIndex(0);
    setIsTyping(true);
  }, [output]);

  // ================= TYPING ENGINE =================
  useEffect(() => {
    if (!isTyping || isPaused) return;

    if (typingIndex >= output.length) {
      setIsTyping(false);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayOutput(output.slice(0, typingIndex + 1));
      setTypingIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [typingIndex, isPaused, speed, isTyping, output]);

  // ================= STEP ENGINE =================
  useEffect(() => {
    if (!isExplaining || isStepPaused) return;
    if (currentStep >= steps.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, 400);

    return () => clearTimeout(timer);
  }, [currentStep, isExplaining, isStepPaused, steps]);

  // ================= ENCRYPT =================
  const handleEncrypt = () => {
    setError("");
    setSuccess("");
    setIsExplaining(false);

    if (!text.trim()) return setError("⚠️ Enter text");

    try {
      let result = "";

      if (algorithm === "caesar") {
        result = caesarEncrypt(text, shift);
      } else if (algorithm === "affine") {
        if (gcd(a, 26) !== 1) return setError("Invalid 'a'");
        result = affineEncrypt(text, a, b);
      } else if (algorithm === "vigenere") {
        if (!requireKey()) return;
        result = vigenereEncrypt(text, key);
      } else if (algorithm === "aes") {
        if (!requireKey()) return;
        result = aesEncrypt(text, key);
      } else if (algorithm === "des") {
        if (!requireKey()) return;
        result = CryptoJS.DES.encrypt(text, key).toString();
      } else if (algorithm === "rc4") {
        if (!requireKey()) return;
        result = CryptoJS.RC4.encrypt(text, key).toString();
      }

      setOutput(result);
      setSuccess("Encryption successful ✅");

      generateSteps();
    } catch {
      setError("Encryption failed ❌");
    }
  };

  // ================= DECRYPT =================
  const handleDecrypt = () => {
    setError("");
    setSuccess("");
    setIsExplaining(false);

    if (!text.trim()) return setError("⚠️ Enter text");

    try {
      let result = "";

      if (algorithm === "caesar") {
        result = caesarEncrypt(text, 26 - shift);
      } else if (algorithm === "affine") {
        result = affineDecrypt(text, a, b);
      } else if (algorithm === "vigenere") {
        result = vigenereDecrypt(text, key);
      } else if (algorithm === "aes") {
        result = aesDecrypt(text, key);
      } else if (algorithm === "des") {
        result = CryptoJS.DES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
      } else if (algorithm === "rc4") {
        result = CryptoJS.RC4.decrypt(text, key).toString(CryptoJS.enc.Utf8);
      }

      if (!result) return setError("Wrong key ❌");

      setOutput(result);
      setSuccess("Decryption successful 🔓");
    } catch {
      setError("Decryption failed ❌");
    }
  };

  // ================= STEPS =================
  const generateSteps = () => {
    const generated = text.split("").map((char, i) => {
      let transformed = char;

      if (algorithm === "caesar") {
        transformed = caesarEncrypt(char, shift);
      }

      return { original: char, transformed, id: i };
    });

    setSteps(generated);
    setCurrentStep(0);
    setIsExplaining(true);
  };

  // ================= SECURITY =================
  const getSecurityExplanation = () => {
    const map = {
      caesar: "Weak: only 25 keys → brute force possible.",
      vigenere: "Stronger but breakable using frequency analysis.",
      affine: "Limited key space → insecure.",
      aes: "Highly secure modern encryption.",
      des: "Outdated and insecure.",
      rc4: "Deprecated due to vulnerabilities.",
    };

    setOutput(map[algorithm]);
    setSuccess("Security analysis 🧪");
  };

  // ================= CONTROLS =================
  const handlePause = () => {
    setIsPaused((p) => !p);
    setIsStepPaused((p) => !p);
  };

  const handleRestart = () => {
    setTypingIndex(0);
    setDisplayOutput("");
    setIsTyping(true);
    setIsPaused(false);

    setCurrentStep(0);
    setIsExplaining(true);
    setIsStepPaused(false);
  };

  const handleSkip = () => {
    setDisplayOutput(output);
    setIsTyping(false);

    setCurrentStep(steps.length - 1);
    setIsExplaining(false);
  };

  // ================= UI =================
  return (
    <LayoutWrapper>
      <div className="grid md:grid-cols-2 gap-6 p-6">

        {/* INPUT */}
        <div className="p-6 bg-white/5 rounded-xl">

          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            className="w-full p-3 bg-black/40 rounded"
          >
            <option value="caesar">Caesar</option>
            <option value="affine">Affine</option>
            <option value="vigenere">Vigenère</option>
            <option value="aes">AES</option>
            <option value="des">DES</option>
            <option value="rc4">RC4</option>
          </select>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full mt-4 p-3 bg-black/40 rounded"
          />

          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Key"
            className="w-full mt-3 p-3 bg-black/40 rounded"
          />

          <button onClick={handleEncrypt} className="w-full mt-4 bg-blue-600 p-3 rounded">
            Encrypt 🚀
          </button>

          <button onClick={handleDecrypt} className="w-full mt-2 border p-3 rounded">
            Decrypt 🔓
          </button>

          <button onClick={generateSteps} className="w-full mt-2 bg-yellow-600 p-3 rounded">
            Explain 🎬
          </button>

          <button onClick={getSecurityExplanation} className="w-full mt-2 bg-purple-600 p-3 rounded">
            Why secure? 🧪
          </button>

          {error && <p className="text-red-400 mt-2">{error}</p>}
          {success && <p className="text-green-400 mt-2">{success}</p>}
        </div>

        {/* OUTPUT */}
        <div className="p-6 bg-white/5 rounded-xl">
          <motion.div className="bg-black/50 p-4 rounded min-h-[150px] whitespace-pre-line">
            {displayOutput}
          </motion.div>

          {/* CONTROLS */}
          <div className="mt-4 flex gap-2 flex-wrap">
            <button onClick={handlePause} className="px-3 py-1 bg-yellow-600 rounded">
              {isPaused ? "Resume ▶️" : "Pause ⏸️"}
            </button>

            <button onClick={handleRestart} className="px-3 py-1 bg-blue-600 rounded">
              Restart 🔁
            </button>

            <button onClick={handleSkip} className="px-3 py-1 bg-green-600 rounded">
              Skip ⏭️
            </button>
          </div>

          <input
            type="range"
            min="5"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full mt-3"
          />

          {/* STEPS */}
          {isExplaining && (
            <div className="mt-4 flex flex-wrap gap-2">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  className={`p-2 rounded ${
                    i === currentStep ? "bg-blue-600 text-white" : "bg-black/40"
                  }`}
                >
                  {step.original} → {step.transformed}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </LayoutWrapper>
  );
}
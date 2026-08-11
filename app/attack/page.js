"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { caesarEncrypt } from "@/utils/caesar";

export default function Attack() {
  const [text, setText] = useState("");
  const [results, setResults] = useState([]);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [error, setError] = useState("");


  const caesarDecrypt = (text, shift) => {
    const normalized = ((shift % 26) + 26) % 26;
    return caesarEncrypt(text, 26 - normalized);
  };

  
  const bruteForce = () => {
    setError("");
    setResults([]);

    if (!text.trim()) {
      setError("⚠️ Enter encrypted text");
      return;
    }

    let attempts = [];

    for (let shift = 1; shift < 26; shift++) {
      attempts.push({
        shift,
        output: caesarDecrypt(text, shift),
      });
    }

    setResults(attempts);
  };

 
  const checkStrength = (pwd) => {
    let score = 0;

    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (pwd.length < 6) return { label: "Very Weak ❌", color: "bg-red-600" };
    if (score <= 1) return { label: "Weak ❌", color: "bg-red-500" };
    if (score === 2) return { label: "Medium ⚠️", color: "bg-yellow-500" };
    if (score === 3) return { label: "Strong 💪", color: "bg-blue-500" };
    return { label: "Very Strong 🔥", color: "bg-green-600" };
  };

  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);

    const result = checkStrength(value);
    setStrength(result);
  };

  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center p-6 space-y-8">

        <h1 className="text-3xl font-bold">💣 Attack Simulator</h1>

        {/* ================= BRUTE FORCE ================= */}
        <div className="w-full max-w-2xl space-y-4">
          <h2 className="text-xl font-semibold">
            🔓 Caesar Brute Force Decryption
          </h2>

          <p className="text-sm text-gray-400">
            Try all possible shifts to break weak Caesar encryption.
          </p>

          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter encrypted text..."
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          />

          {error && <p className="text-red-400">{error}</p>}

          <button
            onClick={bruteForce}
            className="w-full bg-red-600 py-3 rounded hover:bg-red-700"
          >
            Run Brute Force 🚨
          </button>

          {/* RESULTS */}
          {results.length > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-h-[300px] overflow-y-auto">
              {results.map((item) => (
                <div
                  key={item.shift}
                  className="border-b border-gray-700 py-2"
                >
                  <span className="text-red-400">
                    Shift {item.shift}:
                  </span>{" "}
                  {item.output}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ================= PASSWORD STRENGTH ================= */}
        <div className="w-full max-w-2xl space-y-4">
          <h2 className="text-xl font-semibold">
            🔐 Password Strength Checker
          </h2>

          <p className="text-sm text-gray-400">
            Evaluates password complexity based on length and character variety.
          </p>

          <input
            value={password}
            onChange={handlePassword}
            placeholder="Enter password..."
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          />

          {password && (
            <>
              <div className="text-lg">
                Strength: <span>{strength.label}</span>
              </div>

              {/* Strength Bar */}
              <div className="w-full h-2 bg-gray-700 rounded">
                <div
                  className={`h-2 rounded ${strength.color}`}
                  style={{
                    width:
                      strength.label === "Very Weak ❌"
                        ? "20%"
                        : strength.label === "Weak ❌"
                        ? "40%"
                        : strength.label === "Medium ⚠️"
                        ? "60%"
                        : strength.label === "Strong 💪"
                        ? "80%"
                        : "100%",
                  }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
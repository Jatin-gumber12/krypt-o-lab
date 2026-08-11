"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { caesarEncrypt } from "@/utils/caesar";
import { aesEncrypt } from "@/utils/aes";
import CryptoJS from "crypto-js";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Analysis() {
  const [text, setText] = useState("");
  const [key, setKey] = useState("secret");
  const [data, setData] = useState([]);
  const [sizeMode, setSizeMode] = useState("small");
  const [error, setError] = useState("");

 
  const generateInput = () => {
    if (sizeMode === "small") return text;
    return text.repeat(50);
  };

  
  const measureTime = (fn, iterations = 10) => {
    let total = 0;

    for (let i = 0; i < iterations; i++) {
      const start = performance.now();
      fn();
      const end = performance.now();
      total += end - start;
    }

    return Number((total / iterations).toFixed(4)); 
  };

  const estimateMemory = (length) => {
    return Number((length * 2).toFixed(2));
  };

 
  const runComparison = () => {
    setError("");
    setData([]);

    if (!text.trim()) {
      setError("⚠️ Enter input text");
      return;
    }

    if (!key) {
      setError("⚠️ Enter key");
      return;
    }

    const input = generateInput();

    try {
      const results = [
        {
          name: "Caesar",
          time: measureTime(() => caesarEncrypt(input, 3)),
          complexity: "O(n)",
          memory: estimateMemory(input.length),
        },
        {
          name: "AES",
          time: measureTime(() => aesEncrypt(input, key)),
          complexity: "O(n)",
          memory: estimateMemory(input.length * 1.5),
        },
        {
          name: "DES",
          time: measureTime(() =>
            CryptoJS.DES.encrypt(input, key).toString()
          ),
          complexity: "O(n)",
          memory: estimateMemory(input.length * 1.2),
        },
        {
          name: "RC4",
          time: measureTime(() =>
            CryptoJS.RC4.encrypt(input, key).toString()
          ),
          complexity: "O(n)",
          memory: estimateMemory(input.length),
        },
      ];

      setData(results);
    } catch {
      setError("Error during comparison ❌");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center p-6 space-y-6">

        <h1 className="text-3xl font-bold">⚡ Algorithm Comparison</h1>

        {/* INPUT */}
        <div className="w-full max-w-xl space-y-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter base text..."
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          />

          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Secret key"
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          />

          <select
            value={sizeMode}
            onChange={(e) => setSizeMode(e.target.value)}
            className="w-full p-3 bg-black/40 border border-gray-700 rounded"
          >
            <option value="small">Small Input</option>
            <option value="large">Large Input (Simulated)</option>
          </select>

          {error && <p className="text-red-400">{error}</p>}

          <button
            onClick={runComparison}
            className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700"
          >
            Run Comparison 🚀
          </button>
        </div>

        {/* TABLE */}
        {data.length > 0 && (
          <div className="w-full max-w-3xl bg-white/5 border border-white/10 rounded-xl p-4">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-400">
                  <th>Algorithm</th>
                  <th>Time (ms)</th>
                  <th>Complexity</th>
                  <th>Memory</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr key={item.name} className="border-t border-gray-700">
                    <td>{item.name}</td>
                    <td>{item.time}</td>
                    <td>{item.complexity}</td>
                    <td>{item.memory} B</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CHART */}
        {data.length > 0 && (
          <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
            <BarChart width={500} height={300} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="time" />
            </BarChart>
          </div>
        )}
      </div>
    </div>
  );
}
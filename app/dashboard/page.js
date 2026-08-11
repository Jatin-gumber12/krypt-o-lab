"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [progress, setProgress] = useState({});
  const [stats, setStats] = useState({
    completed: 0,
    total: 0,
    percentage: 0,
  });
  const [badges, setBadges] = useState([]);

  const allTopics = [
    "What is Cryptography?",
    "Why Encryption Matters",
    "Caesar Cipher",
    "Vigenère Cipher",
    "Affine Cipher",
    "AES Encryption",
    "DES & RC4",
    "Brute Force Attack",
    "Password Strength",
  ];

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/progress", {
        headers: {
          Authorization: token,
        },
      });

      const data = await res.json();

      const completedCount = Object.values(
        data.progress || {}
      ).filter(Boolean).length;

      setProgress(data.progress || {});
      setStats({
        completed: completedCount,
        total: allTopics.length,
        percentage: data.percentage || 0,
      });
      setBadges(data.badges || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) window.location.href = "/login";

    fetchData();
  }, []);

  // ================= UPDATE =================
  const updateProgress = async (updated) => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/save-progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ progress: updated }),
    });

    const data = await res.json();

    setProgress(data.progress || {});
    setStats({
      completed: Object.values(data.progress || {}).filter(Boolean).length,
      total: allTopics.length,
      percentage: data.percentage || 0,
    });
    setBadges(data.badges || []);
  };

  const toggleComplete = (topic) => {
    const updated = {
      ...progress,
      [topic]: !progress[topic],
    };

    updateProgress(updated);
  };

  const resetProgress = () => {
    updateProgress({});
  };

  return (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center p-6 space-y-8">

        {/* HEADER */}
        <h1 className="text-3xl font-bold">📊 Dashboard</h1>

        {/* 🔥 SPACING FIX HERE */}
        <div className="mt-6 w-full max-w-4xl grid md:grid-cols-3 gap-6">

          <div className="bg-white/5 p-6 rounded-xl text-center">
            <h2 className="text-gray-400">Completed</h2>
            <p className="text-3xl font-bold mt-2">
              {stats.completed}
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl text-center">
            <h2 className="text-gray-400">Total</h2>
            <p className="text-3xl font-bold mt-2">
              {stats.total}
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl text-center">
            <h2 className="text-gray-400">Progress</h2>
            <p className="text-3xl font-bold mt-2">
              {stats.percentage}%
            </p>
          </div>

        </div>

        {/* PROGRESS BAR */}
        <div className="w-full max-w-4xl">
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        {/* BADGES */}
        {badges.length > 0 && (
          <div className="flex gap-3 flex-wrap justify-center">
            {badges.map((b, i) => (
              <div
                key={i}
                className="px-4 py-2 bg-yellow-600 rounded-full"
              >
                {b}
              </div>
            ))}
          </div>
        )}

        {/* TOPICS */}
        <div className="w-full max-w-4xl bg-white/5 p-6 rounded-xl">
          <h2 className="text-xl mb-4">📚 Track Your Progress</h2>

          <div className="space-y-3">
            {allTopics.map((topic, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-black/40 p-3 rounded"
              >
                {/* CLICKABLE */}
                <span
                  onClick={() =>
                    router.push(`/learn/${encodeURIComponent(topic)}`)
                  }
                  className="cursor-pointer hover:text-blue-400"
                >
                  {topic}
                  {progress[topic] && (
                    <span className="ml-2 text-green-400">✔</span>
                  )}
                </span>

                <button
                  onClick={() => toggleComplete(topic)}
                  className={`px-4 py-2 rounded ${
                    progress[topic]
                      ? "bg-gray-600"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {progress[topic]
                    ? "Undo ❌"
                    : "Mark Complete ✅"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RESET */}
        <button
          onClick={resetProgress}
          className="px-6 py-3 bg-red-600 rounded"
        >
          Reset Progress 🔄
        </button>

      </div>
    </div>
  );
}
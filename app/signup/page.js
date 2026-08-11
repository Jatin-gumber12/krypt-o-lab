"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    setError("");

    if (!username || !password || !confirm) {
      return setError("⚠️ All fields are required");
    }

    if (password !== confirm) {
      return setError("⚠️ Passwords do not match");
    }

    if (password.length < 4) {
      return setError("⚠️ Password must be at least 4 characters");
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful 🎉");
        router.push("/login");
      } else {
        setError(data.error || "Signup failed");
      }
    } catch (err) {
      setError("Server error ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-sm bg-white/5 p-6 rounded-xl space-y-4">

        <h2 className="text-2xl text-center font-semibold">
          Create Account 🧑‍💻
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 bg-black/40 rounded border border-gray-700"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 bg-black/40 rounded border border-gray-700"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="w-full p-3 bg-black/40 rounded border border-gray-700"
        />

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full py-3 bg-green-600 rounded hover:bg-green-700"
        >
          {loading ? "Creating..." : "Sign Up 🚀"}
        </button>

        <p className="text-sm text-center text-gray-400">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-400 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
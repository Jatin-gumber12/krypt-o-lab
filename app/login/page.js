"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      router.push("/home");
    } else {
      alert("Login failed");
    }
  };


  useEffect(() => {

  const token =
    localStorage.getItem("token");

  if (token) {

    router.push("/home");
  }

}, []);


  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 bg-white/5 rounded-xl w-80 space-y-4">

        <h2 className="text-xl text-center">Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 bg-black/40 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 bg-black/40 rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 p-2 rounded"
        >
          Login
        </button>
        <p className="text-sm text-center text-gray-400">
  Don't have an account?{" "}
  <span
    onClick={() => router.push("/signup")}
    className="text-blue-400 cursor-pointer"
  >
    Sign up
  </span>
</p>

      </div>
    </div>
  );
}
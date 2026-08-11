"use client";

import { useParams, useRouter } from "next/navigation";

import { useState } from "react";

import Navbar from "@/components/Navbar";

import { motion } from "framer-motion";

export default function LearnTopic() {

  const params = useParams();

  const router = useRouter();

  const topic = decodeURIComponent(
    params.topic
  );

  const [aiText, setAiText] =
    useState("");

  const [loading, setLoading] =
    useState(false);



  const contentMap = {

    "What is Cryptography?": {
      desc:
        "Cryptography is the technique of securing information by transforming it into unreadable form.",

      example:
        "HELLO → XJHWY",
    },

    "Why Encryption Matters": {
      desc:
        "Encryption protects sensitive data like passwords, bank info, and messages.",

      example:
        "Password → Encrypted Password",
    },

    "Caesar Cipher": {
      desc:
        "Each letter is shifted by a fixed number in the alphabet.",

      example:
        "HELLO → KHOOR (shift 3)",
    },

    "Vigenère Cipher": {
      desc:
        "Uses a keyword to apply multiple shifts.",

      example:
        "HELLO + KEY → RIJVS",
    },

    "Affine Cipher": {
      desc:
        "Uses mathematical function (ax + b) mod 26.",

      example:
        "HELLO → encrypted using formula",
    },

    "AES Encryption": {
      desc:
        "Modern secure encryption used in banking & HTTPS.",

      example:
        "HELLO → 83abf9e1...",
    },

    "DES & RC4": {
      desc:
        "Older encryption algorithms now mostly deprecated.",

      example:
        "HELLO → encrypted output",
    },

    "Brute Force Attack": {
      desc:
        "Trying all possible keys until correct one is found.",

      example:
        "Try shift 1 → shift 2 → shift 3...",
    },

    "Password Strength": {
      desc:
        "Strong passwords use symbols, numbers, and letters.",

      example:
        "Weak → 123456 | Strong → G@7x!kL9",
    },

  };

  const topicData =
    contentMap[topic];

  // ================= AI =================

  const aiExplainMap = {

    "Caesar Cipher":
      "Imagine moving every letter 3 positions forward in the alphabet. It is easy to understand but weak against attacks.",

    "Vigenère Cipher":
      "Uses a keyword to apply different shifts for every letter making encryption stronger.",

    "Affine Cipher":
      "Affine Cipher uses mathematical transformations to encrypt letters.",

    "AES Encryption":
      "AES is a modern encryption standard used in banking, HTTPS, and secure systems.",

    "Brute Force Attack":
      "An attacker tries every possible key until the correct one is found.",

    "Password Strength":
      "Complex passwords are harder to crack and improve account security.",

    "What is Cryptography?":
      "Cryptography hides information from unauthorized people using encryption techniques.",

    "Why Encryption Matters":
      "Encryption protects sensitive information from hackers and attackers.",

    "DES & RC4":
      "Older algorithms that are now considered insecure compared to AES.",
  };

  const handleAIExplain = () => {

    setLoading(true);

    setAiText("");

    setTimeout(() => {

      setAiText(
        aiExplainMap[topic] ||
          "No explanation available."
      );

      setLoading(false);

    }, 1000);
  };

  // ================= NAVIGATION =================

  const goToVisualizer = () => {

    router.push(
      "/visualizer?text=HELLO&shift=3"
    );
  };

  const goToPlayground = () => {

    router.push(
      "/playground"
    );
  };

  // ================= ERROR =================

  if (!topicData) {

    return (

      <div>

        <Navbar />

        <div className="min-h-screen flex items-center justify-center text-2xl">

          ❌ Topic not found

        </div>

      </div>
    );
  }



  return (

    <div>

      <Navbar />

      <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center">

        <div className="w-full max-w-5xl space-y-10">

          {/* TITLE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="text-4xl font-bold text-center"
          >

            📘 {topic}

          </motion.h1>

          {/* DESCRIPTION */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="w-full bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl"
          >

            <p className="text-lg text-gray-300 leading-8">

              {topicData.desc}

            </p>

          </motion.div>

          {/* EXAMPLE */}

          <motion.div
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            className="bg-black/40 border border-white/10 p-8 rounded-2xl text-center max-w-md mx-auto"
          >

            <p className="text-gray-400 mb-4 text-lg">

              Example

            </p>

            <p className="text-3xl font-mono text-blue-400">

              {topicData.example}

            </p>

          </motion.div>

          {/* BUTTONS */}

          <div className="flex flex-wrap justify-center gap-5">

            <button
              onClick={
                goToVisualizer
              }
              className="px-8 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition"
            >

              🎬 Animated Explanation

            </button>

            <button
              onClick={
                goToPlayground
              }
              className="px-8 py-4 bg-green-600 rounded-xl hover:bg-green-700 transition"
            >

              🧪 Try Yourself

            </button>

            <button
              onClick={
                handleAIExplain
              }
              className="px-8 py-4 bg-purple-600 rounded-xl hover:bg-purple-700 transition"
            >

              🧠 AI Explain

            </button>

          </div>

          {/* AI OUTPUT */}

          {loading && (

            <div className="text-center text-blue-400 text-lg animate-pulse">

              Thinking...

            </div>
          )}

          {aiText && (

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="w-full bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl"
            >

              <h3 className="text-2xl font-semibold mb-4">

                🧠 AI Explanation

              </h3>

              <p className="text-gray-300 leading-8 text-lg">

                {aiText}

              </p>

            </motion.div>
          )}

        </div>

      </div>

    </div>
  );
}
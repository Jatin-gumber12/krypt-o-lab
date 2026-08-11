"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";

const questionBank = {
  easy: [
    {
      q: "What does Caesar Cipher do?",
      options: [
        "Random replace",
        "Shift letters",
        "Hashing",
        "Encoding",
      ],
      answer: 1,
      explanation:
        "Caesar Cipher shifts letters by a fixed amount.",
    },

    {
      q: "What is encryption?",
      options: [
        "Hide data",
        "Delete data",
        "Compress data",
        "Scan data",
      ],
      answer: 0,
      explanation:
        "Encryption converts readable data into unreadable ciphertext.",
    },

    {
      q: "What is plaintext?",
      options: [
        "Encrypted text",
        "Readable text",
        "Key",
        "Cipher",
      ],
      answer: 1,
      explanation:
        "Plaintext is the original readable message.",
    },

    {
      q: "What is ciphertext?",
      options: [
        "Readable data",
        "Encrypted data",
        "Password",
        "Hash",
      ],
      answer: 1,
      explanation:
        "Ciphertext is encrypted unreadable text.",
    },

    {
      q: "Which is a weak cipher?",
      options: [
        "AES",
        "RSA",
        "Caesar",
        "SHA",
      ],
      answer: 2,
      explanation:
        "Caesar Cipher is easy to break.",
    },
  ],

  medium: [
    {
      q: "AES stands for?",
      options: [
        "Advanced Encryption Standard",
        "Auto Encrypt System",
        "Advanced Encoding System",
        "None",
      ],
      answer: 0,
      explanation:
        "AES is Advanced Encryption Standard.",
    },

    {
      q: "DES key size?",
      options: [
        "56",
        "128",
        "256",
        "512",
      ],
      answer: 0,
      explanation:
        "DES uses a 56-bit key.",
    },

    {
      q: "Which is asymmetric?",
      options: [
        "AES",
        "RSA",
        "DES",
        "RC4",
      ],
      answer: 1,
      explanation:
        "RSA uses public/private keys.",
    },

    {
      q: "What is a public key?",
      options: [
        "Secret",
        "Shared openly",
        "Private",
        "Encrypted",
      ],
      answer: 1,
      explanation:
        "Public keys are openly shared.",
    },

    {
      q: "What is IV?",
      options: [
        "Initial Vector",
        "Input Variable",
        "Internal Value",
        "None",
      ],
      answer: 0,
      explanation:
        "IV adds randomness.",
    },
  ],

  hard: [
    {
      q: "What is entropy?",
      options: [
        "Randomness",
        "Speed",
        "Memory",
        "Key",
      ],
      answer: 0,
      explanation:
        "Entropy measures randomness.",
    },

    {
      q: "SHA-256 output size?",
      options: [
        "128",
        "256",
        "512",
        "64",
      ],
      answer: 1,
      explanation:
        "SHA-256 generates 256-bit output.",
    },

    {
      q: "What is nonce?",
      options: [
        "Random number",
        "Cipher",
        "Hash",
        "Password",
      ],
      answer: 0,
      explanation:
        "Nonce ensures uniqueness.",
    },

    {
      q: "Hash collision means?",
      options: [
        "Same output",
        "Different output",
        "Encryption",
        "Decryption",
      ],
      answer: 0,
      explanation:
        "Two inputs produce same hash.",
    },

    {
      q: "Quantum computers threaten?",
      options: [
        "RSA",
        "AES",
        "RC4",
        "Caesar",
      ],
      answer: 0,
      explanation:
        "Quantum computing threatens RSA.",
    },
  ],
};

export default function QuizPage() {

  const [difficulty, setDifficulty] =
    useState(null);

  const [questions, setQuestions] =
    useState([]);

  const [current, setCurrent] =
    useState(0);

  const [selected, setSelected] =
    useState(null);

  const [score, setScore] =
    useState(0);

  const [showExplanation,
    setShowExplanation] =
    useState(false);

  const [finished, setFinished] =
    useState(false);

  // ================= RANDOM =================

  const shuffleArray = (array) => {

    return [...array].sort(
      () => Math.random() - 0.5
    );
  };

  // ================= START =================

  const startQuiz = (level) => {

    setDifficulty(level);

    const random =
      shuffleArray(
        questionBank[level]
      );

    setQuestions(random);
  };

  // ================= NEXT =================

  const handleNext = () => {

    if (
      selected ===
      questions[current].answer
    ) {

      setScore(score + 1);
    }

    setSelected(null);

    setShowExplanation(false);

    if (
      current + 1 <
      questions.length
    ) {

      setCurrent(current + 1);

    } else {

      setFinished(true);
    }
  };

  // ================= PREVIOUS =================

  const handlePrevious = () => {

    if (current > 0) {

      setCurrent(current - 1);

      setSelected(null);

      setShowExplanation(false);
    }
  };

  // ================= RESTART =================

  const restartQuiz = () => {

    setDifficulty(null);

    setQuestions([]);

    setCurrent(0);

    setSelected(null);

    setScore(0);

    setFinished(false);

    setShowExplanation(false);
  };

  return (

    <div>

      <Navbar />

      <div className="min-h-screen pt-24 px-6 flex justify-center">

        <div className="w-full max-w-3xl">

          {/* DIFFICULTY */}

          {!difficulty && (

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

              <h1 className="text-4xl font-bold mb-6">

                🧠 Krypt-O-Lab Quiz

              </h1>

              <p className="text-gray-400 mb-8">

                Choose Difficulty

              </p>

              <div className="flex justify-center gap-4 flex-wrap">

                <button
                  onClick={() =>
                    startQuiz("easy")
                  }
                  className="px-6 py-3 bg-green-600 rounded-xl"
                >

                  🟢 Easy

                </button>

                <button
                  onClick={() =>
                    startQuiz("medium")
                  }
                  className="px-6 py-3 bg-yellow-600 rounded-xl"
                >

                  🟡 Medium

                </button>

                <button
                  onClick={() =>
                    startQuiz("hard")
                  }
                  className="px-6 py-3 bg-red-600 rounded-xl"
                >

                  🔴 Hard

                </button>

              </div>

            </div>
          )}

          {/* QUIZ */}

          {difficulty &&
            !finished &&
            questions.length > 0 && (

            <div className="bg-white/5 border border-white/10 rounded-3xl p-7">

              {/* HEADER */}

              <div className="flex justify-between mb-5">

                <h2 className="text-xl font-bold">

                  Question {current + 1}

                </h2>

                <span className="text-blue-400">

                  {difficulty.toUpperCase()}

                </span>

              </div>

              {/* PROGRESS */}

              <div className="w-full h-2 bg-gray-700 rounded-full mb-8">

                <div
                  className="h-2 bg-blue-600 rounded-full"
                  style={{
                    width: `${(
                      ((current + 1) /
                        questions.length) *
                      100
                    )}%`,
                  }}
                />

              </div>

              {/* QUESTION */}

              <h1 className="text-2xl font-semibold mb-6">

                {questions[current].q}

              </h1>

              {/* OPTIONS */}

              <div className="space-y-4">

                {questions[
                  current
                ].options.map(
                  (
                    option,
                    index
                  ) => (

                    <button
                      key={index}
                      onClick={() =>
                        setSelected(index)
                      }
                      className={`w-full text-left p-4 rounded-xl border transition ${
                        selected === index
                          ? "bg-blue-600 border-blue-400"
                          : "bg-black/40 border-white/10 hover:bg-white/10"
                      }`}
                    >

                      {option}

                    </button>
                  )
                )}

              </div>

              {/* EXPLANATION */}

              {showExplanation && (

                <div className="mt-6 bg-black/40 border border-white/10 p-5 rounded-2xl">

                  <h3 className="text-xl font-bold mb-3">

                    🧠 Explanation

                  </h3>

                  <p className="text-gray-300">

                    {
                      questions[current]
                        .explanation
                    }

                  </p>

                </div>
              )}

              {/* CONTROLS */}

              {selected !== null && (

                <div className="flex flex-wrap justify-center gap-3 mt-8">

                  <button
                    onClick={
                      handlePrevious
                    }
                    className="px-5 py-2 bg-gray-700 rounded-xl"
                  >

                    ← Previous

                  </button>

                  <button
                    onClick={() =>
                      setShowExplanation(
                        !showExplanation
                      )
                    }
                    className="px-5 py-2 bg-purple-600 rounded-xl"
                  >

                    🧠 Explain

                  </button>

                  <button
                    onClick={handleNext}
                    className="px-5 py-2 bg-green-600 rounded-xl"
                  >

                    Next ➜

                  </button>

                </div>
              )}

            </div>
          )}

          {/* RESULT */}

          {finished && (

            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center">

              <h1 className="text-4xl font-bold mb-6">

                🎉 Quiz Finished

              </h1>

              <div className="text-5xl font-bold text-green-400 mb-5">

                {score} / {questions.length}

              </div>

              <button
                onClick={restartQuiz}
                className="px-8 py-3 bg-blue-600 rounded-2xl"
              >

                Restart Quiz 🔄

              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
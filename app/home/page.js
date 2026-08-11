"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {

  const features = [
    {
      title: "🔐 Encryption",
      desc: "Experiment with classical and modern algorithms.",
      link: "/playground",
    },

    {
      title: "🎬 Visualization",
      desc: "Understand encryption visually.",
      link: "/visualizer",
    },

    {
      title: "⚡ Analysis",
      desc: "Compare algorithm performance.",
      link: "/analysis",
    },

    {
      title: "💣 Attack Simulator",
      desc: "Learn how weak encryption breaks.",
      link: "/attack",
    },

    {
      title: "🧠 Quiz",
      desc: "Test your cryptography knowledge.",
      link: "/quiz",
    },

    {
      title: "📊 Dashboard",
      desc: "Track your learning progress.",
      link: "/dashboard",
    },
  ];

  return (

    <LayoutWrapper>

      <div className="flex flex-col items-center justify-center text-center relative min-h-screen px-6 py-20">

        {/* BACKGROUND GLOW */}

        <div className="absolute w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full top-10 z-0" />

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="relative z-10 max-w-3xl space-y-5"
        >

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">

            Krypt-O-Lab 🔐

          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">

            An interactive platform to{" "}

            <span className="text-white font-medium">

              learn, visualize, and experiment

            </span>{" "}

            with cryptography in a practical way.

          </p>

          <p className="text-gray-500 text-sm">

            Bridging theory with real-world encryption.

          </p>

          {/* BUTTONS */}

          <div className="pt-3 flex gap-4 justify-center flex-wrap">

            <Link
              href="/playground"
              className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/40"
            >

              Start Playground 🚀

            </Link>

            <Link
              href="/visualizer"
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-white/10 transition"
            >

              Explore Visualizer 🎬

            </Link>

          </div>

        </motion.div>

        {/* FEATURES */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14 max-w-6xl z-10">

          {features.map((item, i) => (

            <Link key={i} href={item.link}>

              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: i * 0.08,
                }}
                className="p-5 bg-white/5 border border-white/10 rounded-xl backdrop-blur-xl shadow-lg hover:shadow-blue-500/20 cursor-pointer transition-all duration-300"
              >

                <h3 className="text-lg font-semibold mb-2">

                  {item.title}

                </h3>

                <p className="text-gray-400 text-sm">

                  {item.desc}

                </p>

              </motion.div>

            </Link>
          ))}

        </div>

        {/* FOOTER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.5,
          }}
          className="mt-12 text-gray-500 text-sm max-w-xl"
        >

          <p>

            Krypt-O-Lab combines
            visualization, experimentation,
            and attack simulations into one
            powerful cryptography learning platform.

          </p>

        </motion.div>

      </div>

    </LayoutWrapper>
  );
}
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center  px-6 py-20">
      <div className="max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Tudo que você precisa em um{" "}
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
            único
          </span>{" "}
          App{" "}
        </h2>
        <p className="mt-4 text-gray-500 text-lg">
          Pensamos em tudo o que há de melhor e juntamos em um só lugar, para
          que você tenha a melhor experiência possível.
        </p>
      </div>

      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative w-full max-w-6xl">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white rounded-2xl shadow p-6 text-center relative z-10"
        >
          <Image
            src="/Tracker.png"
            alt="Manage Icon"
            width={1000}
            height={1000}
            className="mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800">Manage - ATS</h3>
          <p className="text-sm text-gray-500 mt-2">
            Streamline hiring with effortless ATS management for efficient and
            organized recruitment processes.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-2xl shadow p-6 text-center relative z-0 top-6"
        >
          <Image
            src="/Chat.png"
            alt="Convert Icon"
            width={1000}
            height={1000}
            className="mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800">
            Convert - Experience
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Effortless conversion, maintaining consistent specifications for
            optimal user experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-white rounded-2xl shadow p-6 text-center relative top-12"
        >
          <Image
            src="/Insight.png"
            alt="Attract Icon"
            width={1000}
            height={1000}
            className="mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800">Attract - CRM</h3>
          <p className="text-sm text-gray-500 mt-2">
            Power your business with seamless CRM and ATS for streamlined
            operations and exceptional candidate and customer experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

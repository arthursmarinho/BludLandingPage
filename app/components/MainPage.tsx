"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function MainPage() {
  return (
    <main className="flex flex-col md:flex-row items-center justify-center min-h-screen px-6 gap-8">
      <motion.h1
        initial={{
          y: 100,
          scale: 0.5,
          rotate: -15,
          opacity: 0,
        }}
        animate={{
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
        }}
        transition={{
          duration: 1.2,
          ease: [0.25, 1, 0.5, 1],
          type: "spring",
          stiffness: 80,
          damping: 12,
          delay: 0.3,
        }}
        className="text-5xl font-extrabold tracking-tight text-center md:text-left leading-snug"
      >
        <span className="text-black">Sua nova </span>
        <span className="text-indigo-500">parceira</span>{" "}
        <span className="text-black">e</span> <br />
        <span className="text-pink-500">tracker</span>{" "}
        <span className="text-black">digital!</span>
      </motion.h1>

      <motion.div
        initial={{ x: 100, opacity: 0, scale: 0.9 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "anticipate", delay: 0.6 }}
        className="w-[300px] md:w-[500px] lg:w-[750px]"
      >
        <Image
          src="/Woman.png"
          alt="Woman"
          width={750}
          height={750}
          className="w-full h-auto"
        />
      </motion.div>
    </main>
  );
}

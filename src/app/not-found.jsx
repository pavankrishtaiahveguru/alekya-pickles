"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Leaf, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fffdf7] px-5 py-20">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#e8eddc] opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-[#f5e8d5] opacity-60 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-[700px] text-center"
      >
        {/* Icon */}
        <motion.div
          animate={{ rotate: [0, 8, -8, 0], y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf0e4] text-[#315c36]"
        >
          <Leaf size={34} strokeWidth={1.4} />
        </motion.div>

        {/* 404 */}
        <h1 className="mt-8 font-serif text-[110px] font-bold leading-none tracking-tight text-[#315c36] sm:text-[150px]">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-5 font-serif text-3xl text-[#263e2b] sm:text-4xl">
          Oops! This Page is
          <br />
          <span className="italic text-[#a36b35]">
            Missing Some Flavour.
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-[470px] text-sm leading-8 text-[#77786b]">
          Looks like you've wandered away from our kitchen!
          The page you're looking for doesn't exist or may have
          been moved. Let's get you back to something delicious.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="group flex cursor-pointer items-center gap-3 rounded-full bg-[#315c36] px-8 py-4 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#a36b35]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            href="/products"
            className="group flex cursor-pointer items-center gap-3 rounded-full border border-[#dce4d2] px-8 py-4 text-xs font-semibold text-[#315c36] transition-all duration-300 hover:border-[#315c36] hover:bg-[#edf1e6]"
          >
            Explore Pickles
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Bottom Branding */}
        <div className="mt-16 border-t border-[#e9e5d9] pt-8">
          <Link href="/" className="inline-flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#315c36]">
              Alekya
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#a36b35]">
              Pickles & Homemade Goodness
            </span>
          </Link>

          <p className="mt-4 text-[10px] tracking-wide text-[#999789]">
            Bringing the taste of tradition to your table.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
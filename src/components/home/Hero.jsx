"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fffdf7] px-5 pb-16 pt-32 sm:px-8 lg:px-12">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-32 h-[450px] w-[450px] rounded-full bg-[#e8eddc] opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-[#f5e8d5] opacity-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left Content */}
        <div className="relative z-10 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-2 rounded-full border border-[#dce4d2] bg-white px-4 py-2"
          >
            <Leaf size={14} className="text-[#527b42]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#527b42]">
              Homemade With Love
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-[700px] font-serif text-[52px] leading-[1.08] tracking-tight text-[#263e2b] sm:text-6xl md:text-7xl lg:text-[76px]"
          >
            A Taste of
            <br />
            Tradition,
            <br />
            <span className="relative inline-block italic text-[#b16c36]">
              Made Fresh.
              <svg
                className="absolute -bottom-3 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
              >
                <path
                  d="M3 8C75 1 211 1 296 7"
                  stroke="#b16c36"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-[470px] text-sm leading-8 text-[#77786b] sm:text-base"
          >
            Bring home the authentic taste of Indian tradition. Discover
            delicious homemade pickles, crafted with traditional recipes,
            aromatic spices and a whole lot of love.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="group flex cursor-pointer items-center gap-3 rounded-full bg-[#315c36] px-7 py-4 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#a36b35]"
            >
              Explore Pickles
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/about"
              className="cursor-pointer rounded-full border border-[#d9dfd1] px-7 py-4 text-xs font-semibold tracking-wide text-[#315c36] transition-all hover:border-[#315c36] hover:bg-[#f3f5ed]"
            >
              Our Story
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 flex flex-wrap items-center gap-7 border-t border-[#e9e5d9] pt-7"
          >
            <div>
              <div className="flex items-center gap-1 text-[#b16c36]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={12} fill="currentColor" />
                ))}
              </div>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-[#77786b]">
                Made with love
              </p>
            </div>

            <div className="h-9 w-px bg-[#e5e0d4]" />

            <div>
              <p className="font-serif text-xl font-bold text-[#315c36]">
                Authentic
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#77786b]">
                Traditional Taste
              </p>
            </div>

            <div className="h-9 w-px bg-[#e5e0d4]" />

            <div>
              <p className="font-serif text-xl font-bold text-[#315c36]">
                Fresh
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#77786b]">
                Homemade Goodness
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[620px]"
        >
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[48%_48%_25px_25px] bg-[#e9dfc8]">
            <Image
              src="/images/pickle-hero.jpg"
              alt="Traditional Indian homemade mango pickle"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#1c2918]/25 via-transparent to-transparent" />
          </div>

          {/* Floating Label */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-[18%] rounded-2xl border border-[#eee8d9] bg-[#fffdf7] p-4 shadow-xl sm:-left-8 sm:p-5"
          >
            <Leaf size={20} className="text-[#527b42]" />
            <p className="mt-2 font-serif text-lg font-bold text-[#315c36]">
              Pure Taste
            </p>
            <p className="mt-1 text-[10px] text-[#888777]">
              Inspired by tradition
            </p>
          </motion.div>

          {/* Bottom Label */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-5 right-3 rounded-2xl bg-[#315c36] px-5 py-4 text-white shadow-xl sm:right-[-15px] sm:px-7"
          >
            <p className="font-serif text-xl italic">A little jar</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#dce5d2]">
              Full of happiness
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/about" },
  { name: "Our Pickles", href: "/products" },
  { name: "Contact", href: "/contact" },
  { name: "Store", href: "/store" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-[#e9e3d5] bg-[#fffdf7]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-bold tracking-tight text-[#315c36] sm:text-3xl">
            Alekya
          </span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#a36b35]">
            Pickles & Homemade Goodness
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium tracking-wide text-[#343c2e] transition-colors duration-300 hover:text-[#a36b35]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#a36b35] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e9e3d5] text-[#315c36] transition-all hover:bg-[#315c36] hover:text-white"
          >
            <ShoppingBag size={18} strokeWidth={1.7} />
          </Link>

          <Link
            href="/products"
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-[#315c36] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#a36b35] sm:flex"
          >
            Shop Now
            <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e9e3d5] text-[#315c36] md:hidden"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#e9e3d5] bg-[#fffdf7] md:hidden"
          >
            <div className="flex flex-col px-6 py-5">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex cursor-pointer items-center justify-between border-b border-[#e9e3d5] py-4 text-sm font-medium text-[#343c2e] transition-colors hover:text-[#a36b35]"
                  >
                    {link.name}
                    <ArrowUpRight size={16} />
                  </Link>
                </motion.div>
              ))}

              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#315c36] px-5 py-3.5 text-sm font-semibold text-white"
              >
                Shop Now
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

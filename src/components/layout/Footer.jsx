"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Mail, Heart, Leaf } from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/about" },
  { name: "Our Pickles", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const productLinks = [
  { name: "Mango Pickle", href: "/products" },
  { name: "Lemon Pickle", href: "/products" },
  { name: "Tomato Pickle", href: "/products" },
  { name: "Special Pickles", href: "/products" },
];

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://instagram.com",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://facebook.com",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "https://youtube.com",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#209640] text-[#fffdf7]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/5" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 border-b border-white/15 py-16 md:grid-cols-2 md:items-center lg:py-20"
        >
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d5a36c]">
              Stay Connected
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              A Little Taste of
              <br />
              <span className="italic text-[#d5a36c]">Happiness!</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
              Stay connected with Alekya Pickles for delicious updates, new
              flavours and special offers.
            </p>
          </div>

          <div className="w-full">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="h-14 min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-6 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#d5a36c]"
              />

              <button
                type="submit"
                className="flex h-14 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#d5a36c] px-7 text-xs font-semibold uppercase tracking-wider text-[#243e2b] transition-all hover:bg-[#fffdf7]"
              >
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="mt-3 text-[10px] text-white/40">
              Subscribe for updates from Alekya Pickles.
            </p>
          </div>
        </motion.div>

        {/* Main Footer */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col">
              <span className="font-serif text-4xl font-bold tracking-tight text-white">
                Alekya
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#d5a36c]">
                Pickles & Homemade Goodness
              </span>
            </Link>

            <p className="mt-7 max-w-xs text-sm leading-7 text-white/55">
              Bringing the authentic taste of Indian tradition to your table,
              one delicious jar at a time.
            </p>

            {/* Social Media - React Icons */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-[#d5a36c] hover:bg-[#d5a36c] hover:text-[#243e2b]"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl text-white">Quick Links</h3>

            <div className="mt-7 flex flex-col gap-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit cursor-pointer items-center gap-2 text-sm text-white/55 transition-colors hover:text-[#d5a36c]"
                >
                  <span className="h-px w-0 bg-[#d5a36c] transition-all duration-300 group-hover:w-4" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-serif text-xl text-white">Our Products</h3>

            <div className="mt-7 flex flex-col gap-4">
              {productLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit cursor-pointer items-center gap-2 text-sm text-white/55 transition-colors hover:text-[#d5a36c]"
                >
                  <span className="h-px w-0 bg-[#d5a36c] transition-all duration-300 group-hover:w-4" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl text-white">Get In Touch</h3>

            <div className="mt-7 flex flex-col gap-6">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#d5a36c]" />
                <p className="text-sm leading-7 text-white/55">
                  Add your business address here.
                </p>
              </div>

              <a
                href="tel:+910000000000"
                className="flex cursor-pointer items-center gap-3 text-sm text-white/55 transition-colors hover:text-[#d5a36c]"
              >
                <Phone size={17} className="text-[#d5a36c]" />
                +91 XXXXX XXXXX
              </a>

              <a
                href="mailto:hello@alekyapickles.com"
                className="flex cursor-pointer items-center gap-3 text-sm text-white/55 transition-colors hover:text-[#d5a36c]"
              >
                <Mail size={17} className="text-[#d5a36c]" />
                hello@alekyapickles.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/15 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Alekya Pickles. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-white/45">
            <Link
              href="/privacy-policy"
              className="cursor-pointer transition-colors hover:text-[#d5a36c]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="cursor-pointer transition-colors hover:text-[#d5a36c]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="flex items-center gap-1 text-xs text-white/45">
            Made with
            <Heart size={12} className="fill-[#d5a36c] text-[#d5a36c]" />
            and
            <Leaf size={12} className="text-[#d5a36c]" />
          </p>
        </div>
      </div>
    </footer>
  );
}

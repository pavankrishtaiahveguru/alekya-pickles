"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, Heart, CookingPot } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Authentic Flavours",
    description:
      "Inspired by traditional Indian pickle recipes and rich regional flavours.",
  },
  {
    icon: Heart,
    title: "Made With Love",
    description:
      "Every jar reflects our passion for bringing homemade goodness to your table.",
  },
  {
    icon: CookingPot,
    title: "Traditional Goodness",
    description:
      "Celebrating the timeless art of Indian pickling and its wonderful flavours.",
  },
];

export default function About() {
  return (
    <section className="relative overflow-hidden bg-[#f8f6ee] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
            A Little About Us
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#263e2b] sm:text-5xl md:text-6xl">
            Tradition in Every Jar,
            <br />
            <span className="italic text-[#a36b35]">Love in Every Bite.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[570px] text-sm leading-8 text-[#77786b]">
            More than just pickles, we bring you the warmth of homemade food and
            the timeless flavours of Indian tradition.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto w-full max-w-[570px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-[#e8dfca]">
              <Image
                src="/images/about-pickles.jpg"
                alt="Traditional Indian homemade pickles"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Floating Image */}
            <div className="absolute -bottom-7 -right-3 w-[46%] overflow-hidden rounded-2xl border-[6px] border-[#f8f6ee] shadow-xl sm:-right-8">
              <div className="relative aspect-square bg-[#e8dfca]">
                <Image
                  src="/images/pickle-closeup.jpg"
                  alt="Colourful Indian pickle with traditional spices"
                  fill
                  sizes="(max-width: 768px) 46vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Decorative Label */}
            <div className="absolute -left-3 top-12 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#315c36] text-center text-white shadow-lg sm:-left-8 sm:h-28 sm:w-28">
              <Leaf size={20} />
              <span className="mt-2 text-[9px] font-semibold uppercase tracking-widest">
                Made With
              </span>
              <span className="font-serif text-lg italic">Love</span>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="pt-6 lg:pt-0"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              Our Story
            </span>

            <h3 className="mt-5 max-w-[550px] font-serif text-4xl leading-[1.15] text-[#263e2b] sm:text-5xl">
              Bringing the Taste of Home to Your Table.
            </h3>

            <p className="mt-7 text-sm leading-8 text-[#77786b]">
              At Alekya Pickles, we believe that some flavours never go out of
              style. The aroma of freshly prepared spices, the richness of
              traditional recipes and the joy of sharing a delicious homemade
              meal inspire everything we do.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#77786b]">
              Our passion is to celebrate the beautiful tradition of Indian
              pickles and bring those familiar, comforting flavours closer to
              your everyday meals.
            </p>

            {/* Features */}
            <div className="mt-9 space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e8eddf] text-[#315c36]">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h4 className="font-serif text-xl text-[#315c36]">
                        {feature.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-[#888777]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="group mt-10 inline-flex cursor-pointer items-center gap-3 border-b border-[#315c36] pb-2 text-xs font-semibold uppercase tracking-widest text-[#315c36] transition-colors hover:border-[#a36b35] hover:text-[#a36b35]"
            >
              Discover Our Story
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

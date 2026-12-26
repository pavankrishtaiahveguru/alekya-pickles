"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Heart,
  CookingPot,
  Sprout,
  Sparkles,
  HandHeart,
} from "lucide-react";

const values = [
  {
    icon: Leaf,
    number: "01",
    title: "Authentic Flavours",
    description:
      "Inspired by the beautiful diversity of Indian cuisine and traditional pickle recipes.",
  },
  {
    icon: Heart,
    number: "02",
    title: "Made With Love",
    description:
      "We believe good food brings people together, creating memories around every meal.",
  },
  {
    icon: CookingPot,
    number: "03",
    title: "Traditional Goodness",
    description:
      "Celebrating the timeless art of pickling and the flavours that make every meal special.",
  },
  {
    icon: Sprout,
    number: "04",
    title: "Quality First",
    description:
      "We value thoughtful preparation and attention to detail in everything we create.",
  },
];

const highlights = [
  {
    icon: Leaf,
    title: "Rich Indian Flavours",
    description:
      "Discover the delicious taste of traditional Indian pickle varieties.",
  },
  {
    icon: HandHeart,
    title: "A Personal Touch",
    description:
      "A brand built around the warmth and happiness of sharing good food.",
  },
  {
    icon: Sparkles,
    title: "Made for Every Meal",
    description:
      "A delicious companion to everyday meals, family gatherings and celebrations.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#fffdf7]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f8f6ee] px-5 pb-20 pt-40 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">

        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#e8eddc] opacity-60 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-[1440px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4d2] bg-white px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#527b42]">
            <Leaf size={14} />
            Discover Alekya Pickles
          </span>

          <h1 className="mt-8 font-serif text-5xl leading-[1.1] text-[#263e2b] sm:text-6xl md:text-7xl lg:text-8xl">
            A Story of Taste,
            <br />
            <span className="italic text-[#a36b35]">
              Tradition & Love.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-[620px] text-sm leading-8 text-[#77786b] sm:text-base">
            Every delicious flavour has a story. At Alekya Pickles,
            we're inspired by the timeless tradition of Indian pickles
            and the happiness that homemade flavours bring to every table.
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[580px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl bg-[#e8dfca]">
              <Image
                src="/images/about-pickles.jpg"
                alt="Traditional Indian pickle jars"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-7 -right-3 w-[45%] overflow-hidden rounded-2xl border-[6px] border-[#fffdf7] shadow-xl sm:-right-8">
              <div className="relative aspect-square bg-[#e8dfca]">
                <Image
                  src="/images/pickle-closeup.jpg"
                  alt="Traditional Indian pickle with spices"
                  fill
                  sizes="(max-width: 768px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -left-3 top-12 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#315c36] text-center text-white shadow-xl sm:-left-8 sm:h-28 sm:w-28">
              <Heart size={20} />
              <span className="mt-2 text-[9px] font-semibold uppercase tracking-widest">
                Made With
              </span>
              <span className="font-serif text-lg italic">
                Love
              </span>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="pt-8 lg:pt-0"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              Who We Are
            </span>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#263e2b] sm:text-5xl lg:text-6xl">
              Bringing the Taste of Home to Your Table.
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#77786b]">
              Indian pickles are more than just a side dish. They are
              a celebration of flavours, family traditions and memories
              passed down through generations.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#77786b]">
              At Alekya Pickles, we celebrate this beautiful food
              tradition. Our passion is to bring delicious pickle
              varieties closer to people who appreciate the richness
              of Indian flavours.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#77786b]">
              From the familiar taste of mango pickle to the distinctive
              flavours of other traditional varieties, we want every
              jar to bring a little more happiness to your everyday meals.
            </p>

            <Link
              href="/products"
              className="group mt-9 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#315c36] px-7 py-4 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#a36b35]"
            >
              Explore Our Products
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="relative overflow-hidden bg-[#315c36] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-32 -bottom-32 h-[400px] w-[400px] rounded-full border border-white/10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-[1000px] text-center"
        >
          <Leaf size={30} className="mx-auto text-[#d5a36c]" />

          <span className="mt-7 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d5a36c]">
            Our Philosophy
          </span>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
            Good Food Creates
            <br />
            <span className="italic text-[#d5a36c]">
              Beautiful Memories.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-[650px] text-sm leading-8 text-white/65">
            We believe the best flavours are the ones we remember.
            The ones that remind us of home, family meals and the joy
            of sharing something delicious with the people we love.
          </p>
        </motion.div>
      </section>

      {/* Our Values */}
      <section className="bg-[#f8f6ee] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-[650px] text-center"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              What We Believe In
            </span>

            <h2 className="mt-5 font-serif text-4xl text-[#263e2b] sm:text-5xl">
              The Values Behind Every Jar
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#77786b]">
              Everything we do is inspired by our love for food,
              tradition and the flavours that bring people together.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group rounded-2xl border border-[#e7e3d7] bg-[#fffdf7] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#cbd6c0] hover:shadow-xl hover:shadow-[#263e2b]/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf0e4] text-[#315c36] transition-colors group-hover:bg-[#315c36] group-hover:text-white">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>

                    <span className="font-serif text-xl text-[#c5b99f]">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-[#263e2b]">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-xs leading-7 text-[#888777]">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              The Alekya Experience
            </span>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#263e2b] sm:text-5xl">
              More Than a Pickle.
              <br />
              <span className="italic text-[#a36b35]">
                It's a Feeling.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#77786b]">
              We want every experience with Alekya Pickles to remind
              you of the joy of authentic Indian food. It's about
              celebrating familiar flavours and making everyday
              meals more memorable.
            </p>

            <div className="mt-10 space-y-7">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf0e4] text-[#315c36]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-serif text-xl text-[#315c36]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-7 text-[#888777]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#e8dfca]">
              <Image
                src="/images/about-tradition.jpg"
                alt="Indian traditional food and pickle preparation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-7 -left-3 rounded-2xl bg-[#d5a36c] p-6 text-[#263e2b] shadow-xl sm:-left-7 sm:p-8">
              <Heart size={23} />
              <p className="mt-3 font-serif text-2xl italic">
                Made for
              </p>
              <p className="font-serif text-2xl italic">
                food lovers.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="bg-[#f8f6ee] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-[950px] text-center"
        >
          <HandHeart size={32} className="mx-auto text-[#a36b35]" />

          <span className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
            Our Promise
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#263e2b] sm:text-5xl md:text-6xl">
            Bringing a Little
            <br />
            <span className="italic text-[#a36b35]">
              Happiness to Every Meal.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-[650px] text-sm leading-8 text-[#77786b]">
            Our promise is to celebrate the flavours you love and
            create experiences worth sharing. Thank you for being
            part of the Alekya Pickles journey.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-3xl bg-[#315c36] px-7 py-16 text-center sm:px-12 lg:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d5a36c]">
              Taste the Tradition
            </span>

            <h2 className="mx-auto mt-5 max-w-[750px] font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Bring Home the Flavours You Love.
            </h2>

            <p className="mx-auto mt-5 max-w-[550px] text-sm leading-7 text-white/65">
              Explore our pickle collection and discover flavours
              that make every meal special.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="group flex cursor-pointer items-center gap-3 rounded-full bg-[#fffdf7] px-8 py-4 text-xs font-semibold text-[#315c36] transition-all hover:bg-[#d5a36c]"
              >
                Explore Our Pickles
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="flex cursor-pointer items-center gap-3 rounded-full border border-white/30 px-8 py-4 text-xs font-semibold text-white transition-all hover:bg-white hover:text-[#315c36]"
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
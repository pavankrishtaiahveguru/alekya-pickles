"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Instagram,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Have questions? We'd love to hear from you.",
    value: "+91 XXXXX XXXXX",
    href: "tel:+910000000000",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your queries anytime.",
    value: "hello@alekyapickles.com",
    href: "mailto:hello@alekyapickles.com",
  },
  {
    icon: MapPin,
    title: "Our Location",
    description: "We'd love to connect with you.",
    value: "Add your business address",
    href: "#location",
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "We're happy to assist you.",
    value: "Monday – Saturday, 9 AM – 6 PM",
    href: null,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    const whatsappNumber = "910000000000";

    const message = `
Hello Alekya Pickles!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setIsSubmitting(false);
  };

  return (
    <main className="overflow-hidden bg-[#fffdf7]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f8f6ee] px-5 pb-20 pt-40 sm:px-8 lg:px-12 lg:pb-28 lg:pt-48">

        <div className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-[#e8eddc] opacity-60 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-[1440px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dce4d2] bg-white px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#527b42]">
            <MessageCircle size={14} />
            We'd Love To Hear From You
          </span>

          <h1 className="mt-8 font-serif text-5xl leading-[1.1] text-[#263e2b] sm:text-6xl md:text-7xl lg:text-8xl">
            Let's Start a
            <br />
            <span className="italic text-[#a36b35]">Conversation.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[570px] text-sm leading-8 text-[#77786b] sm:text-base">
            Have a question about our pickles, need help with an order,
            or simply want to say hello? We're always happy to connect.
          </p>
        </motion.div>
      </section>

      {/* Contact Information */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-12 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              Get In Touch
            </span>

            <h2 className="mt-4 font-serif text-4xl text-[#263e2b] sm:text-5xl">
              We'd Love to Connect
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              const content = (
                <div className="h-full rounded-2xl border border-[#eae6d9] bg-[#fffdf7] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#c7d2bb] hover:shadow-xl hover:shadow-[#263e2b]/5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#edf1e6] text-[#315c36]">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-6 font-serif text-xl text-[#263e2b]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#888777]">
                    {item.description}
                  </p>

                  <p className="mt-5 break-words text-sm font-semibold text-[#a36b35]">
                    {item.value}
                  </p>
                </div>
              );

              return item.href ? (
                <motion.a
                  key={item.title}
                  href={item.href}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="block h-full cursor-pointer"
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="h-full"
                >
                  {content}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-[#f8f6ee] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-2 lg:gap-24">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              Send Us A Message
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#263e2b] sm:text-5xl lg:text-6xl">
              Every Great
              <br />
              Connection Starts
              <br />
              <span className="italic text-[#a36b35]">
                With Hello.
              </span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#77786b]">
              Whether you're curious about our flavours, interested in
              placing an order, or looking to work with us, drop us a
              message. We'll be happy to help.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#315c36] text-white">
                <MessageCircle size={20} />
              </div>

              <div>
                <p className="text-xs text-[#888777]">
                  Prefer a quick conversation?
                </p>
                <p className="mt-1 font-serif text-xl text-[#315c36]">
                  Connect with us today.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-fit cursor-pointer items-center gap-3 rounded-full bg-[#315c36] px-7 py-4 text-xs font-semibold text-white transition-all hover:bg-[#a36b35]"
            >
              <FaWhatsapp size={19} />
              Chat on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-[#eae6d9] bg-[#fffdf7] p-6 shadow-xl shadow-[#263e2b]/5 sm:p-10"
          >
            <h3 className="font-serif text-3xl text-[#263e2b]">
              Send a Message
            </h3>

            <p className="mt-3 text-xs leading-6 text-[#888777]">
              Fill in the details below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#315c36]">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="h-13 w-full rounded-xl border border-[#e6e2d7] bg-[#fffdf7] px-4 text-sm text-[#263e2b] outline-none transition-colors placeholder:text-[#aaa99c] focus:border-[#315c36]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#315c36]">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="h-13 w-full rounded-xl border border-[#e6e2d7] bg-[#fffdf7] px-4 text-sm text-[#263e2b] outline-none transition-colors placeholder:text-[#aaa99c] focus:border-[#315c36]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#315c36]">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="h-13 w-full rounded-xl border border-[#e6e2d7] bg-[#fffdf7] px-4 text-sm text-[#263e2b] outline-none transition-colors placeholder:text-[#aaa99c] focus:border-[#315c36]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#315c36]">
                    Subject *
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="h-13 w-full cursor-pointer rounded-xl border border-[#e6e2d7] bg-[#fffdf7] px-4 text-sm text-[#263e2b] outline-none focus:border-[#315c36]"
                  >
                    <option value="">Select a subject</option>
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="Order Enquiry">Order Enquiry</option>
                    <option value="Bulk Orders">Bulk Orders</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#315c36]">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-xl border border-[#e6e2d7] bg-[#fffdf7] p-4 text-sm text-[#263e2b] outline-none transition-colors placeholder:text-[#aaa99c] focus:border-[#315c36]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#315c36] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#a36b35] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-[10px] text-[#999789]">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-10 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a36b35]">
              Find Us
            </span>

            <h2 className="mt-4 font-serif text-4xl text-[#263e2b] sm:text-5xl">
              Come Say Hello
            </h2>

            <p className="mt-4 text-sm text-[#888777]">
              We'd love to connect with you.
            </p>
          </div>

          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl border border-[#eae6d9] bg-[#f1efe5]">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute left-[10%] top-0 h-full w-px bg-[#c8c9b6]" />
              <div className="absolute left-[35%] top-0 h-full w-px bg-[#c8c9b6]" />
              <div className="absolute left-[65%] top-0 h-full w-px bg-[#c8c9b6]" />
              <div className="absolute left-[90%] top-0 h-full w-px bg-[#c8c9b6]" />
              <div className="absolute left-0 top-[25%] h-px w-full bg-[#c8c9b6]" />
              <div className="absolute left-0 top-[50%] h-px w-full bg-[#c8c9b6]" />
              <div className="absolute left-0 top-[75%] h-px w-full bg-[#c8c9b6]" />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#315c36] text-white shadow-xl">
                <MapPin size={28} />
              </div>

              <h3 className="mt-5 font-serif text-2xl text-[#263e2b]">
                Alekya Pickles
              </h3>

              <p className="mt-2 text-sm text-[#77786b]">
                Add your business location to display the map.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-7 rounded-3xl bg-[#315c36] px-7 py-12 text-center sm:px-12 lg:flex-row lg:text-left">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d5a36c]">
              A Taste Worth Sharing
            </span>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
              Ready to Explore Our Delicious Pickles?
            </h2>
          </div>

          <Link
            href="/products"
            className="group flex shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#fffdf7] px-8 py-4 text-xs font-semibold text-[#315c36] transition-all hover:bg-[#d5a36c]"
          >
            Explore Products
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

    </main>
  );
}
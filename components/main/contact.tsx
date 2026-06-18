"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    const mailtoLink = `mailto:05alice12jane@gmail.com?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      window.location.href = mailtoLink;
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 500);
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-10 sm:py-14 md:py-18 lg:py-22 xl:py-26 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 w-full scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center">
      <motion.h1
        initial="hidden"
        whileInView="visible"
        variants={slideInFromLeft(0.3)}
        className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10 text-center"
      >
        Contact Me
      </motion.h1>

      <motion.form
        initial="hidden"
        whileInView="visible"
        variants={slideInFromRight(0.3)}
        onSubmit={handleSubmit}
        className="w-full max-w-[600px] flex flex-col gap-4 sm:gap-5 md:gap-6"
      >
        <input
          type="email"
          name="to"
          placeholder="To"
          value="05alice12jane@gmail.com"
          readOnly
          className="bg-[#0d0d1a] border border-[#7042f88b] text-gray-400 rounded-lg px-4 sm:px-5 md:px-6 py-3 sm:py-4 md:py-5 outline-none cursor-not-allowed text-sm sm:text-base md:text-lg"
        />
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="bg-[#0d0d1a] border border-[#7042f88b] text-gray-200 rounded-lg px-4 sm:px-5 md:px-6 py-3 sm:py-4 md:py-5 outline-none focus:border-purple-500 transition placeholder-gray-500 text-sm sm:text-base md:text-lg"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="bg-[#0d0d1a] border border-[#7042f88b] text-gray-200 rounded-lg px-4 sm:px-5 md:px-6 py-3 sm:py-4 md:py-5 outline-none focus:border-purple-500 transition placeholder-gray-500 text-sm sm:text-base md:text-lg"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          className="bg-[#0d0d1a] border border-[#7042f88b] text-gray-200 rounded-lg px-4 sm:px-5 md:px-6 py-3 sm:py-4 md:py-5 outline-none focus:border-purple-500 transition placeholder-gray-500 resize-none text-sm sm:text-base md:text-lg min-h-[120px] sm:min-h-[140px] md:min-h-[160px]"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="button-primary text-white py-3 sm:py-4 md:py-5 rounded-lg cursor-pointer disabled:opacity-50 transition text-sm sm:text-base md:text-lg font-medium touch-manipulation active:scale-95 w-full"
        >
          {status === "sending" ? "Opening Email..." : "Send Message"}
        </button>

        {status === "sent" && (
          <div className="text-center bg-green-900/20 border border-green-500/30 rounded-lg p-4">
            <p className="text-green-400 text-sm sm:text-base font-medium">✓ Email client opened!</p>
            <p className="text-gray-300 text-xs sm:text-sm">
              If it didn't open, please try again or use your email client directly.
            </p>
          </div>
        )}
      </motion.form>
      </div>
    </section>
  );
};

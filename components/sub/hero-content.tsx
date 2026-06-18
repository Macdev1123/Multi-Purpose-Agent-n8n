"use client";

import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const HeroContent = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex flex-col items-center justify-center w-full z-[10] py-8 md:py-20 px-4 min-h-screen relative">
        <div className="relative z-10 flex flex-col items-center text-center max-w-[900px] space-y-4 md:space-y-8 w-full">
          <div className="space-y-1 md:space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight px-2">
              I am{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                Alice Jane
              </span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-medium text-gray-200 px-2">
              Senior Software Engineer
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center w-full z-[10] py-8 md:py-20 px-4 min-h-screen relative"
    >
      {/* Background Image - Mobile optimized positioning */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="absolute top-[80px] md:top-[120px] left-1/2 transform -translate-x-1/2 opacity-30 md:opacity-50 z-0"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={600}
          width={600}
          loading="eager"
          priority
          className="w-full h-auto max-w-[280px] sm:max-w-[350px] md:max-w-[500px] opacity-30"
        />
      </motion.div>

      {/* Content Overlay - Mobile optimized */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[900px] space-y-4 md:space-y-8 w-full">
        {/* Main Title - Mobile responsive */}
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="space-y-1 md:space-y-4"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight px-2">
            I am{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Alice Jane
            </span>
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-medium text-gray-200 px-2">
            Senior Software Engineer
          </h2>
        </motion.div>

        {/* CV Buttons - Mobile optimized */}
        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col gap-3 w-full max-w-[300px] sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 relative z-[100]"
        >
          <motion.div variants={slideInFromLeft(1)} className="relative z-[100]">
            <a
              href="https://drive.google.com/uc?export=download&id=1FOfDQgewsIt3m-hOcQT8Ad-j9bWOVQbN"
              download
              className="py-3 px-4 sm:px-6 bg-gradient-to-r from-purple-400/60 to-purple-600/60 backdrop-blur-sm text-white cursor-pointer rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg w-full sm:w-[250px] hover:from-purple-300/70 hover:to-purple-500/70 transition-all duration-300 shadow-lg touch-manipulation relative z-[100]"
              role="button"
              aria-label="Download CV"
            >
              <ArrowDownTrayIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              Download CV
            </a>
          </motion.div>
          
          <motion.div variants={slideInFromLeft(1.2)} className="relative z-[100]">
            <a
              href="https://drive.google.com/file/d/1FOfDQgewsIt3m-hOcQT8Ad-j9bWOVQbN/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 sm:px-6 bg-gradient-to-r from-cyan-400/60 to-cyan-600/60 backdrop-blur-sm text-white cursor-pointer rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg w-full sm:w-[250px] hover:from-cyan-300/70 hover:to-cyan-500/70 transition-all duration-300 shadow-lg touch-manipulation relative z-[100]"
              role="button"
              aria-label="Open CV in new tab"
            >
              <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              Open CV
            </a>
          </motion.div>
        </motion.div>

        {/* Bio Text - Mobile optimized */}
        <motion.div
          variants={slideInFromLeft(0.8)}
          className="space-y-3 md:space-y-6 text-center max-w-[700px] px-4"
        >
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
            I am a Senior Software Engineer with 5+ years of experience building scalable software platforms, distributed systems, and AI-powered applications.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
            My expertise spans backend engineering, cloud infrastructure, microservices, and modern web technologies. I have worked across fintech, SaaS, enterprise, and AI-driven products, delivering reliable solutions that support real-world business operations at scale.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
            Passionate about software architecture, performance optimization, and emerging AI technologies, I enjoy transforming complex ideas into production-ready systems that create measurable value.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

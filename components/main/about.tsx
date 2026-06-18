"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const About = () => {
  return (
    <section
      id="about-me"
      className="flex flex-col items-center justify-center py-10 sm:py-14 md:py-18 lg:py-22 xl:py-26 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-[1200px] mx-auto w-full">
      <motion.h1
        initial="hidden"
        whileInView="visible"
        variants={slideInFromLeft(0.3)}
        className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10 text-center"
      >
        About Me
      </motion.h1>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-16 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 sm:gap-5 md:gap-6 text-base sm:text-lg md:text-xl text-gray-300 lg:w-1/2 text-center lg:text-left"
        >
          <p>
            I'm a software engineer passionate about building scalable applications and solving complex technical challenges.
          </p>
          <p>
            Over the past 5+ years, I've designed and developed cloud-native platforms, distributed systems, and modern web applications across fintech, enterprise, SaaS, and AI domains. My experience covers the full software lifecycle—from architecture and backend services to infrastructure, deployment, and user-facing products.
          </p>
          <p>
            I specialize in technologies such as Go, Python, Java, Node.js, Kubernetes, PostgreSQL, Kafka, and cloud platforms. Whether building microservices, optimizing system performance, integrating AI capabilities, or developing modern web experiences, my focus remains the same: creating reliable, maintainable, and impactful software.
          </p>
          <p>
            I believe great engineering combines technical excellence, continuous learning, and strong collaboration to deliver products that genuinely improve how people work and interact with technology.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideInFromRight(0.5)}
          className="lg:w-1/2 flex flex-col gap-4 w-full"
        >
          <div className="bg-[#0d0d1a] border border-[#7042f88b] rounded-lg p-3 sm:p-4 md:p-5 lg:p-6">
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white mb-2 sm:mb-3 md:mb-4 text-center lg:text-left">Quick Facts</h3>
            <ul className="text-gray-300 space-y-1.5 sm:space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base lg:text-lg">
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">🎯</span>
                <span><strong className="text-white">Focus:</strong> Building scalable software platforms and distributed systems</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">💼</span>
                <span><strong className="text-white">Experience:</strong> 5+ years of professional software engineering experience</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">💻</span>
                <span><strong className="text-white">Core Technologies:</strong> Go, Python, Java, Node.js, TypeScript</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">🎨</span>
                <span><strong className="text-white">Expertise:</strong> Microservices, Cloud Architecture, System Design</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">🚀</span>
                <span><strong className="text-white">Highlight:</strong> Delivered enterprise and AI-powered solutions used by thousands of users</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">🤖</span>
                <span><strong className="text-white">AI & Innovation:</strong> LLMs, RAG Pipelines, Automation, Intelligent Workflows</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">📶</span>
                <span><strong className="text-white">Infrastructure:</strong> Kubernetes, Docker, Kafka, PostgreSQL, AWS</span>
              </li>
              <li className="flex items-start gap-2 leading-relaxed">
                <span className="text-sm sm:text-base flex-shrink-0">🤝</span>
                <span><strong className="text-white">Mindset:</strong> Performance-driven, collaborative, and solution-focused</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  );
};
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const animationDelay = 0.1;

  // Check if src is a full URL (starts with http) or a local path
  const imageSrc = src.startsWith('http') ? src : `/skills/${src}`;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
      className="relative group cursor-pointer flex flex-col items-center justify-center gap-1 min-w-[70px] max-w-[90px] sm:min-w-[80px] sm:max-w-[100px] md:min-w-0 md:max-w-none"
    >
      <Image 
        src={imageSrc} 
        width={width} 
        height={height} 
        alt={name}
        className="transition-transform duration-300 group-hover:scale-110 w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 lg:w-18 lg:h-18 xl:w-20 xl:h-20"
      />
      
      {/* Skill name below icon on mobile, tooltip on desktop */}
      <div className="block md:hidden text-white text-[10px] sm:text-xs font-medium text-center leading-tight max-w-full px-1">
        {name}
      </div>
      
      {/* Tooltip for desktop only */}
      <div className="hidden md:block absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-10 shadow-lg">
        {name}
        {/* Arrow */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </motion.div>
  );
};

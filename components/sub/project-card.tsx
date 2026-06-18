"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
  className?: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  className = "",
}: ProjectCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className={`group relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${className}`}
    >
      <div className="flex flex-col lg:flex-row h-full min-h-[400px] sm:min-h-[450px] md:min-h-[500px]">
        {/* Image Container */}
        <div className="relative w-full lg:w-1/2 h-48 sm:h-56 md:h-64 lg:h-auto overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          <Image
            src={src}
            alt={title}
            fill
            className={`object-cover group-hover:scale-110 transition-transform duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Content Container */}
        <div className="relative p-4 sm:p-6 md:p-8 lg:w-1/2 flex flex-col justify-center">
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3 sm:mb-4 md:mb-5 group-hover:text-purple-400 transition-colors">
            {title}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed line-clamp-4 lg:line-clamp-none mb-4 sm:mb-5 md:mb-6">
            {description}
          </p>
          
          {/* Hover indicator */}
          <div className="flex items-center text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-sm sm:text-base md:text-lg font-medium">View Project</span>
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ml-2 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

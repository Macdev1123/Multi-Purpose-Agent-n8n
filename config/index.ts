import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Alice Jane | Full-Stack Engineer Portfolio",
  description: "Experienced full-stack engineer specializing in React, Next.js, Node.js, and TypeScript. View my portfolio featuring production applications like Havenly, SmartBite, and STARS of Boston.",
  keywords: [
    "full stack engineer", "react engineer", "nextjs engineer", "typescript engineer",
    "web engineer portfolio", "javascript engineer", "node.js engineer",
    "frontend engineer", "backend engineer", "Alice Jane",
    "react", "nextjs", "typescript", "javascript", "node.js", "express.js",
    "postgresql", "mongodb", "tailwindcss", "framer-motion",
    "web development", "software engineer", "boston engineer"
  ] as Array<string>,
  authors: {
    name: "Alice Jane",
    url: "https://github.com/heislypark",
  },
  openGraph: {
    title: "Alice Jane | Full-Stack Engineer",
    description: "Experienced full-stack engineer with 5+ years building scalable web applications. Specializing in React, Next.js, and Node.js.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alice Jane | Full-Stack Engineer",
    description: "Experienced full-stack engineer with 5+ years building scalable web applications.",
  },
} as const;

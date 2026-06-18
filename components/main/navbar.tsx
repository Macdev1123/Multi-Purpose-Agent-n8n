'use client';
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import { LINKS, NAV_LINKS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about-me', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      // Check if we're at the bottom of the page (contact section)
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
        setActiveSection("#contact");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }

      // Set home as active when at top
      if (window.scrollY < 100) {
        setActiveSection("#");
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (link: string) => activeSection === link;

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden md:block w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-[100] px-10">
        <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
          <Link href="#about-me" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Logo"
              width={70}
              height={70}
              loading="eager"
              draggable={false}
              className="cursor-pointer"
            />
            <div className="font-bold ml-[10px] text-gray-300">Alice Jane</div>
          </Link>

          <div className="w-[500px] h-full flex items-center justify-between mr-20">
            <div className="flex items-center justify-between w-full h-auto border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.title}
                  href={link.link}
                  className={`cursor-pointer transition ${
                    isActive(link.link) 
                      ? 'text-[rgb(112,66,248)] font-semibold' 
                      : 'hover:text-[rgb(112,66,248)]'
                  }`}
                >
                  {link.title}
                </Link>
              ))}
              <Link
                href={LINKS.contact}
                className={`cursor-pointer transition ${
                  isActive(LINKS.contact) 
                    ? 'text-[rgb(112,66,248)] font-semibold' 
                    : 'hover:text-[rgb(112,66,248)]'
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar - Completely Different Style */}
      <div className="md:hidden">
        {/* Top Bar - Only covers top area */}
        <div className="fixed top-0 left-0 right-0 z-[50] bg-gradient-to-r from-purple-900/95 via-blue-900/95 to-purple-900/95 backdrop-blur-lg border-b border-purple-500/30 shadow-lg">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Logo */}
            <Link href="#about-me" className="flex items-center gap-2" onClick={closeMobileMenu}>
              <Image
                src="/logo.png"
                alt="Logo"
                width={40}
                height={40}
                loading="eager"
                draggable={false}
                className="cursor-pointer rounded-lg"
              />
              <span className="text-white font-bold text-lg">AJ</span>
            </Link>

            {/* Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className="relative w-10 h-10 flex items-center justify-center rounded-full bg-purple-600/30 border border-purple-400/50 hover:bg-purple-600/50 transition-all z-[60]"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1">
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel - Separate fixed positioning */}
        <div className={`fixed top-0 left-0 right-0 transform transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-y-0 opacity-100 visible z-[200]' : '-translate-y-full opacity-0 invisible z-[-1]'}`}>
          <div className="bg-gradient-to-b from-gray-900/98 via-purple-900/98 to-gray-900/98 backdrop-blur-xl border-b border-purple-500/20 shadow-2xl pt-16">
            {/* Navigation Grid */}
            <div className="grid grid-cols-2 gap-3 p-4">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.title}
                  href={link.link}
                  onClick={closeMobileMenu}
                  className={`group relative overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:scale-105 active:scale-95 ${
                    isActive(link.link)
                      ? 'bg-gradient-to-br from-purple-600/60 to-blue-600/60 border-purple-400/80'
                      : 'bg-gradient-to-br from-purple-600/30 to-blue-600/30 border-purple-400/40 hover:from-purple-600/50 hover:to-blue-600/50'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative z-10 text-center">
                    <div className={`font-semibold text-sm ${isActive(link.link) ? 'text-white' : 'text-white'}`}>
                      {link.title}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/10 to-purple-600/0 group-hover:via-purple-600/20 transition-all duration-300"></div>
                </Link>
              ))}
              
              {/* Contact Button - Same Width as Others */}
              <Link
                href={LINKS.contact}
                onClick={closeMobileMenu}
                className={`group relative overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:scale-105 active:scale-95 ${
                  isActive(LINKS.contact)
                    ? 'bg-gradient-to-br from-purple-600/60 to-pink-600/60 border-purple-400/80'
                    : 'bg-gradient-to-br from-purple-600/30 to-pink-600/30 border-purple-400/40 hover:from-purple-600/50 hover:to-pink-600/50'
                }`}
              >
                <div className="relative z-10 text-center">
                  <div className={`font-semibold text-sm ${isActive(LINKS.contact) ? 'text-white' : 'text-white'}`}>
                    Contact
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/20 to-purple-600/0 group-hover:via-purple-600/30 transition-all duration-300"></div>
              </Link>
            </div>

            {/* Quick Actions */}
            <div className="border-t border-purple-500/20 p-4">
              <div className="flex gap-3">
                <a
                  href="https://drive.google.com/uc?export=download&id=19EaxOq91YSTAeGe04uLZJD9HXJG5D3so"
                  onClick={closeMobileMenu}
                  className="flex-1 bg-gradient-to-r from-green-600/30 to-emerald-600/30 border border-green-400/40 rounded-lg p-3 text-center hover:from-green-600/50 hover:to-emerald-600/50 transition-all active:scale-95"
                >
                  <div className="text-white text-sm font-medium">Download CV</div>
                </a>
                <a
                  href="https://drive.google.com/file/d/19EaxOq91YSTAeGe04uLZJD9HXJG5D3so/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="flex-1 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 border border-blue-400/40 rounded-lg p-3 text-center hover:from-blue-600/50 hover:to-cyan-600/50 transition-all active:scale-95"
                >
                  <div className="text-white text-sm font-medium">Open CV</div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Backdrop */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
            onClick={closeMobileMenu}
          />
        )}
      </div>
    </>
  );
};

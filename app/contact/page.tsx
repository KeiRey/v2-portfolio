"use client";

import React from "react";
import { motion } from "motion/react";
import { FiArrowLeft, FiArrowUpRight, FiMail, FiLinkedin, FiGithub, FiMapPin, FiClock, FiSearch } from "react-icons/fi";
import { triggerCommandPalette } from "@/components/CommandPalette";
import { triggerSidebarMenu } from "@/components/SidebarMenu";
import { SquigglyText } from "@/components/ui/squiggly-text";
import { usePreloader } from "@/components/Preloader";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";

export default function ContactPage() {
  const { navigateTo } = usePreloader();
  const pathname = usePathname();

  // Helper to copy email to clipboard
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("reyyankeimal1@gmail.com");
    alert("Email copied to clipboard!");
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-sans transition-colors duration-500 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-24">
        
        {/* Navigation Header */}
        <header className="w-full flex justify-between items-center py-8 border-b border-foreground/5 mb-16">
          <div
            className="font-mono text-xs md:text-sm tracking-wider uppercase cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => navigateTo('/')}
          >
            © Keimalcase
          </div>
          <nav className="flex items-center gap-3 md:gap-8 font-mono text-xs md:text-sm uppercase tracking-wider">
            <button
              onClick={() => navigateTo('/')}
              className={twMerge(
                "hidden md:flex items-center transition-colors cursor-pointer",
                pathname === '/'
                  ? "text-primary font-medium"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              {pathname === '/' && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
              )}
              Home
            </button>
            <button
              onClick={() => navigateTo('/article')}
              className={twMerge(
                "hidden md:flex items-center transition-colors cursor-pointer",
                pathname === '/article'
                  ? "text-primary font-medium"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              {pathname === '/article' && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
              )}
              Article
            </button>
            <button
              onClick={() => navigateTo('/contact')}
              className={twMerge(
                "hidden md:flex items-center transition-colors cursor-pointer",
                pathname === '/contact'
                  ? "text-primary font-medium"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              {pathname === '/contact' && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
              )}
              Contact
            </button>
            <button
              onClick={triggerCommandPalette}
              className="cursor-target relative px-3 py-1.5 bg-secondary/15 hover:bg-secondary/30 rounded-full flex items-center gap-1.5 border border-foreground/5 hover:scale-105 transition-transform text-foreground focus:outline-none cursor-pointer font-mono text-[10px] uppercase tracking-wider"
              title="Open Command Palette (Cmd+K)"
              data-cursor-text="SEARCH"
            >
              <FiSearch className="text-xs text-foreground/75" />
              <span className="opacity-60 hidden sm:inline">⌘K</span>
            </button>
            <div className="relative w-8 h-8 bg-secondary/15 hover:bg-secondary/30 rounded-full flex items-center justify-center border border-foreground/5 hover:scale-105 transition-transform">
              <ThemeToggle className="w-full h-full flex items-center justify-center text-foreground focus:outline-none cursor-pointer" />
            </div>
            <button
              onClick={triggerSidebarMenu}
              className="flex md:hidden w-8 h-8 bg-secondary/15 hover:bg-secondary/30 rounded-full items-center justify-center border border-foreground/5 hover:scale-105 transition-transform text-foreground focus:outline-none cursor-pointer"
              title="Open Navigation Menu"
              data-cursor-text="MENU"
            >
              <svg width="14" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="16" height="1.5" rx="0.75" fill="currentColor"/>
                <rect y="4.25" width="16" height="1.5" rx="0.75" fill="currentColor"/>
                <rect y="8.5" width="16" height="1.5" rx="0.75" fill="currentColor"/>
              </svg>
            </button>
          </nav>
        </header>

        {/* Squiggly Title Section */}
        <section className="mb-20">
          <div className="max-w-4xl">
            <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-primary block mb-4">
              # Collaboration
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[6rem] font-sans font-light leading-[1.1] md:leading-none tracking-tight">
              Let's build{" "}
              <SquigglyText className="text-primary font-normal" scale={[4, 6]} stepDuration={90}>
                something
              </SquigglyText>{" "}
              <SquigglyText scale={5}>
                together
              </SquigglyText>
            </h1>
          </div>
        </section>

        {/* Contact Links & Details Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-foreground/15 pt-16">
          
          {/* Left Column: Principal Contact Actions */}
          <div className="flex flex-col gap-8">
            <h2 className="font-mono text-sm uppercase tracking-widest text-muted">
              Direct Contact
            </h2>
            
            {/* Email Card */}
            <div 
              onClick={handleCopyEmail}
              className="group border border-foreground/10 hover:border-foreground rounded-2xl p-6 md:p-8 transition-colors duration-500 cursor-pointer flex flex-col justify-between h-48 relative overflow-hidden"
            >
              <div className="flex justify-between items-start">
                <FiMail className="text-2xl md:text-3xl text-muted group-hover:text-primary transition-colors" />
                <span className="text-xs font-mono opacity-50 group-hover:opacity-100 transition-opacity">Copy Email</span>
              </div>
              <div>
                <p className="text-xs md:text-sm uppercase tracking-wider opacity-60 mb-1">Email address</p>
                <p className="text-lg sm:text-xl md:text-2xl font-light text-foreground group-hover:translate-x-1 transition-transform duration-300 break-all">
                  reyyankeimal1@gmail.com
                </p>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a 
              href="https://www.linkedin.com/in/keimalreyyan/"
              target="_blank" 
              rel="noopener noreferrer"
              className="group border border-foreground/10 hover:border-foreground rounded-2xl p-6 md:p-8 transition-colors duration-500 cursor-pointer flex flex-col justify-between h-48"
            >
              <div className="flex justify-between items-start">
                <FiLinkedin className="text-2xl md:text-3xl text-muted group-hover:text-primary transition-colors" />
                <FiArrowUpRight className="text-xl opacity-30 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <div>
                <p className="text-xs md:text-sm uppercase tracking-wider opacity-60 mb-1">Professional network</p>
                <p className="text-lg sm:text-xl md:text-2xl font-light text-foreground group-hover:translate-x-1 transition-transform duration-300 break-all">
                  linkedin/keimalreyyan
                </p>
              </div>
            </a>
          </div>

          {/* Right Column: Other Channels & Meta Info */}
          <div className="flex flex-col gap-8">
            <h2 className="font-mono text-sm uppercase tracking-widest text-muted">
              Other Channels
            </h2>

            {/* GitHub and Meta Details List */}
            <div className="border border-foreground/10 rounded-2xl p-6 md:p-8 flex flex-col gap-6 md:gap-8">
              
              {/* GitHub Row */}
              <a 
                href="https://github.com/keirey"
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row sm:items-center justify-between group py-2 border-b border-foreground/5 gap-2"
              >
                <div className="flex items-center gap-3">
                  <FiGithub className="text-lg md:text-xl text-muted" />
                  <span className="font-light text-base md:text-lg">GitHub Profile</span>
                </div>
                <span className="flex items-center text-xs md:text-sm opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all self-start sm:self-auto">
                  github/keirey <FiArrowUpRight className="ml-1" />
                </span>
              </a>

              {/* Location Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-foreground/5 gap-2">
                <div className="flex items-center gap-3">
                  <FiMapPin className="text-lg md:text-xl text-muted" />
                  <span className="font-light text-base md:text-lg">Location</span>
                </div>
                <span className="text-sm md:text-base opacity-80 self-start sm:self-auto">Jakarta, Indonesia</span>
              </div>

              {/* Timezone Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 gap-2">
                <div className="flex items-center gap-3">
                  <FiClock className="text-lg md:text-xl text-muted" />
                  <span className="font-light text-base md:text-lg">Timezone</span>
                </div>
                <span className="text-sm md:text-base opacity-80 self-start sm:self-auto">GMT+7 (WIB)</span>
              </div>

            </div>

            {/* Availability Note */}
            <div className="bg-secondary/15 rounded-2xl p-6 md:p-8 border border-foreground/5">
              <p className="text-xs md:text-sm font-mono uppercase tracking-widest text-primary mb-2">
                ● Current Status
              </p>
              <p className="font-light text-sm md:text-base leading-relaxed text-muted">
                Open for contract positions, full-time remote roles, or selective freelance projects. Usually responding within 24 hours.
              </p>
            </div>

          </div>

        </section>

      </div>
    </main>
  );
}

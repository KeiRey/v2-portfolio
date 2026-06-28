"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { FiArrowLeft, FiArrowUpRight, FiList, FiLayers, FiSearch } from "react-icons/fi";
import { triggerCommandPalette } from "@/components/CommandPalette";
import { triggerSidebarMenu } from "@/components/SidebarMenu";
import { articles } from "@/data/article";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { calsans } from "@/fonts/calsans";
import { twMerge } from "tailwind-merge";
import ThemeToggle from "@/components/ThemeToggle";
import { usePreloader } from "@/components/Preloader";
import { usePathname } from "next/navigation";
import ParallaxImage from "@/components/ui/ParallaxImage";

// Helper function to get mock location for Dennis Snellenberg layout
const getLocation = (slug: string) => {
  switch (slug) {
    case "personal-website":
      return "Indonesia";
    case "cv-maker":
      return "Remote";
    case "roast-cv-github":
      return "Global";
    case "thalita-personal-website":
      return "Bali, Indonesia";
    case "instagram-find-not-follback":
      return "Jakarta, Indonesia";
    case "news-website":
      return "Remote";
    default:
      return "Remote";
  }
};

// Helper function to categorize articles for All / Design / Development filter
const getCategory = (slug: string) => {
  if (slug === "personal-website" || slug === "thalita-personal-website") {
    return "design";
  }
  return "development";
};

interface TableHoverRowProps {
  title: string;
  location: string;
  services: string;
  year: string;
  imgSrc: string;
  href: string;
}

const TableHoverRow = ({ title, location, services, year, imgSrc, href }: TableHoverRowProps) => {
  const ref = useRef<HTMLTableRowElement | null>(null);
  const { navigateTo } = usePreloader();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLTableRowElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.tr
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      onClick={() => navigateTo(href)}
      className="cursor-target relative border-b border-foreground/10 hover:border-foreground transition-colors group cursor-pointer"
      data-cursor-text="VIEW"
    >
      <td className="py-5 md:py-8 text-xl md:text-2xl lg:text-3xl font-light text-foreground pr-4 relative">
        <span className="flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
          {title}
          <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary" />
        </span>

        {/* Absolute container that spans the whole TR row but sits inside TD to prevent HTML validation errors */}
        <div className="absolute inset-0 pointer-events-none z-20 overflow-visible">
          <motion.img
            style={{
              top: mouseYSpring,
              left: mouseXSpring,
              translateX: "-50%",
              translateY: "-50%",
            }}
            variants={{
              initial: { scale: 0, rotate: "-12.5deg" },
              whileHover: { scale: 1, rotate: "12.5deg" },
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            src={imgSrc}
            className="absolute h-24 w-32 rounded-lg object-cover md:h-36 md:w-48 shadow-2xl border border-foreground/10"
            alt={`Preview of ${title}`}
          />
        </div>
      </td>
      <td className="py-5 md:py-8 text-muted hidden md:table-cell pr-4 font-light text-base md:text-lg">
        {location}
      </td>
      <td className="py-5 md:py-8 text-muted hidden sm:table-cell pr-4 font-light text-base md:text-lg">
        {services}
      </td>
      <td className="py-5 md:py-8 text-foreground text-right font-mono font-light text-base md:text-lg">
        {year}
      </td>
    </motion.tr>
  );
};

export default function ArticlePage() {
  const { navigateTo } = usePreloader();
  const pathname = usePathname();
  const [activeFilter, setActiveFilter] = useState<"all" | "design" | "development">("all");
  const [viewMode, setViewMode] = useState<"list" | "timeline">("list");

  // Dynamic project filtering
  const filteredArticles = articles.filter((project) => {
    if (activeFilter === "all") return true;
    return getCategory(project.slug) === activeFilter;
  });

  // Calculate dynamic counts
  const designCount = articles.filter((p) => getCategory(p.slug) === "design").length;
  const devCount = articles.filter((p) => getCategory(p.slug) === "development").length;

  return (
    <main className="min-h-screen bg-background text-foreground font-sans transition-colors duration-500 pb-24">
      <div className="max-w-7xl mx-auto px-8 md:px-24">
        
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

        {/* Large Premium Typography Header */}
        <section className="mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-sans font-light leading-[1.1] md:leading-none tracking-tight max-w-5xl"
          >
            Creating next level digital products
          </motion.h1>
        </section>

        {/* Filter Pill Actions + View Toggle Buttons */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          
          {/* Filters (All, Design, Development) */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveFilter("all")}
              className={twMerge(
                "px-6 py-3 rounded-full text-sm font-light transition-all border cursor-pointer",
                activeFilter === "all"
                  ? "bg-foreground text-background border-foreground font-normal"
                  : "border-foreground/10 text-foreground hover:border-foreground/30"
              )}
            >
              All
            </button>
            
            <button
              onClick={() => setActiveFilter("design")}
              className={twMerge(
                "px-6 py-3 rounded-full text-sm font-light transition-all border relative cursor-pointer",
                activeFilter === "design"
                  ? "bg-foreground text-background border-foreground font-normal"
                  : "border-foreground/10 text-foreground hover:border-foreground/30"
              )}
            >
              Design
              <span className="text-[10px] ml-1 opacity-60 relative -top-1.5">{designCount}</span>
            </button>
            
            <button
              onClick={() => setActiveFilter("development")}
              className={twMerge(
                "px-6 py-3 rounded-full text-sm font-light transition-all border relative cursor-pointer",
                activeFilter === "development"
                  ? "bg-foreground text-background border-foreground font-normal"
                  : "border-foreground/10 text-foreground hover:border-foreground/30"
              )}
            >
              Development
              <span className="text-[10px] ml-1 opacity-60 relative -top-1.5">{devCount}</span>
            </button>
          </div>

          {/* View Toggles (List vs TracingBeam Timeline) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode("list")}
              className={twMerge(
                "w-12 h-12 rounded-full flex items-center justify-center border transition-all cursor-pointer",
                viewMode === "list"
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/10 text-foreground hover:bg-foreground/5 hover:border-foreground/30"
              )}
              aria-label="List view"
              title="List View"
            >
              <FiList className="text-lg" />
            </button>
            
            <button
              onClick={() => setViewMode("timeline")}
              className={twMerge(
                "w-12 h-12 rounded-full flex items-center justify-center border transition-all cursor-pointer",
                viewMode === "timeline"
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/10 text-foreground hover:bg-foreground/5 hover:border-foreground/30"
              )}
              aria-label="Timeline view"
              title="Timeline/TracingBeam View"
            >
              <FiLayers className="text-lg" />
            </button>
          </div>

        </section>

        {/* Core Layout Renderer */}
        <AnimatePresence mode="wait">
          {viewMode === "list" ? (
            
            // List View (Dennis Snellenberg Table Design)
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="w-full overflow-x-auto"
            >
              <table className="w-full border-collapse text-left select-none">
                <thead>
                  <tr className="border-b border-foreground/10 text-xs md:text-sm font-mono text-muted uppercase tracking-widest">
                    <th className="py-6 font-normal w-[40%]">Client</th>
                    <th className="py-6 font-normal hidden md:table-cell w-[20%]">Location</th>
                    <th className="py-6 font-normal hidden sm:table-cell w-[30%]">Services / Stack</th>
                    <th className="py-6 font-normal text-right w-[10%]">Year</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredArticles.map((project) => (
                    <TableHoverRow
                      key={project.slug}
                      title={project.title}
                      location={getLocation(project.slug)}
                      services={project.techStack.join(" & ")}
                      year={new Date(project.createdAt).getFullYear().toString()}
                      imgSrc={project.image}
                      href={`/article/${project.slug}`}
                    />
                  ))}
                </tbody>
              </table>
            </motion.div>
          ) : (
            
            // Timeline View (Tracing Beam Component)
            <motion.div
              key="timeline-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <TracingBeam className="px-6 mt-6">
                <div className="max-w-2xl mx-auto antialiased pt-4 relative">
                  {filteredArticles.map((project, index) => (
                    <div key={`timeline-${project.slug}`} className="mb-16">
                      <span className="inline-block bg-neutral-900 dark:bg-neutral-800 text-white rounded-full text-xs font-mono px-3 py-1 mb-4">
                        {new Date(project.createdAt).getFullYear()} • {project.techStack[0]}
                      </span>

                      <p className={twMerge(calsans.className, "text-2xl md:text-3xl mb-4 text-foreground font-bold")}>
                        {project.title}
                      </p>

                      <div className="text-sm md:text-base text-foreground/80 dark:text-foreground/70">
                        {project.image && (
                          <a 
                            href={`/article/${project.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(`/article/${project.slug}`);
                            }}
                            className="cursor-target block rounded-lg mb-6 overflow-hidden w-full h-[260px] md:h-[320px] shadow-md border border-foreground/5"
                            data-cursor-text="VIEW"
                          >
                            <ParallaxImage
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full"
                              imageClassName="w-full h-full"
                            />
                          </a>
                        )}
                        <p className="mb-4 leading-relaxed font-sans font-light">
                          {project.longDescription}
                        </p>
                        
                        {/* Tech stack badges */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs bg-secondary/25 text-foreground/85 px-3 py-1 rounded-full border border-foreground/5 font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <button
                          onClick={() => navigateTo(`/article/${project.slug}`)}
                          className="inline-flex items-center gap-1 text-sm font-sans font-medium text-primary hover:underline cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                        >
                          Read Case Study <FiArrowUpRight />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </TracingBeam>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}
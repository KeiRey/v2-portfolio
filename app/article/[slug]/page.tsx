"use client";

import React from "react";
import { usePreloader } from "@/components/Preloader";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { articles, getArticleBySlug } from "@/data/article";
import ThemeToggle from "@/components/ThemeToggle";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { FiArrowLeft, FiArrowUpRight, FiSearch } from "react-icons/fi";
import MagnetButton from "@/components/MagnetButton";
import { triggerCommandPalette } from "@/components/CommandPalette";
import { triggerSidebarMenu } from "@/components/SidebarMenu";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ArticleDetailPage({ params }: PageProps) {
  const { navigateTo } = usePreloader();
  const pathname = usePathname();
  const { slug } = React.use(params);
  
  const project = getArticleBySlug(slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center justify-center p-8 text-center transition-colors duration-500">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button
          onClick={() => navigateTo("/article")}
          className="px-6 py-3 bg-primary text-white rounded-full flex items-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
        >
          <FiArrowLeft /> Back to Articles
        </button>
      </main>
    );
  }

  // Calculate Next Project index
  const currentIndex = articles.findIndex((p) => p.slug === slug);
  const nextProject = articles[(currentIndex + 1) % articles.length];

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
                "hidden md:flex items-center transition-colors cursor-pointer text-primary font-medium"
              )}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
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

        {/* Back Button */}
        <button
          onClick={() => navigateTo("/article")}
          className="inline-flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-wider text-foreground/60 hover:text-foreground transition-colors mb-12 cursor-pointer"
        >
          <FiArrowLeft /> Back to Articles
        </button>

        {/* Page Titles Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-sans font-bold leading-[1.1] md:leading-none tracking-tight mb-4">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl font-sans font-light leading-relaxed text-muted max-w-2xl">
              {project.description}
            </p>
          </div>

          {/* Quick Stats Sidebar (Right) */}
          <div className="lg:col-span-4 lg:pl-12 flex flex-col gap-6 justify-end">
            <div className="border-t border-foreground/10 pt-4 flex justify-between text-sm">
              <span className="font-mono text-muted uppercase tracking-wider">Role</span>
              <span className="font-sans font-light">Development & Design</span>
            </div>
            <div className="border-t border-foreground/10 pt-4 flex justify-between text-sm">
              <span className="font-mono text-muted uppercase tracking-wider">Year</span>
              <span className="font-sans font-light">
                {new Date(project.createdAt).getFullYear()}
              </span>
            </div>
            <div className="border-t border-foreground/10 pt-4 flex justify-between text-sm">
              <span className="font-mono text-muted uppercase tracking-wider">Platform</span>
              <span className="font-sans font-light">Web Application</span>
            </div>
          </div>
        </section>

        {/* Parallax Banner Image */}
        <section className="w-full rounded-2xl overflow-hidden h-[30vh] sm:h-[45vh] md:h-[60vh] relative shadow-lg border border-foreground/5 mb-20">
          <ParallaxImage
            src={project.image}
            alt={project.title}
            className="w-full h-full"
            imageClassName="w-full h-full"
            priority
          />
        </section>

        {/* Case Study Details Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
          
          {/* Main Case Study Text (Left) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">About the project</h3>
            <p className="font-sans font-light text-base md:text-lg leading-relaxed text-foreground/90 whitespace-pre-line">
              {project.longDescription}
            </p>
          </div>

          {/* Visit Live Action Card (Right) */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-secondary/10 dark:bg-secondary/5 border border-foreground/5 rounded-2xl p-6 md:p-8 flex flex-col gap-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-background/80 text-foreground/80 px-3 py-1.5 rounded-full border border-foreground/5 font-mono shadow-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target mt-4 w-full bg-primary text-white text-center py-4 rounded-full flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all font-sans font-medium text-base shadow-md"
                data-cursor-text="LAUNCH"
              >
                Visit Live Site <FiArrowUpRight className="text-lg" />
              </a>
            </div>
          </div>
        </section>

        {/* Next Project Navigator */}
        <section className="border-t border-foreground/10 pt-20 mt-20 pb-12 flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-widest text-muted mb-4">Next Project</span>
          <button
            onClick={() => navigateTo(`/article/${nextProject.slug}`)}
            className="cursor-target group flex flex-col items-center text-center max-w-3xl focus:outline-none"
            data-cursor-text="NEXT"
          >
            <h3 className="text-3xl sm:text-5xl md:text-7xl font-sans font-bold leading-[1.1] md:leading-none tracking-tight text-foreground/45 group-hover:text-primary transition-colors duration-500">
              {nextProject.title}
            </h3>
            <p className="mt-4 text-sm md:text-base text-muted font-light leading-relaxed max-w-xl group-hover:text-foreground transition-colors duration-300">
              {nextProject.description}
            </p>
          </button>
        </section>

      </div>
    </main>
  );
}

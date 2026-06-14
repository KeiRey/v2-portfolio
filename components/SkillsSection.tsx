"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiGit,
  SiFramer,
  SiVite,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPrisma
} from "react-icons/si";

interface Skill {
  name: string;
  level: "Expert" | "Advanced" | "Proficient" | "Intermediate";
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  color: string;
}

interface SkillCategory {
  id: string;
  label: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend / Core",
    skills: [
      {
        name: "Next.js",
        level: "Advanced",
        icon: SiNextdotjs,
        description: "App Router, SSR, SSG, API routes, performance optimizations.",
        color: "hover:border-foreground/40 dark:hover:border-white/50"
      },
      {
        name: "React",
        level: "Advanced",
        icon: SiReact,
        description: "Hooks, Context, state management, component lifecycle, custom hooks.",
        color: "hover:border-[#61dafb]/60"
      },
      {
        name: "TypeScript",
        level: "Advanced",
        icon: SiTypescript,
        description: "Type safety, generics, interfaces, advanced utility types.",
        color: "hover:border-[#3178c6]/60"
      },
      {
        name: "JavaScript",
        level: "Advanced",
        icon: SiJavascript,
        description: "ES6+, async/await, closures, functional programming, DOM manipulation.",
        color: "hover:border-[#f7df1e]/60"
      },
      {
        name: "Tailwind CSS",
        level: "Advanced",
        icon: SiTailwindcss,
        description: "Utility-first design, custom configurations, responsive grids, transitions.",
        color: "hover:border-[#38bdf8]/60"
      },
      {
        name: "HTML5",
        level: "Advanced",
        icon: SiHtml5,
        description: "Semantic layouts, SEO best practices, accessibility standards (a11y).",
        color: "hover:border-[#e34f26]/60"
      },
      {
        name: "CSS3",
        level: "Advanced",
        icon: SiCss,
        description: "Modern layouts (Flexbox, Grid), responsive design, custom properties, animation.",
        color: "hover:border-[#1572b6]/60"
      }
    ]
  },
  {
    id: "tools",
    label: "Tools & Libraries",
    skills: [
      {
        name: "Motion (Framer)",
        level: "Proficient",
        icon: SiFramer,
        description: "Declarative UI animations, gesture controls, layout transitions, keyframes.",
        color: "hover:border-[#f50057]/60"
      },
      {
        name: "Vite",
        level: "Proficient",
        icon: SiVite,
        description: "Development server config, building modern bundler processes, optimized loading.",
        color: "hover:border-[#646cff]/60"
      },
      {
        name: "Figma",
        level: "Proficient",
        icon: SiFigma,
        description: "Component design systems, prototyping, wireframing, developer handoff.",
        color: "hover:border-[#f24e1e]/60"
      },
      {
        name: "Git",
        level: "Proficient",
        icon: SiGit,
        description: "Version control, branching strategies, merging, pull requests, resolving conflicts.",
        color: "hover:border-[#f05032]/60"
      }
    ]
  },
  {
    id: "backend",
    label: "Backend & Databases",
    skills: [
      {
        name: "Node.js",
        level: "Proficient",
        icon: SiNodedotjs,
        description: "Server-side runtime environment, npm package ecology, script automation.",
        color: "hover:border-[#339933]/60"
      },
      {
        name: "Express",
        level: "Proficient",
        icon: SiExpress,
        description: "RESTful API services routing, custom middleware development, request parsing.",
        color: "hover:border-foreground/30 dark:hover:border-white/30"
      },
      {
        name: "PostgreSQL",
        level: "Intermediate",
        icon: SiPostgresql,
        description: "Relational database modeling, complex SQL querying, indexing, foreign keys.",
        color: "hover:border-[#4169e1]/60"
      },
      {
        name: "MongoDB",
        level: "Intermediate",
        icon: SiMongodb,
        description: "NoSQL document collections, schema validations, aggregation pipelines.",
        color: "hover:border-[#47a248]/60"
      },
      {
        name: "Prisma",
        level: "Proficient",
        icon: SiPrisma,
        description: "ORM database modeling, migrations management, type-safe client querying.",
        color: "hover:border-[#2d3748]/60"
      }
    ]
  }
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
    exit: { opacity: 0 }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const currentCategory = skillCategories.find((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="relative w-full bg-background text-foreground px-8 md:px-24 py-20 z-20 transition-colors duration-500 border-t border-foreground/5"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs md:text-sm uppercase tracking-wider opacity-50 block mb-2">
              # Expertise
            </span>
            <h3 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-foreground">
              Skills & Tech Stack
            </h3>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-secondary/15 dark:bg-secondary/5 border border-foreground/5 rounded-2xl w-fit self-start md:self-auto">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-4 py-2.5 font-sans text-xs md:text-sm font-medium tracking-wide rounded-xl cursor-pointer transition-colors duration-300 ${
                  activeCategory === category.id
                    ? "text-primary-foreground dark:text-foreground font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary dark:bg-secondary/40 border border-foreground/5 rounded-xl -z-10 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentCategory?.skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className={`cursor-target group relative overflow-hidden flex flex-col p-6 rounded-2xl bg-secondary/10 dark:bg-secondary/5 border border-foreground/5 ${skill.color} hover:shadow-md transition-all duration-300`}
                >
                  {/* Subtle Background Glow on Hover */}
                  <div className="absolute inset-0 bg-radial from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Icon & Level Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-background/80 border border-foreground/5 shadow-xs text-foreground/80 group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-secondary/20 dark:bg-secondary/10 border border-foreground/5 text-muted-foreground">
                      {skill.level}
                    </span>
                  </div>

                  {/* Name & Description */}
                  <h4 className="text-lg font-sans font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                    {skill.name}
                  </h4>
                  <p className="text-sm text-muted leading-relaxed font-sans mt-1">
                    {skill.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

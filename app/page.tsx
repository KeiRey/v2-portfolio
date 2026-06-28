'use client';

import ScrollVelocity from '@/components/ScrollVelocity';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { useRef } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { FiArrowRight, FiSearch } from 'react-icons/fi';
import { triggerCommandPalette } from '@/components/CommandPalette';
import { triggerSidebarMenu } from '@/components/SidebarMenu';
import Footer from '@/components/Footer';
import MagnetButton from '@/components/MagnetButton';
import TracingBeamDemo from '@/components/tracing-beam-demo';
import SkillsSection from '@/components/SkillsSection';
import { articles } from '@/data/article';
import { usePreloader } from '@/components/Preloader';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';

export default function Home() {
  const { navigateTo } = usePreloader();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the hero section relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Track the scroll progress of the footer relative to the viewport (from start entering to fully visible)
  const { scrollYProgress: footerScrollProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  // Create parallax values for different layers
  // Hero Container / Base: translates down, causing it to scroll up at ~70% speed (so it is overlapped by Showcase)
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Background text: translates upwards (negating container's downward movement) to scroll up faster and escape the showcase section
  const yBgText = useTransform(scrollYProgress, [0, 1], ["0vh", "-35vh"]);

  // Image: translates down relative to hero container (scrolls up slower)
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  // Left Pill Badge: translates slightly up relative to hero container (feels floaty)
  const yLeftBadge = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  // Right Text: translates slightly up relative to hero container
  const yRightText = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  // Morphing border-radius values (horizontal is %, vertical is px to maintain proportions)
  // Optimization: Keep border-radius at 0% / 0px when the footer is off-screen (scroll progress = 0)
  // to prevent the browser from executing expensive clipping/shadow rendering on initial visit.
  const hRadius = useTransform(footerScrollProgress, [0, 0.001, 1], ["0%", "50%", "0%"]);
  const vRadius = useTransform(footerScrollProgress, [0, 0.001, 1], ["0px", "200px", "0px"]);
  const borderRadius = useTransform([hRadius, vRadius], ([h, v]) => `${h} ${v}`);

  // Footer parallax translation (moves upwards as scroll reaches the bottom)
  const yFooter = useTransform(footerScrollProgress, [0, 1], ["-150px", "0px"]);

  return (
    <>
      {/* Main Container */}
      <main className="relative w-full bg-[#111111] overflow-hidden flex flex-col">

        {/* Scrollable Content Wrapper with Animated Bottom Border Radius */}
        <motion.div
          style={{
            borderBottomLeftRadius: borderRadius,
            borderBottomRightRadius: borderRadius,
          }}
          className="relative z-10 w-full overflow-hidden bg-background text-foreground font-sans flex flex-col justify-between transition-colors duration-500 shadow-2xl pb-16"
        >

          {/* Navigation Header */}
          <header className="absolute top-0 left-0 w-full p-8 md:p-10 flex justify-between items-center z-30">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs md:text-sm tracking-wider uppercase cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigateTo('/')}
            >
              © Keimalcase
            </motion.div>
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="flex items-center gap-3 md:gap-8 font-mono text-xs md:text-sm uppercase tracking-wider"
            >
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
            </motion.nav>
          </header>

          {/* Hero Content Section */}
          <motion.div
            ref={containerRef}
            style={{ y: yHero }}
            className="relative w-full h-screen flex items-center justify-center z-10 bg-secondary"
          >

            {/* Background Scroll Text - positioned behind the image */}
            <motion.div
              style={{ y: yBgText }}
              className="absolute bottom-[10%] md:bottom-[10%] left-0 w-full z-20 pointer-events-none select-none overflow-hidden"
              aria-hidden="true"
            >
              <ScrollVelocity
                texts={['Keimal Reyyan — Software Developer —']}
                velocity={100}
                className="text-[20vw] md:text-[10vw]"
                numCopies={6}
                damping={50}
                stiffness={400}
                scrollerClassName=""
                scrollerStyle={{
                  fontSize: '10vw',
                  fontWeight: 400,
                  lineHeight: '0.85',
                }}
              />
            </motion.div>

            {/* Left Pill Badge - floating, responsive placement */}
            <div className="absolute left-0 top-[75%] md:top-[40%] -translate-y-1/2 z-20 flex items-center select-none">
              <motion.div
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                style={{ y: yLeftBadge }}
                className="flex items-center bg-[#1c1c1c] text-[#f5f4ed] rounded-r-full pl-4 pr-2 py-2 md:pl-6 md:pr-3 md:py-3 shadow-xl"
              >
                <div className="flex flex-col text-left font-mono text-[8px] sm:text-[10px] md:text-xs leading-tight tracking-wider uppercase pr-3 md:pr-4">
                  <span className="opacity-50">Located in</span>
                  <span className="font-bold text-white">Indonesia</span>
                </div>
                <div className="relative w-8 h-8 md:w-12 md:h-12 bg-[#2d2d2d] rounded-full flex items-center justify-center overflow-hidden border border-[#ffffff]/10">
                  <ThemeToggle className="w-full h-full flex items-center justify-center text-[#f5f4ed] hover:scale-110 transition-transform focus:outline-none" />
                </div>
              </motion.div>
            </div>

            {/* Foreground Photo (Central Image) */}
            <div className="absolute inset-0 flex items-end justify-center z-10 pointer-events-none overflow-hidden">
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                className="relative w-auto h-auto flex items-end justify-end"
              >
                <motion.div
                  style={{ y: yImage }}
                  className="w-full h-full flex items-end justify-end pointer-events-auto"
                >
                  <Image
                    src="/image/self.webp"
                    alt="Keimal Reyyan"
                    width={500}
                    height={750}
                    priority
                    sizes="(max-width: 768px) 80vw, (max-width: 1200px) 60vw, 33vw"
                    className="h-full max-w-none! w-[150vw] sm:w-[150vw] md:w-[90vw] lg:w-[50vw] object-contain select-none filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Text and Arrow, responsive alignment */}
            <div className="absolute right-6 md:right-12 top-[22%] md:top-[40%] -translate-y-1/2 z-20 flex flex-col text-right md:text-left select-none">
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                style={{ y: yRightText }}
                className="flex flex-col text-right md:text-left"
              >
                <div className="mb-2 md:mb-6 flex justify-end md:justify-start">
                  <svg
                    className="w-5 h-5 md:w-8 md:h-8 hover:translate-x-1 hover:translate-y-1 transition-transform cursor-pointer"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15M19.5 19.5H9.5M19.5 19.5V9.5" />
                  </svg>
                </div>
                <div className="font-sans text-sm sm:text-lg md:text-2xl font-light leading-snug tracking-wide">
                  <p>Freelance</p>
                  <p className="opacity-80">Frontend Engineer</p>
                </div>
              </motion.div>
            </div>

          </motion.div>

          <section id="about" className="relative w-full bg-background text-foreground px-8 md:px-24 py-24 md:py-48 flex flex-col justify-between z-20 transition-colors duration-500">
            <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between items-start gap-8 md:gap-20">

              {/* Left Side: Large Bold Heading Text */}
              <div className="flex-[2] max-w-3xl">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                  className="text-2xl sm:text-3xl md:text-[2.6rem] font-sans font-normal leading-tight md:leading-[1.2] tracking-tight text-foreground"
                >
                  Helping brands and businesses build modern, responsive, and high-performing digital experiences. I create clean, scalable, and user-friendly web interfaces with a strong focus on detail, performance, and usability.
                </motion.h2>
              </div>

              {/* Right Side: Smaller Muted Description Text */}
              <div className="flex-[1] max-w-sm mt-2 md:mt-4">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                  className="text-base sm:text-lg md:text-xl font-sans font-light leading-relaxed text-muted"
                >
                  With a strong passion for frontend development, design implementation, and interactive user experiences, I help turn ideas into professional websites and applications for freelance and contract-based projects.
                </motion.p>
              </div>

            </div>

          </section>

          {/* Skills Section */}
          <SkillsSection />

          {/* Work Experience Section with Tracing Beam */}
          <section id="experience" className="relative w-full bg-background text-foreground px-8 md:px-24 py-20 z-20 transition-colors duration-500 border-t border-foreground/5">
            <div className="max-w-6xl mx-auto w-full mb-16">
              <span className="font-mono text-xs md:text-sm uppercase tracking-wider opacity-50 block mb-2"># History</span>
              <h3 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-foreground">Work Experience</h3>
            </div>
            <TracingBeamDemo />
          </section>

          {/* Hover Image Links Section */}
          <HoverImageLinks />

        </motion.div>

        {/* Parallax Sticky Footer */}
        <Footer innerRef={footerRef} style={{ y: yFooter }} className="sticky bottom-0" />

      </main>
    </>
  );
}

// Hover Image Links Section Component
interface HoverLinkProps {
  heading: string;
  imgSrc: string;
  subheading: string;
  href: string;
}

const HoverLink = ({ heading, imgSrc, subheading, href }: HoverLinkProps) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const { navigateTo } = usePreloader();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.a
      href={href}
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={(e) => {
        e.preventDefault();
        navigateTo(href);
      }}
      initial="initial"
      whileHover="whileHover"
      className="cursor-target group relative flex items-center justify-between border-b-2 border-foreground/10 py-6 transition-colors duration-500 hover:border-foreground md:py-10"
      data-cursor-text="VIEW"
    >
      <div>
        <motion.span
          variants={{
            initial: { x: 0 },
            whileHover: { x: -16 },
          }}
          transition={{
            type: "spring",
            staggerChildren: 0.075,
            delayChildren: 0.25,
          }}
          className="relative z-10 block text-4xl font-bold text-muted transition-colors duration-500 group-hover:text-foreground md:text-6xl"
        >
          {heading.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { x: 0 },
                whileHover: { x: 16 },
              }}
              transition={{ type: "spring" }}
              className="inline-block"
              key={i}
            >
              {l}
            </motion.span>
          ))}
        </motion.span>
        <span className="relative z-10 mt-2 block text-base text-muted transition-colors duration-500 group-hover:text-foreground">
          {subheading}
        </span>
      </div>

      <motion.img
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          initial: { scale: 0, rotate: "-12.5deg" },
          whileHover: { scale: 1, rotate: "12.5deg" },
        }}
        transition={{ type: "spring" }}
        src={imgSrc}
        className="absolute z-0 h-24 w-32 rounded-lg object-cover md:h-48 md:w-64 pointer-events-none"
        alt={`Image representing a link for ${heading}`}
      />

      <motion.div
        variants={{
          initial: {
            x: "25%",
            opacity: 0,
          },
          whileHover: {
            x: "0%",
            opacity: 1,
          },
        }}
        transition={{ type: "spring" }}
        className="relative z-10 p-4"
      >
        <FiArrowRight className="text-4xl md:text-5xl text-foreground" />
      </motion.div>
    </motion.a>
  );
};

export const HoverImageLinks = () => {
  const { navigateTo } = usePreloader();
  const latestProjects = [...articles]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <section className='w-full z-20 relative bg-background text-foreground px-8 md:px-24  transition-colors duration-500'>
      <div className=" mx-auto max-w-7xl font-sans text-lg md:text-2xl font-light leading-snug tracking-wide  border-b-2 border-foreground/10 py-6">
        <span># Project</span>
      </div>
      <div className="mx-auto max-w-7xl">
        {latestProjects.map((project) => (
          <HoverLink
            key={project.slug}
            heading={project.title}
            subheading={project.description}
            imgSrc={project.image}
            href={`/article/${project.slug}`}
          />
        ))}
      </div>
      <div className='flex justify-center items-center py-32'>
        <MagnetButton padding={130} disabled={false} magnetStrength={3} className='cursor-pointer!'>
          <button
            onClick={() => navigateTo('/article')}
            className='bg-primary text-white p-6 rounded-full cursor-pointer!'
          >
            More Project
          </button>
        </MagnetButton>
      </div>
    </section>
  );
};
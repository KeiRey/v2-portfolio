"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useTransform,
  useScroll,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Custom scroll mapping: starts tracing when top is near the top of the screen (20%)
  // and finishes tracing when the bottom is near the bottom of the screen (80%)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 20%", "end 80%"],
  });

  const [svgHeight, setSvgHeight] = useState(0);

  // Dynamically observe content height changes (filtering, image loading, resize, etc.)
  useEffect(() => {
    if (!contentRef.current) return;

    const updateHeight = () => {
      if (contentRef.current) {
        setSvgHeight(contentRef.current.offsetHeight);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    resizeObserver.observe(contentRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [children]);

  // Use dynamic motion functions so they adapt instantly to svgHeight changes
  const y1Raw = useTransform(() => {
    const progress = scrollYProgress.get();
    if (progress <= 0) return 50;
    if (progress >= 0.8) return svgHeight;
    return 50 + (progress / 0.8) * (svgHeight - 50);
  });
  const y1 = useSpring(y1Raw, { stiffness: 500, damping: 90 });

  const y2Raw = useTransform(() => {
    const progress = scrollYProgress.get();
    const targetEnd = svgHeight; // Map all the way to the bottom (svgHeight) instead of subtracting 200
    if (progress <= 0) return 50;
    if (progress >= 1) return targetEnd;
    return 50 + progress * (targetEnd - 50);
  });
  const y2 = useSpring(y2Raw, { stiffness: 500, damping: 90 });

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full max-w-4xl", className)}
    >
      <div className="absolute top-3 -left-4 md:-left-20">
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          className="border-neutral-200 dark:border-neutral-800 ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border shadow-sm bg-background"
        >
          <motion.div
            className="h-2 w-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white"
          />
        </motion.div>
        
        {/* Only render SVG if height is measured */}
        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="ml-4 block"
            aria-hidden="true"
          >
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="#9091A0"
              strokeOpacity="0.16"
              transition={{
                duration: 10,
              }}
            ></motion.path>
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="1.25"
              className="motion-reduce:hidden"
              transition={{
                duration: 10,
              }}
            ></motion.path>
            <defs>
              <motion.linearGradient
                id="gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="#18CCFC" stopOpacity="0"></stop>
                <stop stopColor="#18CCFC"></stop>
                <stop offset="0.325" stopColor="#6344F5"></stop>
                <stop offset="1" stopColor="#AE48FF" stopOpacity="0"></stop>
              </motion.linearGradient>
            </defs>
          </svg>
        )}
      </div>
      <div ref={contentRef} className="pl-12 md:pl-0">{children}</div>
    </motion.div>
  );
};

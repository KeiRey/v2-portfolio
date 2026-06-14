'use client';

import React, { useRef } from 'react';
import { motion, HTMLMotionProps, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import CircularText from './CircularText';

interface FooterProps extends HTMLMotionProps<'footer'> {
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

export default function Footer({ innerRef, ...props }: FooterProps) {
  const localRef = useRef<HTMLDivElement>(null);
  const activeRef = innerRef || localRef;

  // Track scroll position of the footer container itself to create internal parallax triggers
  const { scrollYProgress } = useScroll({
    target: activeRef,
    offset: ["start end", "end end"]
  });

  // Small parallax translations on internal elements
  const yText = useTransform(scrollYProgress, [0, 1], ["0px", "-30px"]);
  const yButton = useTransform(scrollYProgress, [0, 1], ["20px", "-50px"]);

  return (
    <motion.footer
      {...props}
      ref={activeRef as any}
      className={`w-full bg-[#141414] text-[#f5f4ed] px-8 md:px-24 pt-16 pb-8 flex flex-col justify-between z-0 relative select-none overflow-hidden ${props.className || ''}`}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col justify-between min-h-[30vh] md:min-h-[35vh] gap-12 md:gap-16 relative">

        <div className="w-full flex flex-col gap-12 mt-auto">

          <motion.div style={{ y: yText }} className="flex flex-col gap-4 md:gap-6">
            <div className="flex items-center gap-4 md:gap-5 flex-wrap">
              <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border border-[#f5f4ed]/15 bg-[#2d2d2d] flex-shrink-0">
                <Image
                  src="/image/self.webp"
                  alt="Keimal Reyyan"
                  fill
                  sizes="(max-width: 768px) 48px, 64px"
                  className="object-cover object-top scale-110"
                />
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-sans font-light tracking-tight text-white leading-none">
                Let's work
              </h2>
            </div>

            {/* Row 2: 'together' + Arrow */}
            <div className="flex items-center gap-4">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-sans font-light tracking-tight text-white leading-none">
                together
              </h2>
              <div className="text-2xl md:text-4xl text-[#f5f4ed]/30 leading-none select-none">
                ↙
              </div>
            </div>
          </motion.div>

          {/* Floating Blue Button - magnetically offsets upwards slightly as you scroll */}


        </div>

        {/* Bottom Contact Pills and Info Wrapper */}
        <div className="w-full flex flex-col gap-12 mt-auto">

          {/* Actionable Pills Row */}
          <div className="flex flex-wrap gap-4 items-center">
            <motion.a
              href="mailto:reyyankeimal1@gmail.com"
              whileHover={{ scale: 1.02 }}
              className="border border-[#f5f4ed]/15 rounded-full px-6 py-4 text-sm font-sans text-[#f5f4ed]/80 hover:text-black hover:bg-white hover:border-white transition-all cursor-pointer"
            >
              reyyankeimal1@gmail.com
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/keimalreyyan/"
              whileHover={{ scale: 1.02 }}
              className="border border-[#f5f4ed]/15 rounded-full px-6 py-4 text-sm font-sans text-[#f5f4ed]/80 hover:text-black hover:bg-white hover:border-white transition-all cursor-pointer"
            >
              linkedin/keimalreyyan
            </motion.a>

            <CircularText
              text="KEIMAL*REYYAN*"
              onHover="speedUp"
              spinDuration={23}
              className="md:right-0! md:top-[10%]! absolute! z-50  flex items-center justify-center"
            />
          </div>

          <div className="w-full border-t border-[#f5f4ed]/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 font-mono text-xs text-[#f5f4ed]/40 uppercase tracking-widest">

          </div>

        </div>


      </div>

    </motion.footer>
  );
}

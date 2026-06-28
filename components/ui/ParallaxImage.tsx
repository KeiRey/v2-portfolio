"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image, { ImageProps } from 'next/image';

interface ParallaxImageProps extends Omit<ImageProps, 'className'> {
  className?: string; // class for the container frame
  imageClassName?: string; // class for the image itself
  parallaxSpeed?: number; // percentage of translation (default 10)
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  className = '',
  imageClassName = '',
  parallaxSpeed = 8,
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position of the container relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to vertical translation (e.g. -8% to 8%)
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxSpeed}%`, `${parallaxSpeed}%`]
  );

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        style={{ 
          y, 
          height: `${100 + parallaxSpeed * 2}%`, 
          top: `-${parallaxSpeed}%`,
          position: 'absolute',
          left: 0,
          right: 0
        }}
        className="w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-cover ${imageClassName}`}
          sizes={sizes}
          {...props}
        />
      </motion.div>
    </div>
  );
};

export default ParallaxImage;

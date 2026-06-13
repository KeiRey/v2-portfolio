'use client';

import React from 'react';
import { ReactLenis } from 'lenis/react';

interface LenisProviderProps {
  children: React.ReactNode;
}

export default function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 1,         // Slightly lower value makes it feel pleasantly "heavy" and smooth
        duration: 2,      // Duration of scroll easing animation
        smoothWheel: true,  // Smooth scrolling for mouse wheels
        syncTouch: false,   // Don't force smooth scrolling on touch screens (keep native momentum)
      }}
    >
      {children}
    </ReactLenis>
  );
}

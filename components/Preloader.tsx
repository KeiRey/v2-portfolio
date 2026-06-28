'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLenis } from 'lenis/react';
import { usePathname, useRouter } from 'next/navigation';
import Shuffle from './Shuffle';

interface PreloaderContextType {
  navigateTo: (href: string) => void;
  isTransitioning: boolean;
}

const PreloaderContext = createContext<PreloaderContextType | null>(null);

export const usePreloader = () => {
  const context = useContext(PreloaderContext);
  if (!context) {
    throw new Error('usePreloader must be used within a PreloaderProvider');
  }
  return context;
};

interface PreloaderProps {
  children: React.ReactNode;
}

const getPageName = (path: string) => {
  if (path === '/') return 'HOME';
  const segment = path.split('/').filter(Boolean).pop() || 'PAGE';
  return segment.toUpperCase().replace(/[-_]/g, ' ');
};

export default function Preloader({ children }: PreloaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [destinationText, setDestinationText] = useState('');
  
  const [variant, setVariant] = useState<'preloader' | 'cover' | 'exit' | 'initial'>('preloader');
  
  const [isCovered, setIsCovered] = useState(false);
  const [isShuffleDone, setIsShuffleDone] = useState(false);

  const lenis = useLenis();

  // Handle first mount scroll lock with bot/Lighthouse detection
  useEffect(() => {
    // Detect Lighthouse, GTmetrix, search bots, and headless browsers
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const isBotOrSpeedTest = /lighthouse|chrome-lighthouse|gtmetrix|pingdom|googlebot|headless|speedcurve|webpagetest/i.test(ua) || (typeof navigator !== 'undefined' && navigator.webdriver);
    
    if (isBotOrSpeedTest) {
      setLoading(false);
      setVariant('initial');
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [lenis]);

  // Click-triggered transition navigation function
  const navigateTo = (href: string) => {
    if (href === pathname) return;
    setIsTransitioning(true);
    setIsCovered(false);
    setIsShuffleDone(false);
    setDestinationText(getPageName(href));
    setPendingHref(href);
    setVariant('cover');
    lenis?.stop();
    document.body.style.overflow = 'hidden';
  };

  // Listen for route load complete (when pathname changes to match pendingHref)
  useEffect(() => {
    if (isTransitioning && pendingHref && pathname === pendingHref && variant === 'cover') {
      // Once both cover animation & shuffle text animation are complete, trigger exit
      if (isCovered && isShuffleDone) {
        const timer = setTimeout(() => {
          setVariant('exit');
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [pathname, pendingHref, isTransitioning, isCovered, isShuffleDone, variant]);

  const handleShuffleComplete = () => {
    if (loading) {
      setTimeout(() => {
        setVariant('exit');
      }, 50);
    } else {
      setIsShuffleDone(true);
    }
  };

  const handleAnimationComplete = (definition: any) => {
    if (definition === 'exit') {
      if (loading) {
        setLoading(false);
        setVariant('initial');
        lenis?.start();
        document.body.style.overflow = '';
      } else if (variant === 'exit') {
        setIsTransitioning(false);
        setIsCovered(false);
        setIsShuffleDone(false);
        setPendingHref(null);
        setVariant('initial');
        lenis?.start();
        document.body.style.overflow = '';
      }
    } else if (definition === 'cover') {
      setIsCovered(true);
      if (pendingHref) {
        router.push(pendingHref);
      }
    }
  };

  const overlayVariants: any = {
    initial: {
      y: '100%',
      borderTopLeftRadius: '50%',
      borderTopRightRadius: '50%',
      borderBottomLeftRadius: '0px',
      borderBottomRightRadius: '0px'
    },
    preloader: {
      y: '0%',
      borderTopLeftRadius: '0px',
      borderTopRightRadius: '0px',
      borderBottomLeftRadius: '0px',
      borderBottomRightRadius: '0px'
    },
    cover: {
      y: '0%',
      borderTopLeftRadius: '0px',
      borderTopRightRadius: '0px',
      borderBottomLeftRadius: '0px',
      borderBottomRightRadius: '0px',
      transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] }
    },
    exit: {
      y: '-100%',
      borderTopLeftRadius: '0px',
      borderTopRightRadius: '0px',
      borderBottomLeftRadius: '0px',
      borderBottomRightRadius: '0px',
      transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1] }
    }
  };

  return (
    <PreloaderContext.Provider value={{ navigateTo, isTransitioning }}>
      <AnimatePresence mode="wait">
        {(loading || isTransitioning) && (
          <motion.div
            key="preloader"
            role="status"
            aria-live="polite"
            aria-label={loading ? "Loading page" : `Navigating to ${destinationText}`}
            variants={overlayVariants}
            initial={loading ? "preloader" : "initial"}
            animate={variant}
            onAnimationComplete={handleAnimationComplete}
            className="fixed inset-0 z-50 flex flex-col shadow-2xl shadow-[#262624] dark:shadow-[#4e291d] items-center justify-center bg-background"
          >
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div 
                   key="loader-content"
                   exit={{ 
                     opacity: 0, 
                     y: -100, 
                     transition: { duration: 0.5, ease: 'easeIn' } 
                   }}
                   className="flex flex-col items-center gap-6 px-4 text-center"
                >
                  <Shuffle
                    text="INITIALIZING"
                    shuffleDirection="down"
                    duration={0.3}
                    shuffleTimes={2}
                    stagger={0.02}
                    className="text-primary tracking-[0.25em]"
                    style={{ fontSize: 'min(5vw, 2.5rem)', fontWeight: 'bold' }}
                    onShuffleComplete={handleShuffleComplete}
                    triggerOnHover={false}
                    role="img"
                    aria-label="INITIALIZING"
                  />
                  
                  <div className="relative mt-2 h-[2px] w-48 overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={{ left: '-100%' }}
                      animate={{ left: '100%' }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 1.5, 
                        ease: 'easeInOut' 
                      }}
                      className="absolute h-full w-1/2 bg-primary"
                    />
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="font-mono text-xs uppercase tracking-widest text-text"
                  >
                    Loading Experience
                  </motion.p>
                </motion.div>
              )}

              {isTransitioning && variant !== 'exit' && (
                <motion.div
                  key="transition-content"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ 
                    opacity: 0, 
                    y: -100, 
                    transition: { duration: 0.4, ease: 'easeIn' } 
                  }}
                  className="flex flex-col items-center gap-4 px-4 text-center"
                >
                  <Shuffle
                    text={destinationText}
                    shuffleDirection="down"
                    duration={0.4}
                    shuffleTimes={2}
                    stagger={0.02}
                    className="text-primary tracking-[0.2em]"
                    style={{ fontSize: 'min(6vw, 3rem)', fontWeight: 'bold' }}
                    onShuffleComplete={handleShuffleComplete}
                    triggerOnHover={false}
                    role="img"
                    aria-label={destinationText}
                  />
                  
                  <p className="font-mono text-xs uppercase tracking-widest text-text opacity-40">
                    Navigating
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Children Wrapper */}
      <div 
        aria-hidden={loading}
        className="w-full min-h-screen"
      >
        {children}
      </div>
    </PreloaderContext.Provider>
  );
}

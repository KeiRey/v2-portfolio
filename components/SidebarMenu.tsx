'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FiX } from 'react-icons/fi';
import { usePathname } from 'next/navigation';
import { usePreloader } from '@/components/Preloader';
import MagnetButton from '@/components/MagnetButton';
import { triggerCommandPalette } from '@/components/CommandPalette';

export const triggerSidebarMenu = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-sidebar-menu'));
  }
};

interface MenuLinkProps {
  title: string;
  href: string;
  index: number;
  isActive: boolean;
  onClick: (e: React.MouseEvent) => void;
}

const MenuLink = ({ title, href, index, isActive, onClick }: MenuLinkProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 80, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: index * 0.05 + 0.1 }}
      className="relative"
    >
      <a
        href={href}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="cursor-target text-4xl md:text-5xl font-light text-[#f5f4ed]/80 hover:text-white transition-colors py-2 block relative pl-6 select-none cursor-pointer"
      >
        {/* Active / Hover dot indicator */}
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={isActive || isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="absolute left-0 top-[52%] -translate-y-1/2 w-2 h-2 rounded-full bg-white"
        />
        {title}
      </a>
    </motion.div>
  );
};

export default function SidebarMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { navigateTo } = usePreloader();

  // Handle custom open event from page headers on mobile
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-sidebar-menu', handleOpen);
    return () => window.removeEventListener('open-sidebar-menu', handleOpen);
  }, []);

  // Show open button after scrolling down past 150px
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initially
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when sidebar is open (without conflicting with Lenis)
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('lenis-stopped');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.classList.remove('lenis-stopped');
      document.body.style.overflow = '';
    }
    return () => {
      document.body.classList.remove('lenis-stopped');
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const menuLinks = [
    { title: 'Home', href: '/' },
    { title: 'Article', href: '/article' },
    { title: 'Contact', href: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      navigateTo(href);
    }, 400);
  };

  const getIsActive = (linkHref: string) => {
    if (linkHref === '/') {
      return pathname === '/';
    }
    return pathname === linkHref || pathname.startsWith(linkHref + '/');
  };

  return (
    <>
      {/* Floating Menu Button (Visible after scrolling past 150px) */}
      <AnimatePresence>
        {isScrolled && !isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-6 right-6 z-[1990] md:top-8 md:right-8"
          >
            <MagnetButton padding={50} magnetStrength={3} className="cursor-pointer">
              <button
                onClick={() => setIsOpen(true)}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#1c1c1c] hover:bg-[#2c2c2c] text-white flex flex-col gap-1.5 justify-center items-center border border-white/10 shadow-xl transition-colors cursor-pointer"
              >
                <span className="w-6 h-[2px] bg-white rounded-full"></span>
                <span className="w-6 h-[2px] bg-white rounded-full"></span>
              </button>
            </MagnetButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Close Button (Active when sidebar is open) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0, rotate: 45 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-6 right-6 z-[2020] md:top-8 md:right-8"
          >
            <MagnetButton padding={50} magnetStrength={3} className="cursor-pointer">
              <button
                onClick={() => setIsOpen(false)}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#455ce9] hover:bg-[#344bc7] text-white flex items-center justify-center shadow-2xl transition-colors cursor-pointer"
              >
                <FiX className="text-xl md:text-2xl" />
              </button>
            </MagnetButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Overlay and Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-[1999]"
            />

            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-0 right-0 h-screen w-full sm:w-[480px] bg-[#1c1c1c] text-white z-[2010] shadow-2xl flex flex-col justify-between p-8 md:p-16 pt-24 md:pt-32"
            >
              {/* Navigation Section */}
              <div className="flex flex-col gap-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#f5f4ed]/30 mb-2">Navigation</p>
                  <div className="w-full h-[1px] bg-white/10" />
                </div>
                <nav className="flex flex-col gap-4 md:gap-6 mt-4">
                  {menuLinks.map((link, idx) => (
                    <MenuLink
                      key={link.title}
                      title={link.title}
                      href={link.href}
                      index={idx}
                      isActive={getIsActive(link.href)}
                      onClick={(e) => handleLinkClick(e, link.href)}
                    />
                  ))}
                  
                  <motion.div
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 80, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: menuLinks.length * 0.05 + 0.1 }}
                    className="relative"
                  >
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        setTimeout(() => {
                          triggerCommandPalette();
                        }, 400);
                      }}
                      className="cursor-target text-4xl md:text-5xl font-light text-[#f5f4ed]/50 hover:text-white transition-colors py-2 block relative pl-6 select-none cursor-pointer text-left bg-transparent border-none outline-none w-full"
                      data-cursor-text="SEARCH"
                    >
                      Search <span className="text-xl md:text-2xl opacity-60">⌘K</span>
                    </button>
                  </motion.div>
                </nav>
              </div>

              {/* Socials Section */}
              <div className="flex flex-col gap-4 mt-auto">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#f5f4ed]/30 mb-2">Socials</p>
                  <div className="w-full h-[1px] bg-white/10 mb-4" />
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-light text-[#f5f4ed]/60">
                  <a
                    href="https://www.instagram.com/keimaaal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.linkedin.com/in/keimalreyyan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-300"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

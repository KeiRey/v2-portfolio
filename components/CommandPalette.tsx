'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FiSearch, 
  FiHome, 
  FiBookOpen, 
  FiMail, 
  FiSun, 
  FiMoon, 
  FiCopy, 
  FiX, 
  FiCornerDownLeft, 
  FiLinkedin, 
  FiGithub,
  FiAward
} from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { usePreloader } from '@/components/Preloader';
import { useTheme } from '@/contexts/ThemeContext';
import { articles } from '@/data/article';

// Export a custom helper to trigger the command palette from other components
export const triggerCommandPalette = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  }
};

interface CommandItem {
  id: string;
  title: string;
  description: string;
  category: 'Pages' | 'Actions' | 'Projects' | 'Socials';
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
  cursorText: string;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  
  const { navigateTo } = usePreloader();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  // Handle open/close custom event
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setQuery('');
      setSelectedIndex(0);
    };

    window.addEventListener('open-command-palette', handleOpenEvent);
    return () => window.removeEventListener('open-command-palette', handleOpenEvent);
  }, []);

  // Global keydown listeners for Cmd+K and arrow keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Cmd + K or Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
        setQuery('');
        setSelectedIndex(0);
      }

      if (!isOpen) return;

      // Handle close
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      }

      // Handle select action
      if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }

      // Handle arrow keys
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < filteredCommands.length - 1 ? prev + 1 : 0
        );
      }
      
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : filteredCommands.length - 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, query]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('lenis-stopped');
      document.body.style.overflow = 'hidden';
      // Auto focus input
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.classList.remove('lenis-stopped');
      document.body.style.overflow = '';
    }
    return () => {
      document.body.classList.remove('lenis-stopped');
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Scroll active item into view
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex, isOpen]);

  // Dynamic lists of commands
  const commands = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      // Navigation Pages
      {
        id: 'nav-home',
        title: 'Home Page',
        description: 'Navigate to the main landing page',
        category: 'Pages',
        icon: <FiHome className="text-lg" />,
        action: () => {
          navigateTo('/');
          setIsOpen(false);
        },
        shortcut: 'H',
        cursorText: 'GO'
      },
      {
        id: 'nav-articles',
        title: 'Projects & Case Studies',
        description: 'Browse all projects and articles',
        category: 'Pages',
        icon: <FiBookOpen className="text-lg" />,
        action: () => {
          navigateTo('/article');
          setIsOpen(false);
        },
        shortcut: 'P',
        cursorText: 'GO'
      },
      {
        id: 'nav-contact',
        title: 'Contact Page',
        description: 'Get in touch for collaborations',
        category: 'Pages',
        icon: <FiMail className="text-lg" />,
        action: () => {
          navigateTo('/contact');
          setIsOpen(false);
        },
        shortcut: 'C',
        cursorText: 'GO'
      },

      // Actions
      {
        id: 'act-theme',
        title: 'Toggle Theme Mode',
        description: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`,
        category: 'Actions',
        icon: theme === 'light' ? <FiMoon className="text-lg text-[#eb5e55] dark:text-[#D97757]" /> : <FiSun className="text-lg text-[#eb5e55] dark:text-[#D97757]" />,
        action: () => {
          toggleTheme();
          // Keep palette open for feedback, but reset selection to updated item
        },
        shortcut: 'T',
        cursorText: 'RUN'
      },
      {
        id: 'act-copy-email',
        title: 'Copy Email Address',
        description: 'reyyankeimal1@gmail.com',
        category: 'Actions',
        icon: <FiCopy className="text-lg" />,
        action: () => {
          navigator.clipboard.writeText('reyyankeimal1@gmail.com');
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        },
        shortcut: 'E',
        cursorText: 'COPY'
      },

      // Socials
      {
        id: 'social-linkedin',
        title: 'LinkedIn Profile',
        description: 'Open professional network in new tab',
        category: 'Socials',
        icon: <FiLinkedin className="text-lg" />,
        action: () => {
          window.open('https://www.linkedin.com/in/keimalreyyan/', '_blank', 'noopener,noreferrer');
          setIsOpen(false);
        },
        cursorText: 'OPEN'
      },
      {
        id: 'social-github',
        title: 'GitHub Profile',
        description: 'Open source repositories and contributions',
        category: 'Socials',
        icon: <FiGithub className="text-lg" />,
        action: () => {
          window.open('https://github.com/keirey', '_blank', 'noopener,noreferrer');
          setIsOpen(false);
        },
        cursorText: 'OPEN'
      }
    ];

    // Map projects from database
    articles.forEach(project => {
      list.push({
        id: `project-${project.slug}`,
        title: project.title,
        description: `${project.description} • ${project.techStack.slice(0, 2).join(', ')}`,
        category: 'Projects',
        icon: <FiAward className="text-lg text-primary" />,
        action: () => {
          navigateTo(`/article/${project.slug}`);
          setIsOpen(false);
        },
        cursorText: 'VIEW'
      });
    });

    return list;
  }, [theme, toggleTheme, navigateTo]);

  // Filter commands by search query
  const filteredCommands = useMemo(() => {
    if (!query) return commands;
    const cleanQuery = query.toLowerCase().trim();
    return commands.filter(cmd => 
      cmd.title.toLowerCase().includes(cleanQuery) ||
      cmd.description.toLowerCase().includes(cleanQuery) ||
      cmd.category.toLowerCase().includes(cleanQuery)
    );
  }, [commands, query]);

  // Reset index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Toast notification alert on copy
  return (
    <>
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] px-6 py-3 bg-[#1c1c1c] text-white border border-[#ffffff]/10 rounded-full shadow-2xl font-mono text-xs flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            Email copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9900] overflow-hidden" data-lenis-prevent>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#0d0d0c]/70 backdrop-blur-md"
            />

            {/* Modal Dialog Container */}
            <div className="absolute inset-0 flex items-start justify-center pt-[12vh] px-4 md:px-0">
              <motion.div
                data-lenis-prevent
                initial={{ scale: 0.96, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.97, opacity: 0, y: 10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-2xl bg-secondary/95 dark:bg-[#1a1a19] text-foreground border border-foreground/10 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col font-sans max-h-[70vh]"
              >
                
                {/* Search Bar Input */}
                <div className="relative flex items-center p-4 border-b border-foreground/10 dark:border-white/10">
                  <FiSearch className="absolute left-6 text-foreground/50 text-lg" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type a command or search projects..."
                    className="w-full bg-transparent pl-12 pr-12 py-2 text-base outline-none text-foreground placeholder-foreground/40 font-light"
                  />
                  
                  {/* Close Helper Button */}
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="absolute right-6 text-foreground/40 hover:text-foreground p-1 hover:bg-foreground/5 rounded-md transition-colors"
                  >
                    <FiX />
                  </button>
                </div>

                {/* Commands Result List */}
                <div 
                  ref={listRef}
                  className="flex-1 overflow-y-auto p-3 flex flex-col gap-1.5"
                >
                  {filteredCommands.length > 0 ? (
                    // Group results or list them flatly
                    filteredCommands.map((cmd, index) => {
                      const isActive = index === selectedIndex;
                      
                      return (
                        <div
                          key={cmd.id}
                          data-active={isActive}
                          onClick={() => cmd.action()}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={`cursor-pointer flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-150 ${
                            isActive 
                              ? 'bg-foreground/10 dark:bg-white/10 text-foreground scale-[1.005]' 
                              : 'text-foreground/70 hover:bg-foreground/5 dark:hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            {/* Icon Wrapper */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                              isActive
                                ? 'bg-primary/20 border-primary text-primary'
                                : 'bg-background/80 border-foreground/5 text-foreground/60'
                            }`}>
                              {cmd.icon}
                            </div>
                            
                            {/* Title & Description */}
                            <div className="flex flex-col">
                              <span className="text-sm font-medium leading-tight">
                                {cmd.title}
                              </span>
                              <span className="text-xs text-foreground/50 dark:text-foreground/40 mt-0.5 font-light">
                                {cmd.description}
                              </span>
                            </div>
                          </div>

                          {/* Keyboard Shortcuts or Navigation indicator */}
                          <div className="flex items-center gap-2">
                            {cmd.shortcut ? (
                              <kbd className="hidden sm:inline-block px-2 py-1 bg-background/50 border border-foreground/10 dark:border-white/10 rounded font-mono text-[10px] text-foreground/50 tracking-wider">
                                {cmd.shortcut}
                              </kbd>
                            ) : null}
                            {isActive && (
                              <FiCornerDownLeft className="text-xs text-primary/80 animate-pulse" />
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    // Empty state search
                    <div className="py-12 flex flex-col items-center justify-center text-center px-4">
                      <FiSearch className="text-3xl text-foreground/20 mb-3" />
                      <p className="text-sm font-medium text-foreground/60">No results found for "{query}"</p>
                      <p className="text-xs text-foreground/40 mt-1">Try searching for pages, actions, or specific technologies.</p>
                    </div>
                  )}
                </div>

                {/* Footer Controls Help */}
                <div className="px-5 py-3 border-t border-foreground/10 dark:border-white/10 bg-foreground/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-foreground/40">
                  <div className="flex items-center gap-4">
                    <span>↑↓ Navigate</span>
                    <span>Enter Select</span>
                    <span>Esc Close</span>
                  </div>
                  <div className="hidden sm:block">
                    <span>Press <kbd className="bg-background/50 border border-foreground/10 px-1 py-0.5 rounded">⌘K</kbd> to toggle</span>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

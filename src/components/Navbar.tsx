import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { createPortal } from "react-dom";
import Logo from "./Logo";

const links = [
  { label: "How it works", href: "/#how" },
  { label: "What's inside", href: "/#inside" },
  { label: "Why it pays", href: "/#earn" },
  { label: "Compliance", href: "/#compliant" },
];

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setIsOpen(false), [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-ink-950/80 backdrop-blur-md border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
        <Link to="/" className="relative z-50 text-2xl md:text-[26px]">
          <Logo />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="/#inquiry"
            className="px-5 py-2.5 rounded-full font-semibold text-white bg-neon-pink/90 hover:bg-neon-pink transition-all hover:scale-105"
            style={{ boxShadow: "0 0 18px rgba(255,45,168,0.5)" }}
          >
            Request a machine
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden relative z-50 p-2 text-slate-200 hover:text-neon-pink transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div className="fixed inset-0 z-[9999] md:hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
                  onClick={() => setIsOpen(false)}
                />
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="absolute top-0 right-0 bottom-0 w-[300px] bg-ink-800 border-l border-white/10 shadow-2xl flex flex-col"
                >
                  <div className="flex justify-end p-6">
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 text-slate-300 hover:text-neon-pink transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-7 px-8 pt-2">
                    {links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setIsOpen(false)}
                        className="text-xl font-display font-semibold text-white hover:text-neon-cyan transition-colors"
                      >
                        {l.label}
                      </a>
                    ))}
                    <a
                      href="/#inquiry"
                      onClick={() => setIsOpen(false)}
                      className="mt-2 px-8 py-4 rounded-full bg-neon-pink text-white text-center font-bold transition-all active:scale-95"
                      style={{ boxShadow: "0 0 18px rgba(255,45,168,0.5)" }}
                    >
                      Request a machine
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </nav>
  );
};

export default Navbar;

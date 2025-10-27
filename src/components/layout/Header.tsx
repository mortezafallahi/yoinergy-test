// src/components/layout/Header.tsx
"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "@/hooks/useScroll";
import { navLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import MobileNav from "./MobileNav";
import { useAppStore } from "@/store/app-store";

const Header = () => {
  const scrolled = useScroll(50);
  const { isMenuOpen, toggleMenu } = useAppStore();

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 3.5, ease: "easeOut" }} // delay برای نمایش بعد از preloader
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-300",
          scrolled
            ? "h-16 bg-white/80 shadow-md backdrop-blur-sm"
            : "h-20 bg-transparent"
        )}
      >
        <div className="container mx-auto flex h-full items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-[#0D2F36]">
            YOINERGY
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-x-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-[#0D2F36]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-x-4">
            <Button className="hidden rounded-full sm:flex" variant="default">
              دریافت مشاوره
            </Button>

            <button onClick={toggleMenu} className="z-50 md:hidden">
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.div
                    key="x"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu
                      className={cn(
                        "h-6 w-6",
                        scrolled ? "text-gray-800" : "text-gray-800" // در آینده میتونیم رنگش رو برای حالت شفاف تغییر بدیم
                      )}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Component */}
      <AnimatePresence mode="wait">
        {isMenuOpen && <MobileNav />}
      </AnimatePresence>
    </>
  );
};

export default Header;

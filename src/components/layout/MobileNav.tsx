// src/components/layout/MobileNav.tsx
"use client";

import { motion } from "framer-motion";
import { navLinks } from "@/constants";
import Link from "next/link";
import { useAppStore } from "@/store/app-store";

const menuVariants = {
  hidden: {
    clipPath: "circle(10px at 90% 40px)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
  visible: {
    clipPath: "circle(150% at 85% 40px)",
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2,
    },
  },
};

const listVariants = {
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
  },
  hidden: {},
};

const itemVariants = {
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  hidden: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

const MobileNav = () => {
  const { toggleMenu } = useAppStore();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={menuVariants}
      className="fixed inset-0 z-40 bg-[#0D2F36] text-white"
    >
      <motion.ul
        variants={listVariants}
        className="flex h-full flex-col items-center justify-center gap-y-8"
      >
        {navLinks.map((link) => (
          <motion.li key={link.href} variants={itemVariants}>
            <Link
              href={link.href}
              className="text-3xl font-medium"
              onClick={toggleMenu} // با کلیک روی هر لینک، منو بسته بشه
            >
              {link.label}
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default MobileNav;

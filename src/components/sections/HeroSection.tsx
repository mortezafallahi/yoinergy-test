// src/components/sections/HeroSection.tsx
"use client";

import { motion } from "framer-motion";
import { AnimatedText } from "../animations/AnimatedText";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div
        className="absolute inset-0 z-[-1]"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container mx-auto px-4 text-center text-white"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.2, delayChildren: 3.8 } },
        }}
      >
        {/* Main Title */}
        <AnimatedText
          el="h1"
          text="انرژی پایدار برای آینده روشن"
          className="mb-4 text-4xl font-extrabold md:text-6xl lg:text-7xl"
          stagger={0.015} // سرعت انیمیشن حرف به حرف
        />

        {/* Subtitle */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="mx-auto max-w-2xl text-base text-gray-200 md:text-lg"
        >
          راهکارهای نوین خورشیدی یونرژی | کاهش هزینه | افزایش امنیت | حفظ محیط
          زیست
        </motion.p>

        {/* Scroll Down Indicator */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 1, delay: 1 } },
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            <ArrowDown className="h-8 w-8 text-white" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

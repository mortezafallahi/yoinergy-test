// src/components/layout/Preloader.tsx

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// این پراپ رو برای این تعریف می‌کنیم که به layout بگیم لودینگ تموم شده
interface PreloaderProps {
  onLoadingComplete: () => void;
}

const Preloader = ({ onLoadingComplete }: PreloaderProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // شبیه‌سازی لودینگ با یک شمارنده
    const interval = setInterval(() => {
      setCount((prevCount) => {
        if (prevCount >= 100) {
          clearInterval(interval);
          // یک تاخیر کوتاه بعد از ۱۰۰٪ شدن برای حس بهتر
          setTimeout(onLoadingComplete, 800);
          return 100;
        }
        return prevCount + 1;
      });
    }, 25); // سرعت شمارش رو با این عدد تنظیم کن

    // پاکسازی interval در زمان unmount شدن کامپوننت
    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  // انیمیشن برای کل صفحه Preloader (حرکت به بالا و محو شدن)
  const slideUp = {
    initial: {
      top: 0,
    },
    exit: {
      top: "-100vh",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
    },
  };

  // انیمیشن برای نام پروژه (حرف به حرف)
  const title = "YOINERGY";
  const titleVariants = {
    initial: {
      opacity: 1,
    },
    animate: {
      opacity: 1,
      transition: {
        delayChildren: 0.4,
        staggerChildren: 0.08, // تاخیر بین هر حرف
      },
    },
  };

  const letterVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        ease: "easeOut",
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D2F36] text-white"
    >
      <motion.h1
        variants={titleVariants}
        initial="initial"
        animate="animate"
        className="mb-4 text-5xl font-bold md:text-7xl"
      >
        {title.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letterVariants}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>

      <div className="absolute bottom-10 w-full max-w-sm px-4">
        <div className="h-1 w-full bg-white/10">
          <motion.div
            className="h-1 bg-[#FFC700]"
            initial={{ width: "0%" }}
            animate={{ width: `${count}%` }}
            transition={{ duration: 0.2, ease: "linear" }}
          />
        </div>
        <p className="mt-2 text-center text-sm font-light text-white/50">
          درحال بارگذاری آینده‌ای روشن... {count}%
        </p>
      </div>
    </motion.div>
  );
};

export default Preloader;

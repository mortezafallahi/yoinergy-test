// src/hooks/useScroll.tsx
"use client";

import { useState, useEffect } from "react";

export const useScroll = (threshold = 10) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // فراخوانی اولیه برای چک کردن وضعیت در زمان لود صفحه
    handleScroll();

    // پاکسازی event listener در زمان unmount شدن کامپوننت
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
};

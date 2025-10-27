// src/components/layout/SmoothScroller.tsx

"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const SmoothScroller = () => {
  useEffect(() => {
    // ساخت یک نمونه جدید از Lenis
    const lenis = new Lenis({
      duration: 1.2, // سرعت انیمیشن اسکرول (عدد بیشتر = نرم‌تر)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // یک تابع easing سفارشی
      smoothTouch: true, // فعال کردن اسکرول نرم برای دستگاه‌های لمسی
    });

    // این تابع در هر فریم انیمیشن اجرا میشه
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    // شروع حلقه انیمیشن
    requestAnimationFrame(raf);

    // این بخش خیلی مهمه:
    // وقتی کامپوننت از بین میره (مثلا در هنگام تغییر صفحه)،
    // باید نمونه Lenis رو از بین ببریم تا از مشکلات حافظه جلوگیری کنیم.
    return () => {
      lenis.destroy();
    };
  }, []); // [] یعنی این useEffect فقط یک بار بعد از رندر اولیه اجرا میشه

  // این کامپوننت هیچ چیزی رو روی صفحه رندر نمیکنه
  return null;
};

export default SmoothScroller;

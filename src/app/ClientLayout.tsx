// src/app/ClientLayout.tsx

"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/layout/Preloader";
import SmoothScroller from "@/components/layout/SmoothScroller"; // <-- ایمپورت کن
import { Providers } from "./providers";
import Header from "@/components/layout/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isLoading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && <Header />}

      {/* اسکرول نرم رو به کل اپلیکیشن اضافه می‌کنیم */}
      <SmoothScroller />

      <main>
        <Providers>{children}</Providers>
      </main>
    </>
  );
}

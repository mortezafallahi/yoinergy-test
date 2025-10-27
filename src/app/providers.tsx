// src/app/providers.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";

export function Providers({ children }: { children: ReactNode }) {
  // یک نمونه از QueryClient رو فقط یک بار با useState می‌سازیم
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // تنظیمات پیش‌فرض برای react-query
            staleTime: 5 * 60 * 1000, // 5 دقیقه
            refetchOnWindowFocus: false, // جلوگیری از fetch مجدد با فوکوس روی پنجره
          },
        },
      })
  );

  // اینجا در آینده می‌تونیم Providerهای دیگه‌ای هم اضافه کنیم
  // مثلا برای Theme (تم تاریک/روشن)

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";
import { fontPrimary } from "@/config/fonts";

export const metadata: Metadata = {
  title: "Yoinergy - انرژی خورشیدی برای آینده‌ای روشن",
  description: "راهکارهای نوین انرژی خورشیدی و پنل‌های خورشیدی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="fa"
      dir="rtl"
      className={fontPrimary.className}
    >
      <body suppressHydrationWarning={true}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

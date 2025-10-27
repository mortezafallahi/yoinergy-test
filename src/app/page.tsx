import HeroSection from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* این بخش رو برای تست اسکرول اضافه می‌کنیم */}
      <div className="h-screen bg-gray-100">
        <h2 className="pt-20 text-center text-4xl font-bold">بخش بعدی سایت</h2>
      </div>
    </>
  );
}

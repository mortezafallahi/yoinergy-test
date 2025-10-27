import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";

export default function Home() {
  return (
    <>
      <HeroSection
        media={{ imgUrl: "/images/hero-background.jpg" }} // یا videoUrl: '/videos/hero-video.mp4'
        heading="انرژی پایدار برای آینده روشن"
        subheading="راهکارهای نوین خورشیدی یونرژی"
      >
        <AboutSection />
      </HeroSection>

      {/* بخش‌های بعدی سایت در اینجا قرار خواهند گرفت */}
      <div className="h-screen bg-gray-100">
        <h2 className="pt-20 text-center text-4xl font-bold">بخش بعدی سایت</h2>
      </div>
    </>
  );
}

import HeroSection from "@/components/HeroSection";
import FeatureCards from "@/components/FeatureCards";
import EducationSystem from "@/components/EducationSystem";
import StudentCities from "@/components/StudentCities";
import StudentLife from "@/components/StudentLife";

export default function Index() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      <FeatureCards />
      <EducationSystem />
      <StudentCities />
      <StudentLife />
    </div>
  );
}

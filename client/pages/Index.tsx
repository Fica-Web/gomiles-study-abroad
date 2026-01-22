import HeroSection from "@/components/HeroSection";
import FeatureCards from "@/components/FeatureCards";
import EducationSystem from "@/components/EducationSystem";
import PartnerUniversities from "@/components/PartnerUniversities";
import PopularPrograms from "@/components/PopularPrograms";
import StudentCities from "@/components/StudentCities";
import FeesTable from "@/components/FeesTable";
import ScholarshipsSection from "@/components/ScholarshipsSection";
import AdmissionProcess from "@/components/AdmissionProcess";
import StudentLife from "@/components/StudentLife";
import LeadGenerationForm from "@/components/LeadGenerationForm";

export default function Index() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Why Study in Turkey */}
      <FeatureCards />

      {/* Turkish Higher Education System */}
      <EducationSystem />

      {/* Top Partner Universities */}
      <PartnerUniversities />

      {/* Popular Programs */}
      <PopularPrograms />

      {/* Best Student Cities */}
      <StudentCities />

      {/* Tuition Fees & Living Costs */}
      <FeesTable />

      {/* Scholarships */}
      <ScholarshipsSection />

      {/* Admission & Visa Process */}
      <AdmissionProcess />

      {/* Work & Student Life */}
      <StudentLife />

      {/* Lead Generation Form */}
      <LeadGenerationForm />
    </div>
  );
}

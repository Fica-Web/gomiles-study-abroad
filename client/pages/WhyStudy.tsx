import PageHeader from "@/components/PageHeader";
import FeatureCards from "@/components/FeatureCards";
import EducationSystem from "@/components/EducationSystem";
import StudentCities from "@/components/StudentCities";
import StudentLife from "@/components/StudentLife";

export default function WhyStudy() {
    return (
        <div className="w-full">
            <PageHeader
                title="Why Study in Turkey?"
                description="Discover a unique blend of east and west, high-quality education, and rich cultural heritage."
            />

            <FeatureCards />
            <EducationSystem />
            <StudentCities />
            <StudentLife />
        </div>
    );
}

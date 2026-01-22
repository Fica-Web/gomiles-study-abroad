import PageHeader from "@/components/PageHeader";
import PopularPrograms from "@/components/PopularPrograms";

export default function Programs() {
    return (
        <div className="w-full">
            <PageHeader
                title="Academic Programs"
                description="Explore a wide range of undergraduate and graduate programs tailored to your career goals."
            />

            <PopularPrograms />
        </div>
    );
}

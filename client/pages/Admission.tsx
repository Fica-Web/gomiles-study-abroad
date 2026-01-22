import PageHeader from "@/components/PageHeader";
import AdmissionProcess from "@/components/AdmissionProcess";

export default function Admission() {
    return (
        <div className="w-full">
            <PageHeader
                title="Admission Process"
                description="A step-by-step guide to applying for your dream university and obtaining your student visa."
            />

            <AdmissionProcess />
        </div>
    );
}

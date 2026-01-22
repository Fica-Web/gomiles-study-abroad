import PageHeader from "@/components/PageHeader";
import LeadGenerationForm from "@/components/LeadGenerationForm";

export default function Contact() {
    return (
        <div className="w-full">
            <PageHeader
                title="Contact Us"
                description="Get in touch with our expert counselors for personalized guidance and support."
            />

            <LeadGenerationForm />
        </div>
    );
}

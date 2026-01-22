import PageHeader from "@/components/PageHeader";
import PartnerUniversities from "@/components/PartnerUniversities";

export default function Universities() {
    return (
        <div className="w-full">
            <PageHeader
                title="Partner Universities"
                description="We collaborate with Turkey's most prestigious institutions to offer you the best education."
            />

            <PartnerUniversities />
        </div>
    );
}

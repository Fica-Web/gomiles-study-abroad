import PageHeader from "@/components/PageHeader";
import FeesTable from "@/components/FeesTable";
import ScholarshipsSection from "@/components/ScholarshipsSection";

export default function Fees() {
    return (
        <div className="w-full">
            <PageHeader
                title="Fees & Scholarships"
                description="Affordable tuition fees and various scholarship opportunities to support your education."
            />

            <FeesTable />
            <ScholarshipsSection />
        </div>
    );
}

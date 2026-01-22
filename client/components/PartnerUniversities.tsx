import UniversityCard from "./UniversityCard";

const universities = [
  {
    name: "Istanbul Medipol University",
    location: "Istanbul",
    founded: 2008,
    specialties: ["Medicine", "Dentistry", "Engineering"],
  },
  {
    name: "Bahcesehir University",
    location: "Istanbul",
    founded: 1998,
    specialties: ["Business", "Engineering", "Law"],
  },
  {
    name: "Istanbul Aydin University",
    location: "Istanbul",
    founded: 2007,
    specialties: ["Medicine", "Engineering", "Architecture"],
  },
  {
    name: "Istanbul Okan University",
    location: "Istanbul",
    founded: 1999,
    specialties: ["Medicine", "Pharmacy", "Business"],
  },
  {
    name: "Altinbas University",
    location: "Istanbul",
    founded: 2007,
    specialties: ["Medicine", "Dentistry", "Health Sciences"],
  },
  {
    name: "Nisantasi University",
    location: "Istanbul",
    founded: 2000,
    specialties: ["Business", "Engineering", "Communications"],
  },
  {
    name: "Uskudar University",
    location: "Istanbul",
    founded: 2011,
    specialties: ["Medicine", "Psychology", "Engineering"],
  },
  {
    name: "Yildirim Beyazit University",
    location: "Ankara",
    founded: 1992,
    specialties: ["Engineering", "Business", "Law"],
  },
];

export default function PartnerUniversities() {
  return (
    <section id="universities" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Top Partner <span className="text-primary">Universities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Partner with leading institutions across Turkey recognized for academic excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {universities.map((uni, index) => (
            <UniversityCard
              key={index}
              name={uni.name}
              location={uni.location}
              founded={uni.founded}
              specialties={uni.specialties}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import CityCard from "./CityCard";

const cities = [
  {
    name: "Istanbul",
    description: "The vibrant capital bridging Europe and Asia",
    highlights: ["Modern infrastructure", "Cultural diversity", "Nightlife", "International community"],
    studentLife:
      "Largest student hub with endless entertainment, restaurants, and networking opportunities",
  },
  {
    name: "Ankara",
    description: "The political and administrative heart of Turkey",
    highlights: ["Government center", "Academic focus", "Affordable living", "Parks and museums"],
    studentLife:
      "Calm and studious atmosphere perfect for focused education and career development",
  },
  {
    name: "Izmir",
    description: "Coastal city known for its progressive culture",
    highlights: ["Beach access", "Mediterranean lifestyle", "Modern amenities", "Student-friendly"],
    studentLife:
      "Relaxed coastal living with beautiful beaches, cafes, and a young, vibrant student community",
  },
  {
    name: "Bursa",
    description: "Historical city with educational excellence",
    highlights: ["Green spaces", "Low cost of living", "Historical sites", "Education hub"],
    studentLife:
      "More affordable than major cities with excellent universities and welcoming local culture",
  },
  {
    name: "Antalya",
    description: "Mediterranean resort city with modern universities",
    highlights: ["Beach tourism", "Year-round sunshine", "Modern facilities", "Tourism economy"],
    studentLife:
      "Perfect for students seeking warm weather, beaches, and a more relaxed pace of life",
  },
];

export default function StudentCities() {
  return (
    <section id="cities" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Best Student <span className="text-primary">Cities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the most student-friendly cities across Turkey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {cities.map((city, index) => (
            <CityCard
              key={index}
              name={city.name}
              description={city.description}
              highlights={city.highlights}
              studentLife={city.studentLife}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

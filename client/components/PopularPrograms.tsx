import ProgramCard from "./ProgramCard";

const programs = [
  {
    category: "Medicine & Health",
    icon: "⚕️",
    description: "World-class medical education with modern facilities",
    programs: ["MBBS (Medicine)", "Dentistry", "Pharmacy", "Health Sciences"],
  },
  {
    category: "Engineering",
    icon: "🏗️",
    description: "Advanced engineering programs with industry focus",
    programs: [
      "Civil Engineering",
      "Mechanical Engineering",
      "Software Engineering",
      "Electrical Engineering",
    ],
  },
  {
    category: "Business & Management",
    icon: "💼",
    description: "MBA and business programs for career advancement",
    programs: ["Business Administration", "MBA", "Finance", "International Business"],
  },
  {
    category: "Technology & Data",
    icon: "💻",
    description: "Cutting-edge programs in technology and analytics",
    programs: [
      "Computer Science",
      "Data Science",
      "Information Technology",
      "Cybersecurity",
    ],
  },
  {
    category: "Design & Architecture",
    icon: "🎨",
    description: "Creative programs with modern design approach",
    programs: ["Architecture", "Interior Design", "Graphic Design", "Industrial Design"],
  },
  {
    category: "Social Sciences",
    icon: "👥",
    description: "Programs exploring human behavior and society",
    programs: ["Psychology", "International Relations", "Sociology", "Communications"],
  },
];

export default function PopularPrograms() {
  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Popular <span className="text-primary">Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Wide range of programs across various disciplines and specializations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <ProgramCard
              key={index}
              category={program.category}
              programs={program.programs}
              icon={program.icon}
              description={program.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

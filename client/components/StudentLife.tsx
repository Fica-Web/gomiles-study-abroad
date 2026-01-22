import { Briefcase, Heart, Users, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Work Opportunities",
    description:
      "International students can work up to 20 hours per week during semester and full-time during holidays. Gain valuable experience while studying.",
    details: [
      "On-campus employment",
      "Off-campus opportunities",
      "Internships in your field",
      "Post-graduation work permit",
    ],
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Student Life & Community",
    description:
      "Join vibrant student communities with clubs, activities, sports, and cultural events. Make friends from around the world.",
    details: [
      "Student clubs & societies",
      "Sports & fitness facilities",
      "Cultural events & festivals",
      "International student groups",
    ],
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Healthcare & Support",
    description:
      "Access affordable healthcare facilities and comprehensive student support services for your wellbeing.",
    details: [
      "University health center",
      "Affordable health insurance",
      "Mental health support",
      "Emergency assistance",
    ],
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Career Development",
    description:
      "Career counseling, resume workshops, job fairs, and networking events to prepare for your future.",
    details: [
      "Career counseling services",
      "Resume & interview workshops",
      "Job placement assistance",
      "Alumni network access",
    ],
  },
];

export default function StudentLife() {
  return (
    <section id="student-life" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Work & Student <span className="text-primary">Life</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beyond education - explore opportunities and build your future in Turkey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 transition">
                {highlight.icon}
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-3">
                {highlight.title}
              </h3>

              <p className="text-muted-foreground mb-6">{highlight.description}</p>

              <div className="space-y-2">
                {highlight.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"></div>
                    <p className="text-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 border border-border rounded-xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Why Students Love Turkey
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Cost of Living", value: "50% Lower" },
              { label: "English-Friendly", value: "Most Cities" },
              { label: "Visa Validity", value: "4 Years+" },
              { label: "Job Market", value: "Growing" },
            ].map((item, index) => (
              <div key={index}>
                <p className="text-3xl font-bold text-primary mb-2">
                  {item.value}
                </p>
                <p className="text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

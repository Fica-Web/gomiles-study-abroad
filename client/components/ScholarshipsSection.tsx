import { Award, Percent, Clock, Globe } from "lucide-react";

const scholarshipTypes = [
  {
    icon: <Award className="w-8 h-8" />,
    title: "Merit-Based Scholarships",
    description:
      "Awarded based on academic excellence and test scores. Covers 25-100% of tuition fees.",
    percentage: "Up to 100%",
  },
  {
    icon: <Percent className="w-8 h-8" />,
    title: "Need-Based Scholarships",
    description:
      "Financial aid based on family income and demonstrated financial need.",
    percentage: "Up to 75%",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Early Application Discounts",
    description:
      "Special discounts for students who apply before application deadlines.",
    percentage: "5-20% off",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Turkish Government Scholarships",
    description:
      "YÖK scholarships for international students. Comprehensive coverage for selected candidates.",
    percentage: "Full tuition",
  },
];

export default function ScholarshipsSection() {
  return (
    <section id="scholarships" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Scholarships & Financial <span className="text-primary">Aid</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Multiple funding opportunities to make your education more affordable
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {scholarshipTypes.map((scholarship, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 transition">
                {scholarship.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {scholarship.title}
              </h3>
              <p className="text-muted-foreground mb-4">{scholarship.description}</p>
              <div className="pt-4 border-t border-border">
                <p className="text-sm font-semibold text-primary">
                  Coverage: <span className="text-lg">{scholarship.percentage}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-12 text-center border border-primary/20">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Check Your Eligibility
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Speak with our counselors to explore scholarship opportunities tailored to your
            profile and academic background.
          </p>
          <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition font-semibold">
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

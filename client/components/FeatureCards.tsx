import {
  GraduationCap,
  DollarSign,
  Globe,
  Shield,
  MapPin,
  Users,
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Globally Recognized Degrees",
    description: "Bologna Process compliant degrees recognized worldwide",
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Affordable Education",
    description: "Tuition fees 50-70% lower than Western universities",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "English-Taught Programs",
    description: "Study in English at leading international universities",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "No IELTS Required",
    description: "Many universities waive English language requirements",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Safe & Student-Friendly",
    description: "Welcoming environment with excellent student support",
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    title: "Strategic Location",
    description: "Gateway between Europe and Asia for opportunities",
  },
];

export default function FeatureCards() {
  return (
    <section id="why-study" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Study in <span className="text-primary">Turkey?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover why Turkey is becoming the preferred destination for thousands of international students
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/30 transition group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 transition">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

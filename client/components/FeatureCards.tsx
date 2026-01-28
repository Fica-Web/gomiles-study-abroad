import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, hoverLift } from "@/lib/motion";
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
    <section id="why-study" className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none">
            Why Study in <span className="text-primary italic">Turkey?</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium">
            Discover why Turkey is becoming the preferred destination for thousands of international students worldwide
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={hoverLift}
              className="bg-white border border-zinc-100 rounded-2xl p-8 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:border-primary/20 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Decorative background element */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors duration-500" />

              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

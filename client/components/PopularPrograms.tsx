import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";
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
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Popular <span className="text-primary italic">Programs</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium italic">
            "A wide range of programs across various disciplines and specializations"
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((program, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <ProgramCard
                category={program.category}
                programs={program.programs}
                icon={program.icon}
                description={program.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

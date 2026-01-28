import { Briefcase, Heart, Users, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, hoverLift } from "@/lib/motion";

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
    <section id="student-life" className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Work & Student <span className="text-primary italic">Life</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium italic">
            "Beyond education - explore endless opportunities and build your global future in Turkey"
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={hoverLift}
              className="bg-white border border-zinc-100 rounded-3xl p-10 hover:shadow-2xl hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                {highlight.icon}
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors">
                {highlight.title}
              </h3>

              <p className="text-zinc-500 mb-8 font-medium leading-relaxed">{highlight.description}</p>

              <div className="space-y-4">
                {highlight.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                    <p className="text-zinc-700 font-bold text-sm uppercase tracking-widest">{detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-zinc-900 text-white rounded-3xl p-12 relative overflow-hidden group shadow-2xl"
        >
          <div className="relative z-10 grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Cost of Living", value: "50% Lower" },
              { label: "English-Friendly", value: "Major Cities" },
              { label: "Post-Study Visa", value: "Up to 1 Year" },
              { label: "Global Ranking", value: "Top 500" },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <p className="text-4xl font-black text-primary mb-2 tracking-tight">
                  {item.value}
                </p>
                <p className="text-zinc-400 font-black uppercase tracking-[0.2em] text-[10px]">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

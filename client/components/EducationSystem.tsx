import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";

interface DegreeInfo {
  title: string;
  duration: string;
  description: string;
}

const degrees: DegreeInfo[] = [
  {
    title: "Bachelor's Degree",
    duration: "4 Years",
    description:
      "Undergraduate programs following the Bologna Process with recognition across Europe and beyond",
  },
  {
    title: "Medicine (MBBS)",
    duration: "6 Years",
    description:
      "Comprehensive medical education with clinical practice and international standards",
  },
  {
    title: "Dentistry",
    duration: "5 Years",
    description:
      "Dental programs with modern facilities and hands-on clinical experience",
  },
  {
    title: "Master's Degree",
    duration: "1.5 - 2 Years",
    description:
      "Advanced postgraduate programs for specialization and career advancement",
  },
  {
    title: "PhD Programs",
    duration: "3 - 5 Years",
    description:
      "Research-focused doctoral programs in various disciplines",
  },
];

export default function EducationSystem() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Turkish Higher Education <span className="text-primary italic">System</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 font-medium italic">
            "Understanding degree structures and international educational standards"
          </p>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary text-white rounded-2xl p-8 mb-12 shadow-2xl shadow-primary/20 border border-white/10"
          >
            <h3 className="text-xl font-black mb-4 tracking-tight uppercase">YÖK Regulated & Bologna Process Compliant</h3>
            <p className="text-white/80 font-medium leading-relaxed">
              All Turkish universities are regulated by YÖK (Council of Higher Education) and follow the Bologna Process, ensuring ECTS credits and degree recognition worldwide.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {degrees.map((degree, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <button
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                  className="w-full text-left group"
                >
                  <div className={`bg-white border rounded-2xl p-8 transition-all duration-500 ${expandedIndex === index
                    ? "border-primary shadow-2xl shadow-primary/10"
                    : "border-zinc-100 hover:border-primary/40 hover:shadow-xl"
                    }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className={`text-xl font-bold mb-2 transition-colors ${expandedIndex === index ? "text-primary" : "text-foreground"
                          }`}>
                          {degree.title}
                        </h3>
                        <p className="text-primary font-bold uppercase tracking-widest text-xs">{degree.duration}</p>
                      </div>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${expandedIndex === index ? "bg-primary text-white" : "bg-zinc-100 text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary"
                        }`}>
                        <ChevronDown
                          className={`transition-transform duration-500 ${expandedIndex === index ? "rotate-180" : ""
                            }`}
                          size={20}
                        />
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-8 pt-8 border-t border-zinc-100">
                            <p className="text-zinc-500 font-medium leading-relaxed">
                              {degree.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

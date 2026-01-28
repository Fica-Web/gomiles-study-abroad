import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { CheckCircle, Clock } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Profile Evaluation & Counseling",
    description:
      "Meet with our counselors to assess your academic background, goals, and preferred programs. We provide personalized guidance.",
    duration: "1-2 weeks",
  },
  {
    number: 2,
    title: "University Application",
    description:
      "We prepare and submit your application to selected universities. Track your applications and receive offer letters.",
    duration: "2-4 weeks",
  },
  {
    number: 3,
    title: "Offer Letter & Acceptance",
    description:
      "Review offer letters from universities and choose your preferred institution. Accept the offer and confirm enrollment.",
    duration: "1-2 weeks",
  },
  {
    number: 4,
    title: "Visa Document Preparation",
    description:
      "Gather required documents (acceptance letter, financial proof, passport). We guide you through the entire process.",
    duration: "2-3 weeks",
  },
  {
    number: 5,
    title: "Visa Application & Embassy Appointment",
    description:
      "Submit visa application and attend embassy interview. We provide support and interview preparation.",
    duration: "2-4 weeks",
  },
  {
    number: 6,
    title: "Visa Approval & Arrival",
    description:
      "Receive your visa approval. Plan your travel and arrival. We assist with airport transfer and initial settlement.",
    duration: "1 week",
  },
  {
    number: 7,
    title: "Residence Permit & Orientation",
    description:
      "Register for residence permit upon arrival. Attend university orientation and settle into your new home.",
    duration: "1-2 weeks",
  },
];

export default function AdmissionProcess() {
  return (
    <section id="admission" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Admission & Visa <span className="text-primary italic">Process</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium italic">
            "Step-by-step guidance through your journey to Turkish education"
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-6"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white border border-border rounded-2xl p-8 hover:shadow-xl hover:border-primary/20 transition-all duration-300 relative group"
            >
              {/* Step Number Circle */}
              <div className="absolute -left-4 top-8 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-black text-sm shadow-xl transition-transform group-hover:scale-110">
                {step.number}
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute -left-0.5 top-20 w-0.5 h-24 bg-gradient-to-b from-primary to-transparent opacity-30"></div>
              )}

              <div className="ml-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-3 group-hover:text-primary transition-colors">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    {step.title}
                  </h3>
                </div>

                <p className="text-zinc-500 mb-6 font-medium leading-relaxed">{step.description}</p>

                <div className="flex items-center gap-2 text-sm font-bold text-primary uppercase tracking-widest">
                  <Clock className="w-4 h-4" />
                  Timeline: {step.duration}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Total Timeline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-primary text-white rounded-2xl p-10 text-center shadow-2xl shadow-primary/20 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-3xl font-black mb-4 tracking-tight uppercase">
            Total Timeline: 4-6 Months
          </h3>
          <p className="text-white/80 font-medium text-lg">
            From initial consultation to arrival in Turkey and enrollment — we handle the complexity for you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

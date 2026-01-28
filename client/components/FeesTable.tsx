import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";

export default function FeesTable() {
  return (
    <section id="fees" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Tuition Fees & <span className="text-primary italic">Living Costs</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium italic">
            "Affordable education with transparent pricing and global recognition"
          </p>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-zinc-200 border border-zinc-100"
        >
          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-8 py-6 text-left font-black uppercase tracking-widest text-xs">Program Type</th>
                  <th className="px-8 py-6 text-left font-black uppercase tracking-widest text-xs">Annual Tuition</th>
                  <th className="px-8 py-6 text-left font-black uppercase tracking-widest text-xs">Monthly Living</th>
                  <th className="px-8 py-6 text-left font-black uppercase tracking-widest text-xs">Yearly Estimate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: "Bachelor's Programs", tuition: "USD 2,500 - 8,000", living: "USD 400 - 700", total: "USD 7,300 - 16,400" },
                  { type: "Master's Programs", tuition: "USD 3,000 - 9,000", living: "USD 400 - 700", total: "USD 7,800 - 17,400" },
                  { type: "Medicine / Dentistry", tuition: "USD 10,000 - 25,000", living: "USD 400 - 700", total: "USD 14,800 - 33,400", highlight: true }
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-zinc-50 hover:bg-zinc-50/80 transition-colors group ${row.highlight ? 'bg-primary/5' : ''}`}>
                    <td className="px-8 py-6 font-bold text-foreground">{row.type}</td>
                    <td className="px-8 py-6 text-zinc-500 font-medium">{row.tuition}</td>
                    <td className="px-8 py-6 text-zinc-500 font-medium">{row.living}</td>
                    <td className={`px-8 py-6 font-black ${row.highlight ? 'text-primary' : 'text-zinc-900'}`}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Table */}
          <div className="sm:hidden space-y-4 p-6">
            {[
              {
                program: "Bachelor's Programs",
                tuition: "USD 2,500 - 8,000",
                living: "USD 400 - 700",
                total: "USD 7,300 - 16,400",
              },
              {
                program: "Master's Programs",
                tuition: "USD 3,000 - 9,000",
                living: "USD 400 - 700",
                total: "USD 7,800 - 17,400",
              },
              {
                program: "Medicine / Dentistry",
                tuition: "USD 10,000 - 25,000",
                living: "USD 400 - 700",
                total: "USD 14,800 - 33,400",
                highlight: true,
              },
            ].map((row, index) => (
              <div
                key={index}
                className={`border rounded-2xl p-6 ${row.highlight ? "bg-primary/5 border-primary/20" : "border-zinc-100"
                  }`}
              >
                <h4 className="font-bold text-foreground mb-4 uppercase tracking-widest text-xs">
                  {row.program}
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400 font-medium">Tuition:</span>
                    <span className="font-bold text-foreground">{row.tuition}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400 font-medium">Living:</span>
                    <span className="font-bold text-foreground">{row.living}</span>
                  </div>
                  <div className="pt-3 border-t border-zinc-100 flex justify-between items-center mt-3">
                    <span className="text-zinc-400 font-black uppercase tracking-widest text-[10px]">Total Est.</span>
                    <span className={`font-black text-lg ${row.highlight ? "text-primary" : "text-foreground"}`}>
                      {row.total}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: "💰",
              title: "Why Affordable?",
              desc: "Lower operational costs and currency advantages make Turkish education 50-70% cheaper than Western private institutions."
            },
            {
              icon: "🏠",
              title: "Value Living",
              desc: "High quality of life on a budget - affordable housing, fresh Mediterranean food, and low-cost public transport."
            },
            {
              icon: "📊",
              title: "No Hidden Fees",
              desc: "Transparent university fee structures and fixed service charges mean you can plan your future with zero surprises."
            }
          ].map((item, i) => (
            <motion.div key={i} variants={fadeInUp} className="bg-white border border-zinc-100 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-500 inline-block">{item.icon}</div>
              <h4 className="text-xl font-bold text-foreground mb-4 tracking-tight uppercase">
                {item.title}
              </h4>
              <p className="text-zinc-500 font-medium text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

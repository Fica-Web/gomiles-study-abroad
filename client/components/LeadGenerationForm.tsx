import { useState } from "react";
import { Mail, Phone, User, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/motion";

export default function LeadGenerationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Form submitted:", formData);
    setSubmitted(true);
    setLoading(false);

    // Reset form after 5 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", program: "" });
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Start Your Journey <span className="text-primary italic">Today</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 font-medium max-w-2xl mx-auto">
            Fill out the form below to get your free counseling and personalized guidance from our experts
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 mb-12 items-stretch">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-2xl shadow-zinc-200/50 p-10 border border-zinc-100 flex flex-col justify-center"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/20">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-foreground mb-4 tracking-tight uppercase">Thank You!</h3>
                <p className="text-zinc-500 font-medium mb-8 text-lg">
                  We've received your information. Our counseling team will contact you within 24 hours.
                </p>
                <div className="bg-zinc-50 rounded-2xl p-8 border border-zinc-100">
                  <p className="font-bold text-foreground mb-4 uppercase tracking-widest text-xs">Direct Support:</p>
                  <div className="space-y-4">
                    <p className="text-zinc-600 font-medium">WhatsApp: <span className="text-primary font-black">+90 545 609 7227</span></p>
                    <p className="text-zinc-600 font-medium">Email: <span className="text-primary font-black break-all">admission@gomiles.com</span></p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black text-foreground mb-3 uppercase tracking-widest">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-4 w-5 h-5 text-zinc-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-4 bg-zinc-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-foreground mb-3 uppercase tracking-widest">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-4 w-5 h-5 text-zinc-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full pl-12 pr-4 py-4 bg-zinc-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black text-foreground mb-3 uppercase tracking-widest">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-4 w-5 h-5 text-zinc-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+90 555 000 0000"
                        className="w-full pl-12 pr-4 py-4 bg-zinc-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-foreground mb-3 uppercase tracking-widest">Interested Program</label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-4 w-5 h-5 text-zinc-400 pointer-events-none" />
                      <select
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-4 bg-zinc-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all font-medium appearance-none"
                      >
                        <option value="">Select program...</option>
                        <option value="medicine">Medicine (MBBS)</option>
                        <option value="dentistry">Dentistry</option>
                        <option value="engineering">Engineering</option>
                        <option value="business">Business & MBA</option>
                        <option value="computer-science">Computer Science</option>
                        <option value="pharmacy">Pharmacy</option>
                        <option value="architecture">Architecture</option>
                        <option value="psychology">Psychology</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300 font-black uppercase tracking-[0.2em] text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {loading ? "Processing..." : "Get Free Counseling"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-primary text-white rounded-3xl p-10 h-full flex flex-col justify-between shadow-2xl shadow-primary/20 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl transition-all duration-700 group-hover:scale-150" />

              <div className="relative z-10 space-y-10">
                <div>
                  <h3 className="text-2xl font-black mb-2 tracking-tight uppercase">Quick Help</h3>
                  <p className="text-white/70 font-medium">We're here to assist you 24/7</p>
                </div>

                <div className="space-y-8">
                  <a href="tel:+905456097227" className="flex items-center gap-6 group/link">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm group-hover/link:bg-white group-hover/link:text-primary transition-all duration-500">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white/50 uppercase tracking-widest mb-1">WhatsApp/Call</p>
                      <p className="text-xl font-bold">+90 545 609 7227</p>
                    </div>
                  </a>

                  <a href="mailto:admission@gomiles.com" className="flex items-center gap-6 group/link">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm group-hover/link:bg-white group-hover/link:text-primary transition-all duration-500">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white/50 uppercase tracking-widest mb-1">Official Support</p>
                      <p className="text-lg font-bold break-all">admission@gomiles.com</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="relative z-10 pt-10 border-t border-white/10 mt-10">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <p className="text-sm font-black uppercase tracking-widest text-white/50">Typical response: 2 Hours</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

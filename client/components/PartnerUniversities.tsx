import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import UniversityCard from "./UniversityCard";

import medipol from "../assets/universities/medipol.jpg";
import bahcesehir from "../assets/universities/Bahcesehir.jpg";
import aydin from "../assets/universities/Aydin.jpg";
import okan from "../assets/universities/Okan.jpg";
import altinbas from "../assets/universities/Altinbas.avif";
import nisantasi from "../assets/universities/Nisantasi.jpg";
import uskudar from "../assets/universities/Uskudar.jpg";
import beyazit from "../assets/universities/Yildirim Beyazit.jpg";

const universities = [
  {
    name: "Istanbul Medipol University",
    location: "Istanbul",
    founded: 2008,
    specialties: ["Medicine", "Dentistry", "Engineering"],
    image: medipol,
  },
  {
    name: "Bahcesehir University",
    location: "Istanbul",
    founded: 1998,
    specialties: ["Business", "Engineering", "Law"],
    image: bahcesehir,
  },
  {
    name: "Istanbul Aydin University",
    location: "Istanbul",
    founded: 2007,
    specialties: ["Medicine", "Engineering", "Architecture"],
    image: aydin,
  },
  {
    name: "Istanbul Okan University",
    location: "Istanbul",
    founded: 1999,
    specialties: ["Medicine", "Pharmacy", "Business"],
    image: okan,
  },
  {
    name: "Altinbas University",
    location: "Istanbul",
    founded: 2007,
    specialties: ["Medicine", "Dentistry", "Health Sciences"],
    image: altinbas,
  },
  {
    name: "Nisantasi University",
    location: "Istanbul",
    founded: 2000,
    specialties: ["Business", "Engineering", "Communications"],
    image: nisantasi,
  },
  {
    name: "Uskudar University",
    location: "Istanbul",
    founded: 2011,
    specialties: ["Medicine", "Psychology", "Engineering"],
    image: uskudar,
  },
  {
    name: "Yildirim Beyazit University",
    location: "Ankara",
    founded: 1992,
    specialties: ["Engineering", "Business", "Law"],
    image: beyazit,
  },
];

export default function PartnerUniversities() {
  return (
    <section id="universities" className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Top Partner <span className="text-primary italic">Universities</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium">
            Partner with leading institutions across Turkey recognized for academic excellence
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {universities.map((uni, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <UniversityCard
                name={uni.name}
                location={uni.location}
                founded={uni.founded}
                specialties={uni.specialties}
                image={uni.image}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

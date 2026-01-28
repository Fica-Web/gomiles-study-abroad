import { useRef } from "react";
import CityCard from "./CityCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import istanbul from "../assets/cities/istanbul.jpg";
import ankara from "../assets/cities/ankara.jpg";
import izmir from "../assets/cities/izmir.jpg";
import bursa from "../assets/cities/bursa.jpg";
import antalya from "../assets/cities/antalya.jpg";

const cities = [
  {
    name: "Istanbul",
    description: "The vibrant capital bridging Europe and Asia",
    highlights: ["Modern infrastructure", "Cultural diversity", "Nightlife", "International community"],
    studentLife:
      "Largest student hub with endless entertainment, restaurants, and networking opportunities",
    image: istanbul,
  },
  {
    name: "Ankara",
    description: "The political and administrative heart of Turkey",
    highlights: ["Government center", "Academic focus", "Affordable living", "Parks and museums"],
    studentLife:
      "Calm and studious atmosphere perfect for focused education and career development",
    image: ankara,
  },
  {
    name: "Izmir",
    description: "Coastal city known for its progressive culture",
    highlights: ["Beach access", "Mediterranean lifestyle", "Modern amenities", "Student-friendly"],
    studentLife:
      "Relaxed coastal living with beautiful beaches, cafes, and a young, vibrant student community",
    image: izmir,
  },
  {
    name: "Bursa",
    description: "Historical city with educational excellence",
    highlights: ["Green spaces", "Low cost of living", "Historical sites", "Education hub"],
    studentLife:
      "More affordable than major cities with excellent universities and welcoming local culture",
    image: bursa,
  },
  {
    name: "Antalya",
    description: "Mediterranean resort city with modern universities",
    highlights: ["Beach tourism", "Year-round sunshine", "Modern facilities", "Tourism economy"],
    studentLife:
      "Perfect for students seeking warm weather, beaches, and a more relaxed pace of life",
    image: antalya,
  },
];

export default function StudentCities() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section id="cities" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-20 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-none uppercase">
            Best Student <span className="text-primary italic">Cities</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-medium italic mb-8">
            "Explore the most vibrant and welcoming student-friendly cities across Turkey"
          </p>

          {/* Custom Navigation Buttons */}
          <div className="w-full flex justify-end -mb-10">
            <div className="hidden md:flex items-center gap-4">
              <button
                ref={prevRef}
                className="w-14 h-14 rounded-2xl border border-zinc-100 bg-white text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed group"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                ref={nextRef}
                className="w-14 h-14 rounded-2xl border border-zinc-100 bg-white text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed group"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper
            spaceBetween={24}
            slidesPerView={1.1}
            centeredSlides={false}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              // @ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              640: { slidesPerView: 2, centeredSlides: false },
              1024: { slidesPerView: 3, centeredSlides: false },
              1280: { slidesPerView: 3, centeredSlides: false },
            }}
            modules={[Autoplay, Pagination, Navigation]}
            className="w-full !pb-20"
          >
            {cities.map((city, index) => (
              <SwiperSlide key={index} className="h-auto">
                <CityCard
                  name={city.name}
                  description={city.description}
                  highlights={city.highlights}
                  studentLife={city.studentLife}
                  image={city.image}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}

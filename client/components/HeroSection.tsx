import { motion, easeOut } from 'framer-motion';
import heroImage from '../assets/hero.jpg';
import mobileHeroImage from '../assets/hero-mob.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

const bgVariants = {
  hidden: { scale: 1.05 },
  show: {
    scale: 1,
    transition: {
      duration: 1.2,
      ease: easeOut,
    },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">

      {/* ===== MOBILE BACKGROUND ===== */}
      <motion.div
        variants={bgVariants}
        initial="hidden"
        animate="show"
        className="absolute inset-0 lg:hidden"
      >
        <img
          src={mobileHeroImage}
          alt="Study in Turkey"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
      </motion.div>

      {/* ===== DESKTOP BACKGROUND ===== */}
      <motion.div
        variants={bgVariants}
        initial="hidden"
        animate="show"
        className="absolute inset-0 hidden lg:block"
      >
        <img
          src={heroImage}
          alt="Study in Turkey"
          className="w-full h-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
      </motion.div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 min-h-[90vh] flex lg:items-center items-end lg:pb-0 sm:pb-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 w-full">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="
              max-w-2xl mx-auto lg:mx-0
              space-y-4 sm:space-y-6
              text-center lg:text-left
            "
          >

            {/* Badge */}
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-sm font-medium text-white"
            >
              Study in Turkey
            </motion.span>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-2xl sm:text-4xl lg:text-6xl font-extrabold leading-tight text-white"
            >
              Study at Top Universities with
              <span className="sm:block ml-2 sm:ml-0 text-primary">
                Global Recognition
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-xl text-white/85"
            >
              Medicine, Engineering, and Business programs taught in English —
              with complete admission support from start to finish.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <button className="rounded-xl bg-primary px-7 py-3 text-base sm:text-lg font-semibold text-white hover:bg-primary/90 transition shadow-xl shadow-primary/30">
                Apply Now
              </button>

              <button className="rounded-xl border border-white/30 bg-white/10 backdrop-blur px-7 py-3 text-base sm:text-lg font-semibold text-white hover:bg-white/20 transition">
                Free Counseling
              </button>
            </motion.div>

            {/* Trust */}
            <motion.p
              variants={itemVariants}
              className="text-sm text-white/70"
            >
              Partnered with leading universities across Turkey
            </motion.p>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

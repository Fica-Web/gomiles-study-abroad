export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full -ml-40 -mb-40"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Ultimate Guide to Studying in <span className="text-primary">Turkey</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-muted-foreground">
                Study Medicine, Engineering & Business in Turkey with Globally Recognized Degrees
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-lg hover:bg-primary/90 transition font-semibold text-lg">
                Apply Now
              </button>
              <button className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg hover:bg-primary/5 transition font-semibold text-lg">
                Free Counseling
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-muted-foreground">Students Placed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-muted-foreground">Partner Universities</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-muted-foreground">Countries Represented</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl"></div>
              <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-12 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎓</div>
                  <p className="text-muted-foreground text-lg">
                    Quality Education in Turkey
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

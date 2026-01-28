interface CityCardProps {
  name: string;
  description: string;
  highlights: string[];
  studentLife: string;
  image: string;
}

export default function CityCard({
  name,
  description,
  highlights,
  studentLife,
  image,
}: CityCardProps) {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition group">
      {/* Image Placeholder */}
      <img
        src={image}
        alt={name}
        className="h-auto w-full max-h-72 object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="lg:p-8 p-4">
        <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
        <p className="text-muted-foreground sm:mb-6 mb-4 text-sm sm:text-base">{description}</p>

        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-3 sm:text-base">
            What to Expect:
          </p>
          <div className="flex flex-wrap gap-2">
            {highlights.map((highlight, index) => (
              <span
                key={index}
                className="text-xs bg-accent/10 text-accent px-3 py-1.5 rounded-full font-medium"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Student Life:</span> {studentLife}
          </p>
        </div>
      </div>
    </div>
  );
}

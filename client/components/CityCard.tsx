interface CityCardProps {
  name: string;
  description: string;
  highlights: string[];
  studentLife: string;
}

export default function CityCard({
  name,
  description,
  highlights,
  studentLife,
}: CityCardProps) {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition group">
      {/* Image Placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition flex items-center justify-center">
        <span className="text-6xl">🏙️</span>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
        <p className="text-muted-foreground mb-6">{description}</p>

        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-3">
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

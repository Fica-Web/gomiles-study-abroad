interface UniversityCardProps {
  name: string;
  location: string;
  founded: number;
  specialties: string[];
}

export default function UniversityCard({
  name,
  location,
  founded,
  specialties,
}: UniversityCardProps) {
  return (
    <div className="bg-white border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/50 transition group">
      {/* University Logo Placeholder */}
      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition">
        <span className="text-2xl font-bold text-primary">
          {name.charAt(0)}
        </span>
      </div>

      <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
      <p className="text-muted-foreground mb-4">{location}</p>

      <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
        <span className="text-sm text-muted-foreground">
          Founded: <span className="font-semibold text-foreground">{founded}</span>
        </span>
      </div>

      <div>
        <p className="text-sm font-semibold text-foreground mb-3">
          Key Specialties:
        </p>
        <div className="flex flex-wrap gap-2">
          {specialties.map((specialty, index) => (
            <span
              key={index}
              className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

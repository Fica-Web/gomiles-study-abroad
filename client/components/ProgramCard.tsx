interface ProgramCardProps {
  category: string;
  programs: string[];
  icon: string;
  description: string;
}

export default function ProgramCard({
  category,
  programs,
  icon,
  description,
}: ProgramCardProps) {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition group">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 group-hover:from-primary/20 group-hover:to-accent/20 transition">
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-2xl font-bold text-foreground">{category}</h3>
      </div>

      <div className="p-6">
        <p className="text-muted-foreground mb-6 text-sm">{description}</p>

        <div className="space-y-2">
          {programs.map((program, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <p className="text-foreground font-medium">{program}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

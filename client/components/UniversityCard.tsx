interface UniversityCardProps {
  name: string;
  location: string;
  founded: number;
  specialties: string[];
  image?: string; // Optional image URL
}

export default function UniversityCard({
  name,
  location,
  founded,
  specialties,
  image,
}: UniversityCardProps) {
  return (
    <div className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-1">
      {/* University Image/Campus Area */}
      <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        {image ? (
          <img
            src={image}
            alt={`${name} Campus`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-200 dark:bg-zinc-800">
            <span className="text-zinc-400 font-medium"> campus image placeholder </span>
          </div>
        )}

        {/* Floating Badge (Location) */}
        <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
          <p className="text-[10px] font-bold text-white uppercase tracking-widest">{location}</p>
        </div>

        {/* University Title in overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <h3 className="text-lg font-bold text-white leading-tight drop-shadow-md">
            {name}
          </h3>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="flex items-center gap-1.5 font-medium italic">
            Founded in {founded}
          </span>
        </div>

        <div>
          <p className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest mb-3">
            Academic Focus
          </p>
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty, index) => (
              <span
                key={index}
                className="text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 transition-colors group-hover:border-primary/30 group-hover:bg-primary/5"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProgramCardProps {
  category: string;
  programs: string[];
  icon: string;
  description: string;
  image?: string; // Optional cover image
}

export default function ProgramCard({
  category,
  programs,
  icon,
  description,
  image,
}: ProgramCardProps) {
  return (
    <div className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-500 flex flex-col h-full">
      {/* Visual Header */}
      <div className="relative h-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80 z-10" />
        {image ? (
          <img
            src={image}
            alt={category}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center">
            <span className="text-6xl transform group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">
              {icon}
            </span>
          </div>
        )}

        {/* Category Label */}
        <div className="absolute bottom-6 left-6 z-20">
          <h3 className="text-2xl font-black text-white tracking-tight leading-none drop-shadow-md">
            {category}
          </h3>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8 font-medium italic">
          "{description}"
        </p>

        <div className="space-y-4 flex-grow">
          <p className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-[0.2em] mb-4">
            Available specializations
          </p>
          <div className="grid grid-cols-1 gap-y-3">
            {programs.map((program, index) => (
              <div key={index} className="flex items-center gap-3 group/item">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors" />
                <p className="text-zinc-700 dark:text-zinc-200 font-semibold text-sm group-hover/item:text-primary transition-colors">
                  {program}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action area */}
        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
          <button className="text-xs font-bold text-primary flex items-center gap-2 group/btn">
            VIEW DETAILS
            <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

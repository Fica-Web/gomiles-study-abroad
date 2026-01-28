interface PageHeaderProps {
    title: string;
    description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
    return (
        <div className="bg-secondary/50 border-b border-zinc-100 py-16 mb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-black text-primary mb-6 tracking-tight leading-none uppercase">{title}</h1>
                <p className="text-lg md:text-xl text-zinc-500 max-w-2xl font-medium italic">"{description}"</p>
            </div>
        </div>
    );
}

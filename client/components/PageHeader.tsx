interface PageHeaderProps {
    title: string;
    description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
    return (
        <div className="bg-primary/5 py-12 mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-primary mb-4">{title}</h1>
                <p className="text-xl text-muted-foreground max-w-2xl">{description}</p>
            </div>
        </div>
    );
}

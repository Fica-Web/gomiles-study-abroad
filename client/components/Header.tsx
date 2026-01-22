import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="sticky top-0 z-40 bg-white border-b border-border shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">G</span>
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold text-primary">GOMILES</h1>
                            <p className="text-xs text-muted-foreground">Study Abroad</p>
                        </div>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/why-study" className="text-foreground hover:text-primary transition">
                            Why Study
                        </Link>
                        <Link to="/universities" className="text-foreground hover:text-primary transition">
                            Universities
                        </Link>
                        <Link to="/programs" className="text-foreground hover:text-primary transition">
                            Programs
                        </Link>
                        <Link to="/fees" className="text-foreground hover:text-primary transition">
                            Fees
                        </Link>
                        <Link to="/admission" className="text-foreground hover:text-primary transition">
                            Admission
                        </Link>
                    </nav>
                    <Link to="/contact">
                        <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition font-medium">
                            Apply Now
                        </button>
                    </Link>
                </div>
            </div>
        </header>
    );
}

import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Why Study", path: "/why-study" },
    { name: "Universities", path: "/universities" },
    { name: "Programs", path: "/programs" },
    { name: "Fees", path: "/fees" },
    { name: "Admission", path: "/admission" },
];

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-0 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">G</span>
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold text-primary">GOMILES</h1>
                            <p className="text-xs text-muted-foreground">Study Abroad</p>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 relative">
                        {navLinks.map((link) => (
                            <NavLink key={link.path} to={link.path}>
                                {({ isActive }) => (
                                    <div className="relative py-1 text-sm font-medium text-foreground hover:text-primary transition">
                                        {link.name}

                                        {isActive && (
                                            <motion.span
                                                layoutId="active-nav"
                                                className="absolute -bottom-1 left-0 h-0.5 w-full bg-primary rounded-full"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                            />
                                        )}
                                    </div>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <Link to="/contact">
                            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition font-medium">
                                Apply Now
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden p-2 rounded-lg border border-border"
                        aria-label="Toggle menu"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: open ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </motion.div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="md:hidden absolute left-0 right-0 top-full z-40 overflow-hidden border-t border-border bg-white shadow-lg"
                    >
                        <nav className="flex flex-col px-6 py-4 gap-4">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ y: 8, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            `block py-2 font-medium transition ${isActive
                                                ? "text-primary"
                                                : "text-foreground hover:text-primary"
                                            }`
                                        }
                                    >
                                        {link.name}
                                    </NavLink>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <Link to="/contact" onClick={() => setOpen(false)}>
                                    <button className="mt-4 w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition font-medium">
                                        Apply Now
                                    </button>
                                </Link>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

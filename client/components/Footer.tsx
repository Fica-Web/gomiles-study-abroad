import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary text-white mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">GOMILES</h3>
                        <p className="text-white/80 mb-4">
                            Your trusted partner in international education
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Phone size={18} />
                                <a href="tel:+905456097227" className="hover:text-accent transition">
                                    +90 545 609 7227
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={18} />
                                <a href="mailto:admission@gomilesinternational.com" className="hover:text-accent transition">
                                    admission@gomilesinternational.com
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={18} />
                                <span>Turkey</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-white/80">
                            <li>
                                <Link to="/why-study" className="hover:text-accent transition">
                                    Why Study in Turkey
                                </Link>
                            </li>
                            <li>
                                <Link to="/universities" className="hover:text-accent transition">
                                    Partner Universities
                                </Link>
                            </li>
                            <li>
                                <Link to="/programs" className="hover:text-accent transition">
                                    Programs
                                </Link>
                            </li>
                            <li>
                                <Link to="/cities" className="hover:text-accent transition">
                                    Student Cities
                                </Link>
                            </li>
                            <li>
                                <Link to="/fees" className="hover:text-accent transition">
                                    Fees & Costs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Additional Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Information</h4>
                        <ul className="space-y-2 text-white/80">
                            <li>
                                <Link to="/fees" className="hover:text-accent transition">
                                    Scholarships
                                </Link>
                            </li>
                            <li>
                                <Link to="/admission" className="hover:text-accent transition">
                                    Admission Process
                                </Link>
                            </li>
                            <li>
                                <Link to="/admission" className="hover:text-accent transition">
                                    Visa Information
                                </Link>
                            </li>
                            <li>
                                <Link to="/why-study" className="hover:text-accent transition">
                                    Student Life
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-accent transition">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/20 pt-8">
                    <p className="text-center text-white/70">
                        © 2026 Gomiles International LLC. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

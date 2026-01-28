import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-white pt-24 pb-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                                <span className="text-white font-bold text-lg">G</span>
                            </div>
                            <div>
                                <h2 className="text-xl font-bold tracking-tight">GOMILES</h2>
                                <p className="text-xs text-zinc-500 uppercase tracking-widest">Global Education</p>
                            </div>
                        </Link>
                        <p className="text-zinc-400 leading-relaxed text-sm">
                            Empowering students to achieve their dreams of studying abroad in Turkey. We provide comprehensive guidance from university selection to visa processing.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <SocialIcon icon={<Facebook size={18} />} />
                            <SocialIcon icon={<Instagram size={18} />} />
                            <SocialIcon icon={<Twitter size={18} />} />
                            <SocialIcon icon={<Linkedin size={18} />} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Explore</h3>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <FooterLink to="/why-study">Why Turkey?</FooterLink>
                            <FooterLink to="/universities">Universities</FooterLink>
                            <FooterLink to="/programs">Programs</FooterLink>
                            <FooterLink to="/cities">Student Cities</FooterLink>
                            <FooterLink to="/fees">Tuition & Fees</FooterLink>
                        </ul>
                    </div>

                    {/* Support & Contact */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Contact</h3>
                        <ul className="space-y-6 text-sm text-zinc-400">
                            <li className="flex items-start gap-3 group cursor-pointer">
                                <MapPin size={18} className="text-primary mt-0.5 group-hover:text-primary/80 transition-colors" />
                                <span className="group-hover:text-white transition-colors">
                                    Istanbul, Turkey<br />
                                    Central Business District
                                </span>
                            </li>
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <Mail size={18} className="text-primary group-hover:text-primary/80 transition-colors" />
                                <a href="mailto:admission@gomilesinternational.com" className="group-hover:text-white transition-colors">
                                    admission@gomilesinternational.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <Phone size={18} className="text-primary group-hover:text-primary/80 transition-colors" />
                                <a href="tel:+905456097227" className="group-hover:text-white transition-colors">
                                    +90 545 609 7227
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter (Simulated) */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Stay Updated</h3>
                        <p className="text-zinc-400 text-sm mb-4">
                            Subscribe to our newsletter for scholarship updates and admission news.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full transition-all"
                            />
                            <button className="bg-primary hover:bg-primary/90 text-white rounded-lg p-2.5 transition-colors">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} Gomiles International LLC. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm text-zinc-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
    return (
        <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1">
            {icon}
        </a>
    );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
    return (
        <li>
            <Link to={to} className="hover:text-primary transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span className="group-hover:translate-x-1 transition-transform">{children}</span>
            </Link>
        </li>
    );
}

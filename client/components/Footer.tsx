import logo from "../assets/logo/logo-white.png";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
    <button className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300">
        {icon}
    </button>
);

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <li>
        <Link to={to} className="text-zinc-500 hover:text-primary transition-colors flex items-center gap-2 group">
            <span className="w-1.5 h-1.5 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform" />
            {children}
        </Link>
    </li>
);

export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-white pt-24 pb-12 border-t border-zinc-900 overflow-hidden">
            <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-8">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="h-12 flex items-center justify-center overflow-hidden">
                                <img src={logo} alt="Gomiles Logo" className="w-full h-full object-contain" />
                            </div>
                        </Link>
                        <p className="text-zinc-500 leading-relaxed text-sm font-medium">
                            Empowering the next generation of global leaders to achieve their dreams of studying abroad in Turkey. Comprehensive guidance from selection to settlement.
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
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Explore</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <FooterLink to="/why-study">Why Turkey?</FooterLink>
                            <FooterLink to="/universities">Universities</FooterLink>
                            <FooterLink to="/programs">Programs</FooterLink>
                            <FooterLink to="/cities">Student Cities</FooterLink>
                            <FooterLink to="/fees">Tuition & Fees</FooterLink>
                        </ul>
                    </div>

                    {/* Support & Contact */}
                    <div>
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Contact</h3>
                        <ul className="space-y-6 text-sm">
                            <li className="flex items-start gap-4 group cursor-pointer">
                                <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-zinc-400 font-medium group-hover:text-white transition-colors">
                                    Istanbul, Turkey<br />
                                    Central Business District
                                </span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <Mail size={18} />
                                </div>
                                <a href="mailto:admission@gomiles.com" className="text-zinc-400 font-medium group-hover:text-white transition-colors">
                                    admission@gomiles.com
                                </a>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <Phone size={18} />
                                </div>
                                <a href="tel:+905456097227" className="text-zinc-400 font-medium group-hover:text-white transition-colors">
                                    +90 545 609 7227
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Daily Updates</h3>
                        <p className="text-zinc-500 text-sm font-medium">
                            Join 5,000+ students receiving scholarship news.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-zinc-900 border-none rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 w-full transition-all font-medium"
                            />
                            <button className="bg-primary hover:bg-primary/80 text-white rounded-xl px-4 transition-all duration-300 shadow-xl shadow-primary/10">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-zinc-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-zinc-600 text-xs font-medium uppercase tracking-widest">
                        © {new Date().getFullYear()} Gomiles International. Crafted for Excellence.
                    </p>
                    <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie</a>
                    </div>
                </div>
            </motion.div>
        </footer>
    );
}

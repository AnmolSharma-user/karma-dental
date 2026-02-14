import { MapPin, Phone, Clock, Instagram, Facebook, ArrowUpRight } from 'lucide-react'

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#appointment' },
]

const treatments = [
    'Dental Implants',
    'Root Canal',
    'Cosmetic Dentistry',
    'Smile Designing',
    'Orthodontics',
    'Periodontal Care',
]

export default function Footer() {
    return (
        <footer className="bg-slate-dark text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="mb-5">
                            <img
                                src="/karma-dental-logo.png"
                                alt="Karma Dental Care"
                                className="h-14 w-auto object-contain brightness-0 invert"
                            />
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Centre for General, Cosmetic & Advanced Dentistry. Providing world-class dental care in Gangtok, Sikkim with advanced technology and compassionate service.
                        </p>
                        {/* Social Icons */}
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-emerald-brand transition-colors duration-300"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-emerald-brand transition-colors duration-300"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading text-base font-semibold mb-5 text-white">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-emerald-light transition-colors duration-200 flex items-center gap-1 group"
                                    >
                                        <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Treatments */}
                    <div>
                        <h4 className="font-heading text-base font-semibold mb-5 text-white">Treatments</h4>
                        <ul className="space-y-3">
                            {treatments.map((t) => (
                                <li key={t}>
                                    <a
                                        href="#services"
                                        className="text-gray-400 text-sm hover:text-emerald-light transition-colors duration-200 flex items-center gap-1 group"
                                    >
                                        <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                                        {t}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-heading text-base font-semibold mb-5 text-white">Contact Us</h4>
                        <div className="space-y-4">
                            <div className="flex gap-3 items-start">
                                <MapPin size={18} className="text-emerald-light mt-0.5 shrink-0" />
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    5th Mile, Manipal Gate, near opposite CRH, Tadong, Gangtok, Sikkim 737102
                                </p>
                            </div>
                            <div className="flex gap-3 items-center">
                                <Phone size={18} className="text-emerald-light shrink-0" />
                                <a href="tel:+918927315635" className="text-gray-400 text-sm hover:text-emerald-light transition-colors">
                                    089273 15635
                                </a>
                            </div>
                            <div className="flex gap-3 items-center">
                                <Clock size={18} className="text-emerald-light shrink-0" />
                                <p className="text-gray-400 text-sm">Open daily · Closes at 6 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-500 text-xs text-center md:text-left">
                            © {new Date().getFullYear()} Karma Dental Care. All rights reserved.
                        </p>
                        <p className="text-gray-600 text-xs text-center md:text-right">
                            Best Dentist in Gangtok | Dental Implants in Sikkim | Cosmetic Dentistry in Tadong
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

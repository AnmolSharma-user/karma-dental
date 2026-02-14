import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Calendar } from 'lucide-react'
import Button from './Button'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#appointment' },
]

export default function Header() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
    }, [mobileOpen])

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/60 backdrop-blur-2xl shadow-[0_8px_32px_rgba(15,118,110,0.08)]'
                : 'bg-transparent'
                }`}
        >
            {/* Glassmorphic gradient overlay when scrolled */}
            {scrolled && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/50 to-emerald-brand/5 pointer-events-none" />
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-18' : 'h-22 lg:h-24'}`}>
                    {/* Logo */}
                    <a href="#home" className="flex items-center gap-2 group relative z-10">
                        <motion.img
                            src="/karma-dental-logo.png"
                            alt="Karma Dental Care"
                            className={`w-auto object-contain transition-all duration-500 ${scrolled ? 'h-12' : 'h-16 lg:h-18'}`}
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        />
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-7 relative z-10">
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i + 0.3 }}
                                className="text-[13px] font-semibold tracking-wide uppercase text-gray-600 hover:text-emerald-brand transition-colors duration-200 relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-emerald-brand after:to-gold after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden lg:flex items-center gap-4 relative z-10">
                        <motion.a
                            href="tel:+918927315635"
                            className="flex items-center gap-2 text-sm font-semibold text-emerald-brand hover:text-emerald-dark transition-colors group"
                            whileHover={{ scale: 1.03 }}
                        >
                            <span className="w-9 h-9 rounded-full bg-emerald-brand/10 group-hover:bg-emerald-brand/20 flex items-center justify-center transition-colors">
                                <Phone size={15} className="text-emerald-brand" />
                            </span>
                            <span className="hidden xl:inline">089273 15635</span>
                        </motion.a>
                        <Button href="#appointment" className="text-xs px-6 py-2.5 shadow-lg shadow-emerald-brand/20">
                            <Calendar size={14} />
                            Book Now
                        </Button>
                    </div>

                    {/* Mobile toggle */}
                    <motion.button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2.5 rounded-xl bg-emerald-brand/10 text-emerald-brand hover:bg-emerald-brand/20 transition-colors relative z-10"
                        aria-label="Toggle menu"
                        whileTap={{ scale: 0.9 }}
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </motion.button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white/90 backdrop-blur-2xl shadow-2xl lg:hidden border-l border-white/40 z-50"
                        >
                            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                                <img
                                    src="/karma-dental-logo.png"
                                    alt="Karma Dental Care"
                                    className="h-10 w-auto object-contain"
                                />
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="p-2 rounded-xl bg-gray-100 text-gray-600"
                                    aria-label="Close menu"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                            <nav className="flex flex-col px-6 py-6 gap-1">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 * i }}
                                        className="py-3.5 text-base font-semibold text-gray-700 hover:text-emerald-brand transition-colors border-b border-gray-100 last:border-0"
                                    >
                                        {link.label}
                                    </motion.a>
                                ))}
                                <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-gray-200">
                                    <a
                                        href="tel:+918927315635"
                                        className="flex items-center justify-center gap-2 py-3 text-emerald-brand font-semibold rounded-xl bg-emerald-brand/5"
                                    >
                                        <Phone size={18} />
                                        089273 15635
                                    </a>
                                    <Button href="#appointment" onClick={() => setMobileOpen(false)} className="w-full justify-center">
                                        <Calendar size={16} />
                                        Book Consultation
                                    </Button>
                                </div>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.header>
    )
}

import { motion } from 'framer-motion'
import { Star, Phone, Calendar, Sparkles } from 'lucide-react'
import Button from '../components/Button'

const floatingIcons = [
    { icon: Sparkles, x: '10%', y: '20%', delay: 0 },
    { icon: Star, x: '85%', y: '15%', delay: 0.5 },
    { icon: Sparkles, x: '75%', y: '75%', delay: 1 },
    { icon: Star, x: '15%', y: '80%', delay: 1.5 },
]

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-off-white via-white to-emerald-brand/5">
            {/* Animated floating icons */}
            {floatingIcons.map((item, i) => (
                <motion.div
                    key={i}
                    className="absolute text-emerald-brand/10 pointer-events-none"
                    style={{ left: item.x, top: item.y }}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: 'easeInOut',
                    }}
                >
                    <item.icon size={40} />
                </motion.div>
            ))}

            {/* Decorative circles */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-brand/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-20 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-brand/10 text-emerald-brand text-[10px] sm:text-sm font-medium mb-6"
                        >
                            <Sparkles size={16} />
                            Centre for General, Cosmetic & Advanced Dentistry
                        </motion.div>

                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-dark leading-[1.1] mb-6">
                            Advanced Cosmetic &{' '}
                            <span className="text-emerald-brand">Implant Dentistry</span>{' '}
                            in Gangtok
                        </h1>

                        <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                            Experience world-class dental care with cutting-edge technology and compassionate expertise at Karma Dental Care, Sikkim's premier dental destination.
                        </p>

                        {/* Rating Glass Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="glass inline-flex items-center gap-4 px-5 py-3 rounded-2xl mb-8 bg-white/60 shadow-lg shadow-black/5"
                        >
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-gold text-gold" />
                                ))}
                            </div>
                            <div className="h-8 w-px bg-gray-300" />
                            <div>
                                <span className="font-bold text-slate-dark">4.9</span>
                                <span className="text-gray-500 text-sm ml-1">Rated</span>
                            </div>
                            <div className="h-8 w-px bg-gray-300" />
                            <div className="text-sm text-gray-500">
                                <span className="font-semibold text-slate-dark">128+</span> Happy Patients
                            </div>
                        </motion.div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4">
                            <Button href="#appointment">
                                <Calendar size={18} />
                                Book Consultation
                            </Button>
                            <Button variant="outline" href="tel:+918927315635">
                                <Phone size={18} />
                                Call Now
                            </Button>
                        </div>
                    </motion.div>

                    {/* Right — Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative hidden lg:block"
                    >
                        {/* Main image area */}
                        <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
                            <img
                                src="/assest/doctor_ith_patient.webp"
                                alt="Dr. Karma Lakee Bhutia with a patient at Karma Dental Care"
                                className="w-full h-full object-cover"
                                loading="eager"
                            />
                            {/* Gradient overlay for text legibility of floating cards */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                        </div>

                        {/* Floating stat card */}
                        <motion.div
                            className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-xl shadow-black/10 p-5"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                                    <Star size={22} className="text-gold fill-gold" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-slate-dark">4.9★</p>
                                    <p className="text-xs text-gray-500">Google Rating</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating experience card */}
                        <motion.div
                            className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl shadow-black/10 p-4"
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                        >
                            <p className="text-sm font-semibold text-slate-dark">🏥 Advanced Equipment</p>
                            <p className="text-xs text-gray-500 mt-0.5">Latest dental tech</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

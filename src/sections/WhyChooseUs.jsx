import { motion } from 'framer-motion'
import { Star, Zap, Heart, Award, Cpu, CalendarCheck } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const features = [
    {
        icon: Star,
        title: '4.9★ Rated Care',
        description: 'Consistently rated the best dental clinic in Gangtok across Google, Justdial, and Facebook.',
    },
    {
        icon: Zap,
        title: 'Advanced Implant Solutions',
        description: 'Premium dental implant procedures using cutting-edge technology for lasting results.',
    },
    {
        icon: Heart,
        title: 'Painless Techniques',
        description: 'Modern anesthesia and minimally invasive methods for a truly comfortable experience.',
    },
    {
        icon: Award,
        title: 'Specialist Expertise',
        description: 'Led by highly skilled specialists with extensive training in advanced dental procedures.',
    },
    {
        icon: Cpu,
        title: 'Modern Equipment',
        description: 'State-of-the-art dental technology including digital imaging and laser treatments.',
    },
    {
        icon: CalendarCheck,
        title: 'Easy Scheduling',
        description: 'Hassle-free appointment booking with flexible hours and same-day availability.',
    },
]

export default function WhyChooseUs() {
    return (
        <SectionWrapper className="py-20 lg:py-28 bg-slate-dark relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-brand/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-emerald-light font-semibold text-sm tracking-wider uppercase mb-3 block">
                        Why Choose Us
                    </span>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                        The Karma Dental <span className="text-gold">Difference</span>
                    </h2>
                    <p className="text-gray-400 leading-relaxed">
                        We go beyond standard dental care, providing an experience that combines expertise, technology, and genuine compassion.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -4 }}
                            className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-7 border border-white/10 hover:border-emerald-brand/40 hover:bg-white/10 transition-all duration-300"
                        >
                            {/* Glow on hover */}
                            <div className="absolute inset-0 rounded-2xl bg-emerald-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />

                            <div className="w-12 h-12 rounded-xl bg-emerald-brand/20 flex items-center justify-center mb-5">
                                <feature.icon size={24} className="text-emerald-light" />
                            </div>
                            <h3 className="font-heading text-lg font-semibold text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    )
}

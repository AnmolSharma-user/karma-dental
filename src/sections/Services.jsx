import { motion } from 'framer-motion'
import {
    CircleDot, // Dental Implants
    Waypoints, // Dental Bridges
    Crosshair, // Root Canal
    Scissors, // Surgical Extraction
    AlignCenter, // Orthodontics
    Sparkles, // Cosmetic
    Smile, // Smile Designing
    Heart, // Periodontal
    Shield, // General Dentistry
} from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const services = [
    {
        icon: CircleDot,
        title: 'Dental Implants',
        description: 'Permanent tooth replacement with titanium implants for a natural, lasting smile.',
    },
    {
        icon: Waypoints,
        title: 'Dental Bridges',
        description: 'Custom-crafted bridges to seamlessly fill gaps and restore your complete smile.',
    },
    {
        icon: Crosshair,
        title: 'Root Canal Treatment',
        description: 'Advanced, painless root canal therapy to save damaged teeth and relieve discomfort.',
    },
    {
        icon: Scissors,
        title: 'Wisdom Tooth Extraction',
        description: 'Expert surgical extraction of impacted wisdom teeth with minimal recovery time.',
    },
    {
        icon: AlignCenter,
        title: 'Orthodontic Treatment',
        description: 'Braces and aligners for perfectly aligned teeth and a confident, beautiful smile.',
    },
    {
        icon: Sparkles,
        title: 'Cosmetic Dentistry',
        description: 'Veneers, whitening, and cosmetic bonding to enhance your smile aesthetics.',
    },
    {
        icon: Smile,
        title: 'Smile Designing',
        description: 'Complete smile makeovers tailored to your facial features for stunning results.',
    },
    {
        icon: Heart,
        title: 'Periodontal Care',
        description: 'Comprehensive gum disease treatment and prevention for lasting oral health.',
    },
    {
        icon: Shield,
        title: 'General Dentistry',
        description: 'Routine checkups, cleanings, fillings, and preventive care for the whole family.',
    },
]

export default function Services() {
    return (
        <SectionWrapper id="services" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-emerald-brand font-semibold text-sm tracking-wider uppercase mb-3 block">
                        Our Services
                    </span>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-dark mb-4 leading-tight">
                        Advanced Dental <span className="text-emerald-brand">Solutions</span>
                    </h2>
                    <p className="text-gray-500 leading-relaxed">
                        From preventive care to complex cosmetic procedures, we offer a comprehensive range of dental services with the latest technology.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -6 }}
                            className="group relative bg-white rounded-2xl p-7 border border-gray-200/80 hover:border-gold/60 hover:shadow-xl hover:shadow-emerald-brand/5 transition-all duration-300"
                        >
                            {/* Gold accent line on hover */}
                            <div className="absolute top-0 left-6 right-6 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b" />

                            <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 group-hover:bg-emerald-brand/15 flex items-center justify-center mb-5 transition-colors duration-300">
                                <service.icon size={24} className="text-emerald-brand" />
                            </div>

                            <h3 className="font-heading text-lg font-semibold text-slate-dark mb-2">
                                {service.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                {service.description}
                            </p>
                            <a
                                href="#appointment"
                                className="inline-flex items-center gap-1 text-sm font-medium text-emerald-brand hover:text-emerald-dark transition-colors"
                            >
                                Learn More
                                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    )
}

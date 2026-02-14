import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle, Quote } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const highlights = [
    'State-of-the-art dental equipment',
    'Painless & minimally invasive procedures',
    'Comprehensive cosmetic & implant solutions',
    'Personalized treatment plans',
    'Warm & comfortable clinic environment',
]

export default function About() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    })
    const y = useTransform(scrollYProgress, [0, 1], [60, -60])

    return (
        <SectionWrapper id="about" className="py-20 lg:py-28 bg-off-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left — Image Collage */}
                    <motion.div className="relative" style={{ y }}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                                    <img
                                        src="/assest/karma_dentald_interior.avif"
                                        alt="Karma Dental Care clinic interior"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="rounded-2xl overflow-hidden aspect-square">
                                    <img
                                        src="/assest/working_with_patient.avif"
                                        alt="Doctor working with a patient"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                            <div className="pt-8">
                                <div className="rounded-2xl overflow-hidden aspect-[3/5]">
                                    <img
                                        src="/assest/doctor_2child_happyily_inside_clinic.avif"
                                        alt="Dr. Karma Lakee Bhutia with young patients"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl shadow-black/10 px-6 py-3"
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <p className="text-sm font-bold text-emerald-brand">🏆 Trusted by 128+ Patients</p>
                        </motion.div>
                    </motion.div>

                    {/* Right — Content */}
                    <div>
                        <span className="text-emerald-brand font-semibold text-sm tracking-wider uppercase mb-3 block">
                            About Us
                        </span>
                        <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-dark mb-6 leading-tight">
                            Your Smile Deserves the{' '}
                            <span className="text-emerald-brand">Best Care</span>
                        </h2>
                        <p className="text-gray-500 leading-relaxed mb-6">
                            At Karma Dental Care, we combine advanced dental technology with a compassionate approach to deliver exceptional oral healthcare. Located in Tadong, Gangtok, our clinic is equipped with state-of-the-art facilities to provide comprehensive dental solutions — from general checkups to complex implant procedures.
                        </p>
                        <p className="text-gray-500 leading-relaxed mb-8">
                            Led by Dr. Karma Lakee Bhutia, our team is committed to making every visit comfortable, efficient, and tailored to your unique dental needs.
                        </p>

                        {/* Highlights */}
                        <div className="space-y-3 mb-8">
                            {highlights.map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle size={18} className="text-emerald-brand shrink-0" />
                                    <span className="text-sm text-gray-600">{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Doctor Quote */}
                        <div className="relative bg-emerald-brand/5 rounded-2xl p-6 border-l-4 border-emerald-brand">
                            <Quote size={24} className="text-emerald-brand/30 absolute top-4 right-4" />
                            <p className="text-gray-600 italic leading-relaxed mb-3">
                                "Every patient deserves a healthy, confident smile. We bring passion, precision, and the latest technology to make that happen."
                            </p>
                            <p className="text-sm font-semibold text-slate-dark">— Dr. Karma Lakee Bhutia</p>
                            <p className="text-xs text-gray-500">Lead Dentist, Karma Dental Care</p>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const testimonials = [
    {
        text: "Phenomenal doctor and staff and excellent work. Dr. Karma's expertise in dental implants gave me my confidence back. The entire experience was painless and professional.",
        name: 'Tshering Doma Bhutia',
        rating: 5,
        treatment: 'Dental Implants',
    },
    {
        text: "Excellent service and ease of scheduling. The clinic is modern and spotless. I've never felt more comfortable at a dentist's office. Highly recommend Karma Dental Care!",
        name: 'Rajesh Sharma',
        rating: 5,
        treatment: 'Root Canal Treatment',
    },
    {
        text: "True art and passion in dentistry. My smile designing was done with meticulous attention to detail. The results exceeded all my expectations. Thank you, Dr. Karma!",
        name: 'Anjali Pradhan',
        rating: 5,
        treatment: 'Smile Designing',
    },
    {
        text: "Best dental clinic in Gangtok, hands down. The team is incredibly gentle and thorough. My family has been coming here for years and we couldn't be happier.",
        name: 'Dorjee Tamang',
        rating: 5,
        treatment: 'General Dentistry',
    },
    {
        text: "I was terrified of dentists, but Dr. Karma and team made me feel completely at ease. The painless techniques they use are truly remarkable. A life-changing experience!",
        name: 'Priya Gurung',
        rating: 5,
        treatment: 'Cosmetic Dentistry',
    },
]

export default function Testimonials() {
    const [current, setCurrent] = useState(0)
    const [direction, setDirection] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1)
            setCurrent((prev) => (prev + 1) % testimonials.length)
        }, 6000)
        return () => clearInterval(timer)
    }, [])

    const goTo = (index) => {
        setDirection(index > current ? 1 : -1)
        setCurrent(index)
    }

    const prev = () => {
        setDirection(-1)
        setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
    }

    const next = () => {
        setDirection(1)
        setCurrent((c) => (c + 1) % testimonials.length)
    }

    const variants = {
        enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
    }

    return (
        <SectionWrapper id="testimonials" className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-emerald-brand font-semibold text-sm tracking-wider uppercase mb-3 block">
                        Testimonials
                    </span>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-dark mb-4 leading-tight">
                        What Our Patients <span className="text-emerald-brand">Say</span>
                    </h2>
                </div>

                {/* Carousel */}
                <div className="max-w-3xl mx-auto relative">
                    <div className="overflow-hidden relative min-h-[280px] sm:min-h-[240px]">
                        <AnimatePresence custom={direction} mode="wait">
                            <motion.div
                                key={current}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4, ease: 'easeInOut' }}
                                className="absolute inset-0"
                            >
                                <div className="bg-off-white rounded-2xl p-8 sm:p-10 text-center border border-gray-200/60">
                                    {/* Stars */}
                                    <div className="flex justify-center gap-1 mb-5">
                                        {[...Array(testimonials[current].rating)].map((_, i) => (
                                            <Star key={i} size={18} className="fill-gold text-gold" />
                                        ))}
                                    </div>

                                    <p className="text-gray-600 leading-relaxed mb-6 text-base italic">
                                        "{testimonials[current].text}"
                                    </p>

                                    <p className="font-semibold text-slate-dark">{testimonials[current].name}</p>
                                    <p className="text-sm text-emerald-brand">{testimonials[current].treatment}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={prev}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-emerald-brand hover:border-emerald-brand hover:text-white transition-all duration-200"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-emerald-brand w-7' : 'bg-gray-300 hover:bg-gray-400'
                                        }`}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-emerald-brand hover:border-emerald-brand hover:text-white transition-all duration-200"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

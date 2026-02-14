import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import Button from '../components/Button'

const treatments = [
    'General Checkup',
    'Dental Implants',
    'Root Canal Treatment',
    'Cosmetic Dentistry',
    'Smile Designing',
    'Orthodontic Treatment',
    'Teeth Whitening',
    'Wisdom Tooth Extraction',
    'Periodontal Care',
    'Other',
]

export default function Appointment() {
    const [submitted, setSubmitted] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        treatment: '',
        date: '',
        message: '',
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
    }

    const inputClasses = 'w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white/80 text-sm text-slate-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-brand/30 focus:border-emerald-brand transition-all duration-200'

    return (
        <SectionWrapper id="appointment" className="py-20 lg:py-28 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-brand via-emerald-dark to-emerald-brand" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(198,167,94,0.15),transparent_60%)]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <div className="text-white">
                        <span className="text-emerald-light/80 font-semibold text-sm tracking-wider uppercase mb-3 block">
                            Book Appointment
                        </span>
                        <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                            Schedule Your <span className="text-gold">Consultation</span>
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8 max-w-md">
                            Take the first step towards your perfect smile. Book a consultation and our team will create a personalized treatment plan just for you.
                        </p>

                        <div className="space-y-4">
                            {[
                                'Free initial consultation for new patients',
                                'Same-day emergency appointments available',
                                'Flexible scheduling to suit your routine',
                                'Transparent pricing with no hidden costs',
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle size={18} className="text-gold shrink-0" />
                                    <span className="text-white/80 text-sm">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass rounded-3xl p-8 sm:p-10 bg-white/10">
                            {submitted ? (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-16 h-16 mx-auto bg-gold/20 rounded-full flex items-center justify-center mb-4">
                                        <CheckCircle size={32} className="text-gold" />
                                    </div>
                                    <h3 className="font-heading text-2xl font-bold text-white mb-2">Thank You!</h3>
                                    <p className="text-white/70">We'll get back to you within 24 hours.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-1.5">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-white/80 mb-1.5">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            placeholder="Your phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="treatment" className="block text-sm font-medium text-white/80 mb-1.5">
                                            Treatment
                                        </label>
                                        <select
                                            id="treatment"
                                            name="treatment"
                                            required
                                            value={formData.treatment}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        >
                                            <option value="">Select a treatment</option>
                                            {treatments.map((t) => (
                                                <option key={t} value={t}>{t}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="date" className="block text-sm font-medium text-white/80 mb-1.5">
                                            Preferred Date
                                        </label>
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className={inputClasses}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-1.5">
                                            Message (Optional)
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={3}
                                            placeholder="Any additional details..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            className={`${inputClasses} resize-none`}
                                        />
                                    </div>

                                    <Button type="submit" variant="gold" className="w-full justify-center mt-2">
                                        <Send size={18} />
                                        Schedule Your Consultation
                                    </Button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </SectionWrapper>
    )
}

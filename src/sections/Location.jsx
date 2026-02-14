import { MapPin, Phone, Clock, Navigation } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import Button from '../components/Button'

export default function Location() {
    return (
        <SectionWrapper id="location" className="py-20 lg:py-28 bg-off-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-emerald-brand font-semibold text-sm tracking-wider uppercase mb-3 block">
                        Find Us
                    </span>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-dark mb-4 leading-tight">
                        Visit Our <span className="text-emerald-brand">Clinic</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Map */}
                    <div className="rounded-2xl overflow-hidden shadow-lg shadow-black/10 aspect-[4/3] lg:aspect-auto">
                        <iframe
                            title="Karma Dental Care Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.7!2d88.6098!3d27.3153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDE4JzU1LjEiTiA4OMKwMzYnMzUuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '350px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col justify-center">
                        <div className="bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-gray-200/60">
                            <div className="space-y-6">
                                {/* Address */}
                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 flex items-center justify-center shrink-0">
                                        <MapPin size={22} className="text-emerald-brand" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-dark mb-1">Address</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed">
                                            5th Mile, Manipal Gate, near opposite CRH,<br />
                                            Tadong, Gangtok, Sikkim 737102
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 flex items-center justify-center shrink-0">
                                        <Phone size={22} className="text-emerald-brand" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-dark mb-1">Phone</h3>
                                        <a
                                            href="tel:+918927315635"
                                            className="text-sm text-emerald-brand hover:text-emerald-dark transition-colors font-medium"
                                        >
                                            089273 15635
                                        </a>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="flex gap-4 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 flex items-center justify-center shrink-0">
                                        <Clock size={22} className="text-emerald-brand" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-dark mb-1">Working Hours</h3>
                                        <p className="text-sm text-gray-500">Open daily</p>
                                        <p className="text-sm text-gray-500">Closes at 6:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-200">
                                <Button href="tel:+918927315635">
                                    <Phone size={16} />
                                    Call Now
                                </Button>
                                <Button
                                    variant="outline"
                                    href="https://www.google.com/maps/dir/?api=1&destination=27.3153,88.6098"
                                    target="_blank"
                                >
                                    <Navigation size={16} />
                                    Get Directions
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

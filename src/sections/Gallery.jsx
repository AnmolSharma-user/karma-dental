import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { X, ZoomIn, Sparkles } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const galleryItems = [
    { label: 'Smile Makeover', category: 'Cosmetic', image: '/assest/result_one.avif', span: 'col-span-2 row-span-2' },
    { label: 'Dental Implant Result', category: 'Implants', image: '/assest/result_2.avif', span: 'col-span-1 row-span-1' },
    { label: 'Before & After', category: 'Cosmetic', image: '/assest/result_3.avif', span: 'col-span-1 row-span-1' },
    { label: 'Patient Gallery', category: 'Gallery', image: '/assest/photo_gallery.avif', span: 'col-span-1 row-span-2' },
    { label: 'Treatment Result', category: 'Cosmetic', image: '/assest/hook_cta_result.avif', span: 'col-span-1 row-span-1' },
    { label: 'Surgical Extraction', category: 'Surgery', image: '/assest/surgical_extraction_of_3rd_molar.avif', span: 'col-span-1 row-span-1' },
    { label: 'Orthodontic Treatment', category: 'Orthodontics', image: '/assest/teeth_bracles.avif', span: 'col-span-1 row-span-1' },
    { label: 'Our Patients', category: 'Patients', image: '/assest/mine_youngest_and_oldest_patient.avif', span: 'col-span-2 row-span-1' },
]

function GalleryCard({ item, index, onClick }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className={`${item.span} relative rounded-2xl overflow-hidden cursor-pointer group min-h-[200px]`}
            onClick={onClick}
            layout
        >
            <motion.img
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover absolute inset-0"
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
            />

            {/* Hover overlay with gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-brand/80 via-emerald-brand/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400" />

            {/* Content on hover */}
            <div className="absolute inset-0 flex flex-col justify-end p-5">
                <motion.div
                    className="opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-400"
                >
                    <span className="inline-block px-3 py-1 bg-gold/90 text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">
                        {item.category}
                    </span>
                    <p className="text-white font-heading font-semibold text-lg leading-tight">{item.label}</p>
                </motion.div>
            </div>

            {/* Zoom icon */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                <div className="w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                    <ZoomIn size={18} className="text-emerald-brand" />
                </div>
            </div>

            {/* Subtle border glow */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-gold/40 transition-all duration-300" />
        </motion.div>
    )
}

export default function Gallery() {
    const [selectedIndex, setSelectedIndex] = useState(null)

    return (
        <SectionWrapper id="gallery" className="py-20 lg:py-28 bg-off-white relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-brand/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 bg-gold/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-brand/10 text-emerald-brand text-sm font-medium mb-4"
                    >
                        <Sparkles size={14} />
                        Our Results
                    </motion.div>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-dark mb-4 leading-tight">
                        Before & After <span className="text-emerald-brand">Gallery</span>
                    </h2>
                    <p className="text-gray-500 leading-relaxed">
                        See the transformative results our patients have experienced through our advanced dental procedures.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] lg:auto-rows-[200px] gap-4">
                    {galleryItems.map((item, i) => (
                        <GalleryCard
                            key={i}
                            item={item}
                            index={i}
                            onClick={() => setSelectedIndex(i)}
                        />
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={() => setSelectedIndex(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.7, opacity: 0, rotateY: -15 }}
                            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                            exit={{ scale: 0.7, opacity: 0, rotateY: 15 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-slate-dark shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={galleryItems[selectedIndex].image}
                                alt={galleryItems[selectedIndex].label}
                                className="w-full h-auto max-h-[80vh] object-contain"
                            />
                            {/* Bottom info bar */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                                <span className="inline-block px-3 py-1 bg-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">
                                    {galleryItems[selectedIndex].category}
                                </span>
                                <p className="font-heading text-2xl font-semibold text-white">
                                    {galleryItems[selectedIndex].label}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedIndex(null)}
                                className="absolute top-4 right-4 w-11 h-11 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-colors border border-white/20"
                                aria-label="Close"
                            >
                                <X size={20} className="text-white" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    )
}

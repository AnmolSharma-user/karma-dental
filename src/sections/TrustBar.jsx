import SectionWrapper from '../components/SectionWrapper'
import AnimatedCounter from '../components/AnimatedCounter'
import { Star, ThumbsUp, Award, Cpu } from 'lucide-react'

const stats = [
    { icon: Star, value: 4.9, suffix: '★', label: 'Google Rating', sublabel: '128 reviews', isDecimal: true },
    { icon: ThumbsUp, value: 4.8, suffix: '/5', label: 'Justdial', sublabel: '129 votes', isDecimal: true },
    { icon: Award, value: 5.0, suffix: '/5', label: 'Facebook', sublabel: 'Perfect score', isDecimal: true },
    { icon: Cpu, value: 10, suffix: '+', label: 'Years', sublabel: 'Of Excellence', isDecimal: false },
]

export default function TrustBar() {
    return (
        <SectionWrapper className="py-8 bg-white border-y border-gray-200/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-brand/20 transition-colors duration-300">
                                <stat.icon size={22} className="text-emerald-brand" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-dark leading-tight">
                                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                                </p>
                                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                                <p className="text-[10px] text-gray-400">{stat.sublabel}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    )
}

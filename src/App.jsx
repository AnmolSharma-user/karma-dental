import { lazy, Suspense } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './sections/Hero'

const TrustBar = lazy(() => import('./sections/TrustBar'))
const About = lazy(() => import('./sections/About'))
const Services = lazy(() => import('./sections/Services'))
const WhyChooseUs = lazy(() => import('./sections/WhyChooseUs'))
const Gallery = lazy(() => import('./sections/Gallery'))
const Testimonials = lazy(() => import('./sections/Testimonials'))
const Appointment = lazy(() => import('./sections/Appointment'))
const Location = lazy(() => import('./sections/Location'))

function SuspenseSection({ children }) {
    return (
        <Suspense fallback={<div className="py-20" />}>
            {children}
        </Suspense>
    )
}

export default function App() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <SuspenseSection><TrustBar /></SuspenseSection>
                <SuspenseSection><About /></SuspenseSection>
                <SuspenseSection><Services /></SuspenseSection>
                <SuspenseSection><WhyChooseUs /></SuspenseSection>
                <SuspenseSection><Gallery /></SuspenseSection>
                <SuspenseSection><Testimonials /></SuspenseSection>
                <SuspenseSection><Appointment /></SuspenseSection>
                <SuspenseSection><Location /></SuspenseSection>
            </main>
            <Footer />
            <WhatsAppButton />
        </>
    )
}
